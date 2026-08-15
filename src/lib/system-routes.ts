import { nodeIds, type NodeId } from './portfolio-types';

export function parseNodeHash(hash=window.location.hash):NodeId|null{
 const candidate=hash.match(/^#app\/([^/]+)/)?.[1];
 return nodeIds.find((id)=>id===candidate)??null;
}
