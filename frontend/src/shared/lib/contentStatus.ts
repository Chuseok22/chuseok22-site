// 관리자 홈이 영역마다 보여 주는 완성도. missing은 "채울 것"에 그대로 나오는 문구다
export interface ContentStatus {
  filled: number;
  total: number;
  missing: readonly string[];
}
