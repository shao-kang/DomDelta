export class NodeIdAllocator {
  private nextId = 1;
  private nodeToId = new WeakMap<Node, number>();
  private idToNode = new Map<number, Node>();

  getId(node: Node): number {
    let id = this.nodeToId.get(node);
    if (!id) {
      id = this.nextId++;
      this.nodeToId.set(node, id);
      this.idToNode.set(id, node);
    }
    return id;
  }

  getNode(id: number): Node | undefined {
    return this.idToNode.get(id);
  }

  release(node: Node) {
    const id = this.nodeToId.get(node);
    if (id) {
      this.nodeToId.delete(node);
      this.idToNode.delete(id);
    }
  }
}