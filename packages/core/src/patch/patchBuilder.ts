import { DomRuntimeContext } from '../context/runtime';
import type { Patch } from './patchTypes';
import  {  takeSnapshot } from '../dom/snapshot';

export function buildPatches(
  ctx: DomRuntimeContext,
  root: Node,

): Patch[] {
  const patches: Patch[] = [];
  walk(ctx, root, patches);
  return patches;
}



function walk(
  ctx: DomRuntimeContext,
  node: Node,
  patches: Patch[],
) {
  const id = ctx.nodeIds.getId(node);
  const prev = ctx.snapshots.get(id);
  const next = takeSnapshot(ctx, node);

  if (next.text !== undefined) {
    if (!prev || prev.text !== next.text) {
      patches.push({
        op: 'setText',
        id,
        text: next.text,
        version: ctx.patcheVersion,
        seq: ctx.nextSequence(),
      });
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
          version: ctx.patcheVersion,
          seq: ctx.nextSequence(),
        });
      }
    }

    for (const k in prev.attrs) {
      if (!(k in next.attrs)) {
        patches.push({
          op: 'removeAttr',
          id,
          name: k,
          version: ctx.patcheVersion,
          seq: ctx.nextSequence(),
        });
      }
    }
  }

  node.childNodes.forEach((child) =>
    walk(ctx, child, patches),
  );

  ctx.snapshots.set(id, next);
}
