export interface NodeSnapshot {
  tag?: string;
  text?: string;
  attrs?: Record<string, string>;
  children?: number[];
}

export class SnapshotStore {
  private store = new Map<number, NodeSnapshot>();

  get(id: number) {
    return this.store.get(id);
  }

  set(id: number, snap: NodeSnapshot) {
    this.store.set(id, snap);
  }

  delete(id: number) {
    this.store.delete(id);
  }
}
