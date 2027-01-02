// 같은 입력이면 항상 같은 값이 나오는 0..1 의사 난수. 다시 그려도(크기 변경) 같은 모양이 나오게 한다
export function pseudoRandom(value: number): number {
  const scrambled = Math.sin(value * 127.1) * 43758.5453;
  return scrambled - Math.floor(scrambled);
}

// 해안선의 열별 높이(0..1). 큰 물결에 주기가 서로 맞지 않는 작은 물결을 겹쳐 같은 모양이 반복되지 않게 한다
export function pixelEdgeHeights(columns: number, seed: number): number[] {
  return Array.from({ length: Math.max(0, columns) }, (_, column) => {
    const wave =
      0.5 +
      0.26 * Math.sin(column * 0.041 + seed) +
      0.15 * Math.sin(column * 0.097 + 1.3 + seed) +
      0.06 * Math.sin(column * 0.31) +
      0.06 * (pseudoRandom(column * 31 + seed) - 0.5);
    return Math.min(1, Math.max(0, wave));
  });
}

// 한 칸을 얼마나 채울지(0..1). depth는 해안선이 0, 번짐이 끝나는 곳이 1이다
// 아래로 갈수록 작아지되 칸마다 noise만큼 어긋나 점이 흩어져 보인다
export function pixelFillShare(depth: number, noise: number): number {
  if (depth <= 0) return 1;
  if (depth >= 1) return 0;
  return Math.min(1, Math.max(0, 1 - depth + (noise - 0.5) * 0.9));
}
