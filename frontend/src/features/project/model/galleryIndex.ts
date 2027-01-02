export function nextSlideIndex(current: number, count: number, direction: 1 | -1): number {
  if (count <= 0) {
    return 0;
  }
  return (current + direction + count) % count;
}

// 옆으로 넘기는 줄에서 가운데가 보이는 장의 번호. 한 장이면 "2", 여러 장이면 "2–4"
export function toVisibleRange(items: readonly { left: number; right: number }[], left: number, right: number): string {
  const visible = items.flatMap((item, index) => {
    const center = (item.left + item.right) / 2;
    return center >= left && center <= right ? [index + 1] : [];
  });
  const first = visible.at(0) ?? 1;
  const last = visible.at(-1) ?? first;
  return first === last ? `${first}` : `${first}–${last}`;
}
