// 백엔드의 SlugPattern과 같다. 입력 칸의 pattern에도 쓴다
export const slugPattern = "[a-z0-9]+(-[a-z0-9]+)*";
export const slugMaxLength = 100;
export const slugHint = "영문 소문자, 숫자, 하이픈(-)만 쓸 수 있습니다";

const SLUG = new RegExp(`^${slugPattern}$`);

// 모양이 다른 주소는 백엔드에 묻지 않고 없는 것으로 본다
export function isSlug(slug: string): boolean {
  return slug.length <= slugMaxLength && SLUG.test(slug);
}

// 제목의 영문과 숫자로 주소를 제안한다. 영문 낱말이 없으면 뜻 모를 주소가 되므로 제안하지 않는다
export function suggestSlug(title: string): string {
  const words = title.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  if (!words.some((word) => /[a-z]{2}/.test(word))) return "";
  return words.join("-").slice(0, slugMaxLength).replace(/-$/, "");
}
