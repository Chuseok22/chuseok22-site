const MEDIA_KEY = /^[0-9a-f]{2}\/[0-9a-f-]{36}\.(jpg|png|webp)$/;

// 백엔드가 준 파일 주소를 이 사이트의 주소로 바꾼다. 호스트가 사라져 환경마다 다른 백엔드 주소를 몰라도 된다
export function toMediaPath(url: string): string {
  return url.replace(/^.*(?=\/public\/)/, "/media");
}

// 서버가 만드는 저장 이름의 모양이다. 다른 모양은 백엔드에 묻지 않는다
export function isMediaKey(key: string): boolean {
  return MEDIA_KEY.test(key);
}
