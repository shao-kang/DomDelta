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
export function scheduleFlush(ctx: DomRuntimeContext) {
  if (ctx.flushScheduled) return;

  ctx.flushScheduled = true;

  queueMicrotask(() => {
    ctx.flushScheduled = false;
    flush(ctx);
  });
}
