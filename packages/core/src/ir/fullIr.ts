import type { Patch, SerializedNode } from '@/patch/patchTypes';
import { DomRuntimeContext } from '@/context/runtime';
import { takeSnapshot } from '@/dom/snapshot';

export function generateFullIR(
  ctx: DomRuntimeContext,
  root: Node,
): Patch[] {
  const patches: Patch[] = [];

  // root 自身不插入，由宿主决定
  root.childNodes.forEach((child, index) => {
    emitSubtree(ctx, child, ctx.nodeIds.getId(root), index, patches);
  });

  return patches;
}

function emitSubtree(
  ctx: DomRuntimeContext,
  node: Node,
  parentId: number,
  index: number,
  patches: Patch[],
) {
  const id = ctx.nodeIds.getId(node);

  // 1. insert 自身
  patches.push({
    op: 'insert',
    parent: parentId,
    index,
    node: serializeNode(ctx, node),
    version: ctx.patcheVersion,
    seq: ctx.nextSequence(),
  });

  // 2. 递归 children
  let childIndex = 0;
  node.childNodes.forEach((child) => {
    emitSubtree(ctx, child, id, childIndex++, patches);
  });
   // 同步 snapshot 初始化
  ctx.snapshots.set(id, takeSnapshot(ctx, node));
}

function serializeNode(
  ctx: DomRuntimeContext,
  node: Node,
): SerializedNode {
  const id = ctx.nodeIds.getId(node);

  // TEXT
  if (node.nodeType === ctx.Node.TEXT_NODE) {
    return {
      id,
      text: node.textContent ?? '',

    };
  }

  // ELEMENT
  const el = node as Element;
  const attrs: Record<string, string> = {};
  if( el.attributes) {
     for (const { name, value } of Array.from(el.attributes)) {
      attrs[name] = value;
    }
  }


  return {
    id,
    tag: el.localName,
    namespaceURI: el.namespaceURI,
    attrs,
  };
}
