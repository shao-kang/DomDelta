import { DomRuntimeContext } from "@/context/runtime";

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


/**
 * 从“当前 DOM 状态”生成 Snapshot
 * - 仅用于 JS 侧 diff
 * - Native / Rust 永远不需要
 */
export function takeSnapshot(
  ctx: DomRuntimeContext,
  node: Node,
): NodeSnapshot {
  // TEXT
  if (node.nodeType === ctx.Node.TEXT_NODE) {
    return {
      text: node.textContent ?? '',
    };
  }

  // ELEMENT
  if (node.nodeType === ctx.Node.ELEMENT_NODE) {
    const el = node as Element;
    const attrs: Record<string, string> = {};

    for (const { name, value } of Array.from(el.attributes)) {
      attrs[name] = value;
    }

    return {
      tag: el.tagName,
      attrs,
      children: Array.from(el.childNodes).map((n) =>
        ctx.nodeIds.getId(n),
      ),
    };
  }

  // DOCUMENT_FRAGMENT / others
  return {
    children: Array.from(node.childNodes).map((n) =>
      ctx.nodeIds.getId(n),
    ),
  };
}
