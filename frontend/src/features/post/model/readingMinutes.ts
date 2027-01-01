// 한국어 성인의 읽기 속도를 공백을 뺀 글자 수로 어림한 값이다
const CHARACTERS_PER_MINUTE = 500;

export function getReadingMinutes(content: string): number {
  const characterCount = content.replace(/\s/g, "").length;
  return Math.max(1, Math.round(characterCount / CHARACTERS_PER_MINUTE));
}
