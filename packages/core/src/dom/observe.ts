import { DomRuntimeContext } from "../context/runtime";

export function createObserver(
  ctx: DomRuntimeContext,
  MutationObserverClass?: typeof MutationObserver
) {
  const Observer = MutationObserverClass ?? MutationObserver;
  return new Observer((records) => {
    for (const r of records) {
      ctx.dirty.mark(ctx.nodeIds.getId(r.target));

      r.addedNodes.forEach((n) => ctx.dirty.mark(ctx.nodeIds.getId(n)));
      r.removedNodes.forEach((n) => ctx.dirty.mark(ctx.nodeIds.getId(n)));
    }
  });
}
