export class DirtyTracker {
  private dirty = new Set<number>();

  mark(id: number) {
    this.dirty.add(id);
  }

  consume(): number[] {

    const ids = Array.from(this.dirty);
    this.dirty.clear();
    return ids;
  }
}
