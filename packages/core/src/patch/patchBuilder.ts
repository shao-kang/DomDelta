import { DomRuntimeContext } from '../context/runtime';
import type { Patch } from './patchTypes';
import type { NodeSnapshot } from '../dom/snapshot';

export function buildPatches(
  ctx: DomRuntimeContext,
  root: Node,

): Patch[] {
  const patches: Patch[] = [];
  walk(ctx, root, patches);
  return patches;
}

function snapshotNode(
  ctx: DomRuntimeContext,
  node: Node,
): NodeSnapshot {
  if (node.nodeType === ctx.Node.TEXT_NODE) {
    return { text: node.textContent ?? '' };
  }

  const el = node as Element;
  const attrs: Record<string, string> = {};
  if(el.attributes) {
    for (const { name, value } of Array.from(el.attributes)) {
      attrs[name] = value;
    }

  }

  return {
    tag: el.localName,
    attrs,
    children: Array.from(el.childNodes).map((n) =>
      ctx.nodeIds.getId(n),
    ),
  };
}

function walk(
  ctx: DomRuntimeContext,
  node: Node,
  patches: Patch[],
) {
  const id = ctx.nodeIds.getId(node);
  const prev = ctx.snapshots.get(id);
  const next = snapshotNode(ctx, node);

  if (next.text !== undefined) {
    if (!prev || prev.text !== next.text) {
      patches.push({ op: 'setText', id, text: next.text });
    }
  }

  if (next.attrs && prev?.attrs) {
    for (const k in next.attrs) {
      if (next.attrs[k] !== prev.attrs[k]) {
        patches.push({
          op: 'setAttr',
          id,
          name: k,
          value: next.attrs[k],
        });
      }
    }

    for (const k in prev.attrs) {
      if (!(k in next.attrs)) {
        patches.push({ op: 'removeAttr', id, name: k });
      }
    }
  }

  node.childNodes.forEach((child) =>
    walk(ctx, child, patches),
  );

  ctx.snapshots.set(id, next);
}
