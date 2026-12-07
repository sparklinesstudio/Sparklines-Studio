/** Distribute the final few tiles across complete rows, never one isolated tile. */
export function balancedGalleryRows<T>(items: readonly T[], columns: number): T[][] {
  if (!items.length) return [];
  const width = Math.max(1, columns);
  let rowCount = Math.ceil(items.length / width);
  if (width > 1 && items.length > width && items.length % width === 1) rowCount--;
  const base = Math.floor(items.length / rowCount);
  const extra = items.length % rowCount;
  let offset = 0;
  return Array.from({ length: rowCount }, (_, index) => {
    const size = base + (index < extra ? 1 : 0);
    const row = items.slice(offset, offset + size);
    offset += size;
    return row;
  });
}
