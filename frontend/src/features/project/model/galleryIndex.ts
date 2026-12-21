export function nextSlideIndex(current: number, count: number, direction: 1 | -1): number {
  if (count <= 0) {
    return 0;
  }
  return (current + direction + count) % count;
}
