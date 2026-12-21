// 같은 (열, seed)이면 항상 같은 값이 나오는 0..1 의사 난수. 다시 그려도(크기 변경) 같은 모양이 나오게 한다
function pseudoRandom(value: number): number {
  const scrambled = Math.sin(value * 127.1) * 43758.5453;
  return scrambled - Math.floor(scrambled);
}

// 해안선의 열별 높이(0..1). 완만한 물결 위에 열마다 작은 흔들림을 더한다
export function pixelEdgeHeights(columns: number, seed: number): number[] {
  return Array.from({ length: Math.max(0, columns) }, (_, column) => {
    const wave =
      0.52 +
      0.14 * Math.sin(column * 0.045 + seed) +
      0.1 * Math.sin(column * 0.11 + 1.3 + seed) +
      0.05 * Math.sin(column * 0.31) +
      0.04 * (pseudoRandom(column * 31 + seed) - 0.5);
    return Math.min(1, Math.max(0, wave));
  });
}
