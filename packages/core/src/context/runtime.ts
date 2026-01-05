import { NodeIdAllocator } from '../dom/nodeId';
import { SnapshotStore } from '../dom/snapshot';
import { DirtyTracker } from '../dom/dirty';


export class DomRuntimeContext {
  readonly nodeIds = new NodeIdAllocator();
  readonly snapshots = new SnapshotStore();
  readonly dirty = new DirtyTracker();
  #patcheVersion = {
    /** patch version */
    version: 1,
    /** patch sequence 顺序 */
    sequence: 1,
  }
  get patcheVersion() {
    return this.#patcheVersion.version;
  }
  bumpVersion() {
    this.#patcheVersion.version ++;
    this.#patcheVersion.sequence = 1
  }
  nextSequence() {
    return this.#patcheVersion.sequence ++;
  }
  Node: any;
  flushScheduled: boolean = false;


}
