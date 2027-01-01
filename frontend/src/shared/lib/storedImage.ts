// 올린 이미지 하나. 저장할 때는 storedFileId를, 보여 줄 때는 url을 쓴다
export interface StoredImage {
  storedFileId: string;
  url: string;
}

// 크기를 함께 받아 이미지가 도착하기 전에 자리를 잡는다
export interface SizedImage extends StoredImage {
  width: number;
  height: number;
}
