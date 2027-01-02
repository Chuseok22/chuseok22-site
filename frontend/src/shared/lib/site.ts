// 검색 엔진과 RSS에 내보내는 주소다. 비밀도 아니고 환경마다 달라지지 않아 상수로 둔다.
// 빌드할 때 굳는 화면(robots 등)에도 들어가므로 실행할 때 읽는 환경 변수로는 맞출 수 없다
export const siteUrl = "https://www.chuseok22.com";
export const siteName = "chuseok22";
// 화면의 로고 글자
export const siteLogo = "@Chuseok22";
export const blogDescription = "만들고 운영하면서 배운 것을 적습니다.";

export function toAbsoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}
