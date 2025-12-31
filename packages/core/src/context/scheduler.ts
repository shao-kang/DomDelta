import { DomRuntimeContext } from '../context/runtime';
import { buildPatches } from '../patch/patchBuilder';

export function flush(ctx: DomRuntimeContext) {
  const patches = [];

  for (const id of ctx.dirty.consume()) {
    const node = ctx.nodeIds.getNode(id);
    if (node) {
      patches.push(...buildPatches(ctx, node));
    }
  }
  return patches;
}
