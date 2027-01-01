// 항목을 옮긴 뒤 같은 묶음을 처음 나온 자리로 모은다. 묶음이 없는 목록은 옮기기만 한다
export function moveInGroups<Item extends { group?: string }>(items: readonly Item[], from: number, to: number): Item[] {
  const moved = [...items];
  moved.splice(to, 0, ...moved.splice(from, 1));
  return [...Map.groupBy(moved, ({ group }) => group).values()].flat();
}
