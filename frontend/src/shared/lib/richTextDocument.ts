import type { JSONContent } from "@tiptap/react";
import type { RichSegment, RichText } from "./richText";

// 편집기 문서는 문단 하나이고, 조각 하나가 글 노드 하나다
export function toEditorDocument(value: RichText): JSONContent {
  const content = value.map((segment) =>
    typeof segment === "string"
      ? { type: "text", text: segment }
      : { type: "text", text: segment.text, marks: [{ type: segment.emphasis }] },
  );
  return { type: "doc", content: [{ type: "paragraph", content }] };
}

export function fromEditorDocument(document: JSONContent): RichText {
  return (document.content?.[0]?.content ?? []).map(({ text = "", marks }): RichSegment => {
    const emphasis = marks?.[0]?.type;
    return emphasis === "bold" || emphasis === "underline" ? { text, emphasis } : text;
  });
}
