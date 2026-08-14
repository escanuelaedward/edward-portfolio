import * as THREE from 'three';
import type { NodeId } from '../../lib/portfolio-types';

export interface GlobeNode {
  id: NodeId;
  label: string;
  position: THREE.Vector3;
}

function seeded(index: number, salt = 0) {
  const value = Math.sin(index * 91.173 + salt * 47.77) * 43758.5453;
  return value - Math.floor(value);
}

export function latLonToVector(latitude: number, longitude: number, radius = 1) {
  const lat = THREE.MathUtils.degToRad(latitude);
  const lon = THREE.MathUtils.degToRad(longitude);
  return new THREE.Vector3(
    Math.cos(lat) * Math.sin(lon) * radius,
    Math.sin(lat) * radius,
    Math.cos(lat) * Math.cos(lon) * radius,
  );
}

export const globeNodes: readonly GlobeNode[] = [
  { id: 'identity', label: 'IDENTITY.NODE', position: latLonToVector(35, -24, 1.035) },
  { id: 'experience', label: 'EXPERIENCE.NODE', position: latLonToVector(8, 18, 1.035) },
  { id: 'case-files', label: 'CASE_FILES.NODE', position: latLonToVector(46, 76, 1.035) },
  { id: 'projects', label: 'PROJECTS.NODE', position: latLonToVector(-20, 48, 1.035) },
  { id: 'education', label: 'EDUCATION.NODE', position: latLonToVector(-43, -12, 1.035) },
  { id: 'capabilities', label: 'CAPABILITIES.NODE', position: latLonToVector(4, -82, 1.035) },
] as const;

export function createBandGeometry() {
  const positions: number[] = [];
  const colors: number[] = [];
  const seeds: number[] = [];
  const cyan = new THREE.Color('#33e6ff');
  const blue = new THREE.Color('#388bff');
  const violet = new THREE.Color('#8b5cff');
  const corruption = new THREE.Color('#ff3dae');
  let segmentIndex = 0;

  for (let band = 0; band < 31; band += 1) {
    const latitude = -78 + band * 5.2 + (seeded(band, 2) - .5) * 1.2;
    const radius = Math.cos(THREE.MathUtils.degToRad(latitude));
    const y = Math.sin(THREE.MathUtils.degToRad(latitude));
    const steps = Math.max(24, Math.round(radius * 86));

    for (let step = 0; step < steps; step += 1) {
      const longitudeA = (step / steps) * Math.PI * 2;
      const longitudeB = ((step + .82) / steps) * Math.PI * 2;
      const gap = seeded(step + band * 100, 4) < .13 || (band % 7 === 0 && step % 9 === 0);
      if (gap) continue;
      const displacement = (seeded(step + band * 80, 7) - .5) * .014;
      const localRadius = radius + displacement;
      positions.push(
        Math.sin(longitudeA) * localRadius, y + displacement * .2, Math.cos(longitudeA) * localRadius,
        Math.sin(longitudeB) * localRadius, y + displacement * .2, Math.cos(longitudeB) * localRadius,
      );
      const colorSeed = seeded(segmentIndex, 15);
      const color = colorSeed > .992 ? corruption : colorSeed > .88 ? violet : colorSeed > .6 ? blue : cyan;
      colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
      const seed = seeded(segmentIndex, 11);
      seeds.push(seed, seed);
      segmentIndex += 1;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1));
  return geometry;
}

export function createNetworkPoints(count = 54) {
  const positions: number[] = [];
  const activity: number[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = goldenAngle * index + seeded(index, 3) * .24;
    positions.push(Math.cos(angle) * radius * 1.015, y * 1.015, Math.sin(angle) * radius * 1.015);
    activity.push(seeded(index, 9));
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('aActivity', new THREE.Float32BufferAttribute(activity, 1));
  return geometry;
}

export function createArc(start: THREE.Vector3, end: THREE.Vector3, segments = 48) {
  const points: THREE.Vector3[] = [];
  for (let index = 0; index <= segments; index += 1) {
    const t = index / segments;
    const point = start.clone().lerp(end, t).normalize().multiplyScalar(1.035 + Math.sin(Math.PI * t) * .18);
    points.push(point);
  }
  const segmentPositions: number[] = [];
  for (let index = 0; index < points.length - 1; index += 1) {
    segmentPositions.push(...points[index].toArray(), ...points[index + 1].toArray());
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(segmentPositions, 3));
  return { geometry, curve: new THREE.CatmullRomCurve3(points) };
}
