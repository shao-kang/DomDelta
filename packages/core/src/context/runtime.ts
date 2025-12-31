import { NodeIdAllocator } from '../dom/nodeId';
import { SnapshotStore } from '../dom/snapshot';
import { DirtyTracker } from '../dom/dirty';


export class DomRuntimeContext {
  readonly nodeIds = new NodeIdAllocator();
  readonly snapshots = new SnapshotStore();
  readonly dirty = new DirtyTracker();
  Node: any;


}
