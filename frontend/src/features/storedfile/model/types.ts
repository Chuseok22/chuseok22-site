// 어디서도 쓰지 않는 파일. 지금은 이미지뿐이다
export interface UnusedFile {
  id: string;
  url: string;
  originalFilename: string | null;
  sizeBytes: number;
  width: number;
  height: number;
  createdAt: string;
}
