import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createArc, createBandGeometry, createNetworkPoints, globeNodes } from './network-geometry';
import type { NodeId } from '../../lib/portfolio-types';
import type { SystemStage } from '../system/PortfolioSystem';
import type { SingularityPhase } from './useGlobeSingularity';

export interface RotationController {
  deltaX: number;
  deltaY: number;
  velocityX: number;
  velocityY: number;
  dragging: boolean;
  zoom: number;
  zoomTarget: number;
}

interface NetworkSceneProps {
  reducedMotion: boolean;
  active: boolean;
  rotation: MutableRefObject<RotationController>;
  nodeElements: MutableRefObject<Partial<Record<NodeId, HTMLButtonElement>>>;
  targetElement: MutableRefObject<HTMLDivElement | null>;
  hoveredNodeId: NodeId | null;
  onRoute: (label: string) => void;
  stage: SystemStage;
  activeNodeId: NodeId | null;
  singularityPhase: SingularityPhase;
  singularityDirection: 1 | -1;
}

const bandVertexShader = `
  attribute vec3 color;
  attribute float aSeed;
  varying vec3 vColor;
  varying float vFacing;
  varying float vSeed;
  void main() {
    vColor = color;
    vSeed = aSeed;
    vFacing = (normalMatrix * normalize(position)).z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const bandFragmentShader = `
  uniform float uAssembly;
  uniform float uSystemIntensity;
  varying vec3 vColor;
  varying float vFacing;
  varying float vSeed;
  void main() {
    if (vSeed > uAssembly) discard;
    float depthAlpha = mix(0.12, 0.96, smoothstep(-0.48, 0.66, vFacing));
    gl_FragColor = vec4(vColor, depthAlpha * uSystemIntensity);
  }
`;

const pointVertexShader = `
  attribute float aActivity;
  uniform float uTime;
  uniform float uMotion;
  uniform float uSystemIntensity;
  varying float vFacing;
  varying float vPulse;
  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vFacing = (normalMatrix * normalize(position)).z;
    vPulse = 0.72 + 0.28 * sin(uTime * (0.7 + aActivity) * uMotion + aActivity * 19.0);
    gl_PointSize = (1.4 + aActivity * 1.5) * vPulse * (10.0 / -viewPosition.z);
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const pointFragmentShader = `
  uniform float uSystemIntensity;
  varying float vFacing;
  varying float vPulse;
  void main() {
    float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
    if (distanceToCenter > 0.5) discard;
    float alpha = (1.0 - smoothstep(0.12, 0.5, distanceToCenter)) * vPulse;
    alpha *= mix(0.08, 0.9, smoothstep(-0.35, 0.75, vFacing));
    gl_FragColor = vec4(0.2, 0.9, 1.0, alpha * uSystemIntensity);
  }
`;

const routes = [
  { label: 'SIM // PACKET  ·  ATL > IAD > LHR', points: [[34, -52], [48, -12], [28, 36]] },
  { label: 'ROUTE ESTABLISHED  ·  24ms // SIM', points: [[-34, 12], [5, 66], [42, 118]] },
  { label: 'NETWORK STATUS  ·  STABLE', points: [[12, -92], [30, -24], [-18, 35]] },
] as const;

function routeVector([latitude, longitude]: readonly number[]) {
  const lat = THREE.MathUtils.degToRad(latitude);
  const lon = THREE.MathUtils.degToRad(longitude);
  return new THREE.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
}

export function NetworkScene({ reducedMotion, active, rotation, nodeElements, targetElement, hoveredNodeId, onRoute, stage, activeNodeId, singularityPhase, singularityDirection }: NetworkSceneProps) {
  const group = useRef<THREE.Group>(null);
  const packet = useRef<THREE.Mesh>(null);
  const routeGroups = useRef<THREE.Group[]>([]);
  const bands = useMemo(createBandGeometry, []);
  const points = useMemo(() => createNetworkPoints(), []);
  const bandMaterial = useRef<THREE.ShaderMaterial>(null);
  const pointMaterial = useRef<THREE.ShaderMaterial>(null);
  const { camera, size } = useThree();
  const elapsed = useRef(0);
  const routeIndex = useRef(0);
  const routeStarted = useRef(0);
  const singularityStarted = useRef(0);
  const arcData = useMemo(() => routes.map((route) => route.points.slice(0, -1).map((point, index) => createArc(routeVector(point), routeVector(route.points[index + 1])))), []);
  const convergence = useMemo(() => {
    const target = globeNodes.find((node) => node.id === activeNodeId)?.position;
    if (!target) return [];
    return [routeVector([62, -105]), routeVector([-28, -72]), routeVector([12, 108]), routeVector([-52, 42])].map((start) => createArc(start, target, 32));
  }, [activeNodeId]);

  useEffect(() => () => {
    bands.dispose();
    points.dispose();
    arcData.flat().forEach(({ geometry }) => geometry.dispose());
    convergence.forEach(({ geometry }) => geometry.dispose());
  }, [arcData, bands, convergence, points]);

  useEffect(() => { singularityStarted.current = elapsed.current; }, [singularityPhase]);

  useFrame((state, delta) => {
    if (!group.current || !active) return;
    const control = rotation.current;
    const frameDelta = Math.min(delta, .05);
    elapsed.current += frameDelta;
    control.zoom = reducedMotion ? control.zoomTarget : THREE.MathUtils.damp(control.zoom, control.zoomTarget, 9, frameDelta);
    const networkCameraDistance = THREE.MathUtils.mapLinear(control.zoom, .86, 1.16, 3.86, 3.42);
    const desiredCameraDistance = stage === 'network' || stage === 'returning' ? networkCameraDistance : 3.25;
    camera.position.z = reducedMotion ? desiredCameraDistance : THREE.MathUtils.damp(camera.position.z, desiredCameraDistance, 9, frameDelta);

    const transitioning = stage !== 'network';
    const singularityActive = singularityPhase !== 'idle' && singularityPhase !== 'reset';
    const singularityElapsed = elapsed.current - singularityStarted.current;
    const targetNode = globeNodes.find((node) => node.id === activeNodeId);
    if (singularityActive) {
      control.deltaX = 0;
      control.deltaY = 0;
      control.dragging = false;
      const speed = singularityPhase === 'unstable'
        ? 7 + Math.min(5, singularityElapsed * 7)
        : singularityPhase === 'runaway'
          ? 12 + Math.min(24, singularityElapsed * 22)
          : singularityPhase === 'collapse'
            ? Math.max(5, 30 - singularityElapsed * 24)
            : 0;
      group.current.rotation.y += singularityDirection * speed * frameDelta;
      group.current.rotation.x += Math.sin(elapsed.current * 17) * frameDelta * (singularityPhase === 'runaway' ? .22 : .07);
    } else if (transitioning) {
      control.deltaX = 0;
      control.deltaY = 0;
      control.velocityX *= .72;
      control.velocityY *= .72;
      if (targetNode && stage !== 'returning') {
        const targetRotation = new THREE.Quaternion().setFromUnitVectors(targetNode.position.clone().normalize(), new THREE.Vector3(0, 0, 1));
        group.current.quaternion.slerp(targetRotation, reducedMotion ? .4 : .09);
      }
    } else if (control.deltaX || control.deltaY) {
      group.current.rotation.y += control.deltaX * .0042;
      group.current.rotation.x = THREE.MathUtils.clamp(group.current.rotation.x + control.deltaY * .0034, -.52, .52);
      control.deltaX = 0;
      control.deltaY = 0;
    } else if (!reducedMotion) {
      group.current.rotation.y += control.velocityX + frameDelta * (Math.PI * 2 / 60);
      group.current.rotation.x = THREE.MathUtils.clamp(group.current.rotation.x + control.velocityY, -.52, .52);
      control.velocityX *= Math.pow(.91, frameDelta * 60);
      control.velocityY *= Math.pow(.88, frameDelta * 60);
    }

    const enteringScale = stage === 'entering' || stage === 'application' || stage === 'disconnecting' ? 5.4 : stage === 'breaching' ? 1.12 : 1;
    const normalScale = stage === 'returning' || stage === 'network' ? 1 : enteringScale;
    const desiredScale = singularityPhase === 'collapse' ? .025 : singularityPhase === 'singularity' || singularityPhase === 'consume' || singularityPhase === 'blackout' ? .012 : normalScale;
    const scaleResponse = singularityPhase === 'collapse' ? .095 : singularityActive ? .16 : reducedMotion ? .45 : stage === 'entering' ? .075 : .12;
    group.current.scale.lerp(new THREE.Vector3(desiredScale, desiredScale, desiredScale), scaleResponse);

    if (bandMaterial.current) {
      bandMaterial.current.uniforms.uAssembly.value = reducedMotion ? 1 : Math.min(1, elapsed.current / .78);
      bandMaterial.current.uniforms.uSystemIntensity.value = singularityPhase === 'runaway' ? 1.75 : singularityPhase === 'collapse' ? 2.2 : singularityActive ? 1.25 : stage === 'targeting' || stage === 'breaching' ? .7 : 1;
    }
    if (pointMaterial.current) {
      pointMaterial.current.uniforms.uTime.value = state.clock.elapsedTime;
      pointMaterial.current.uniforms.uMotion.value = reducedMotion ? 0 : 1;
      pointMaterial.current.uniforms.uSystemIntensity.value = singularityPhase === 'runaway' ? 1.8 : singularityPhase === 'collapse' ? 2.4 : singularityActive ? .12 : transitioning ? .22 : 1;
    }

    group.current.updateMatrixWorld();
    globeNodes.forEach((node) => {
      const element = nodeElements.current[node.id];
      if (!element) return;
      const world = node.position.clone().applyMatrix4(group.current!.matrixWorld);
      const projected = world.clone().project(camera);
      const facing = world.clone().normalize().z;
      const edge = THREE.MathUtils.smoothstep(facing, -.08, .5);
      const labelVisibility = facing < .44 ? 0 : THREE.MathUtils.smoothstep(facing, .44, .7);
      element.style.setProperty('--node-x', `${(projected.x * .5 + .5) * size.width}px`);
      element.style.setProperty('--node-y', `${(-projected.y * .5 + .5) * size.height}px`);
      element.style.setProperty('--node-depth', `${Math.max(.06, edge)}`);
      element.style.setProperty('--node-label-depth', `${labelVisibility}`);
      element.style.pointerEvents = !singularityActive && facing > -.02 ? 'auto' : 'none';
      element.tabIndex = -1;
      if (node.id === hoveredNodeId && targetElement.current) {
        targetElement.current.style.setProperty('--target-x', `${(projected.x * .5 + .5) * size.width}px`);
        targetElement.current.style.setProperty('--target-y', `${(-projected.y * .5 + .5) * size.height}px`);
        targetElement.current.style.setProperty('--target-depth', `${facing > -.02 ? Math.max(.08, edge) : 0}`);
        targetElement.current.style.setProperty('--target-label-depth', `${labelVisibility}`);
      }
    });

    if (!reducedMotion && stage === 'network') {
      const routeDuration = 6.4;
      const localTime = elapsed.current - routeStarted.current;
      if (localTime > routeDuration) {
        routeIndex.current = (routeIndex.current + 1) % routes.length;
        routeStarted.current = elapsed.current;
        onRoute(routes[routeIndex.current].label);
      }
      routeGroups.current.forEach((routeGroup, index) => { routeGroup.visible = index === routeIndex.current; });
      const routeArcs = arcData[routeIndex.current];
      const progress = ((elapsed.current - routeStarted.current) % routeDuration) / routeDuration;
      const activeProgress = THREE.MathUtils.clamp((progress - .15) / .5, 0, 1);
      const scaled = activeProgress * routeArcs.length;
      const arcIndex = Math.min(routeArcs.length - 1, Math.floor(scaled));
      packet.current?.position.copy(routeArcs[arcIndex].curve.getPoint(scaled - arcIndex));
      if (packet.current) packet.current.visible = progress > .15 && progress < .72;
    } else if (packet.current) packet.current.visible = false;
  });

  return (
    <group ref={group} rotation={[.08, -.34, -.04]}>
      <lineSegments geometry={bands} renderOrder={3}>
        <shaderMaterial ref={bandMaterial} vertexShader={bandVertexShader} fragmentShader={bandFragmentShader} transparent depthTest={false} depthWrite={false} blending={THREE.AdditiveBlending} uniforms={{ uAssembly: { value: reducedMotion ? 1 : 0 }, uSystemIntensity: { value: 1 } }} />
      </lineSegments>
      <points geometry={points} visible={!reducedMotion || true}>
        <shaderMaterial ref={pointMaterial} vertexShader={pointVertexShader} fragmentShader={pointFragmentShader} transparent depthWrite={false} blending={THREE.AdditiveBlending} uniforms={{ uTime: { value: 0 }, uMotion: { value: reducedMotion ? 0 : 1 }, uSystemIntensity: { value: 1 } }} />
      </points>
      <mesh scale={.985} renderOrder={0}>
        <sphereGeometry args={[1, 32, 20]} />
        <meshBasicMaterial color="#06131b" transparent opacity={.16} depthWrite={false} />
      </mesh>
      {[.72, 1.24].map((rotationZ, index) => <mesh key={rotationZ} rotation={[Math.PI / 2 + index * .38, 0, rotationZ]}>
        <torusGeometry args={[1.12 + index * .06, .0017, 3, 128]} />
        <meshBasicMaterial color={index ? '#8b5cff' : '#388bff'} transparent opacity={.24} depthWrite={false} />
      </mesh>)}
      {globeNodes.map((node) => <group key={node.id} position={node.position} scale={activeNodeId === node.id ? 1.45 : 1}>
        <mesh><sphereGeometry args={[.024, 10, 10]} /><meshBasicMaterial color={activeNodeId === node.id ? '#ffffff' : '#e8faff'} transparent opacity={activeNodeId && activeNodeId !== node.id ? .12 : 1} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.047, .004, 5, 24]} /><meshBasicMaterial color={activeNodeId === node.id ? '#ffffff' : '#33e6ff'} transparent opacity={activeNodeId && activeNodeId !== node.id ? .08 : .9} /></mesh>
      </group>)}
      {convergence.map(({ geometry }, index) => <lineSegments key={`converge-${index}`} geometry={geometry} visible={stage === 'targeting' || stage === 'breaching'}>
        <lineBasicMaterial color={index % 2 ? '#8b5cff' : '#33e6ff'} transparent opacity={.58} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>)}
      {arcData.map((routeArcs, route) => <group key={routes[route].label} ref={(element) => { if (element) routeGroups.current[route] = element; }} visible={!reducedMotion && route === 0}>
        {routeArcs.map(({ geometry }, index) => <lineSegments key={index} geometry={geometry}>
          <lineBasicMaterial color={index ? '#8b5cff' : '#388bff'} transparent opacity={.36} depthWrite={false} blending={THREE.AdditiveBlending} />
        </lineSegments>)}
      </group>)}
      <mesh ref={packet} visible={false}>
        <sphereGeometry args={[.018, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}
