const xmlEntities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };

// XML 1.0이 허용하지 않는 제어 문자는 바꿔 써도 읽는 쪽에서 오류가 나므로 지운다
const forbiddenInXml = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g;

export function escapeXml(text: string): string {
  return text.replace(forbiddenInXml, "").replace(/[&<>"']/g, (character) => xmlEntities[character]);
}

// <script> 안에 그대로 넣는 JSON이다. 값에 </script>가 있어도 태그가 닫히지 않게 한다
export function toInlineJson(value: unknown): string {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}
