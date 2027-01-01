import { describe, expect, it } from "vitest";
import type { RichText } from "./richText";
import { fromEditorDocument, toEditorDocument } from "./richTextDocument";

describe("RichText와 편집기 문서 변환", () => {
  it.each<{ name: string; value: RichText }>([
    { name: "빈 글", value: [] },
    { name: "강조 없는 글", value: ["보통 글"] },
    {
      name: "공백으로 끝나는 조각과 두 가지 강조",
      value: ["앞 ", { text: "밑줄", emphasis: "underline" }, " 사이 ", { text: "굵게", emphasis: "bold" }, "."],
    },
    { name: "붙어 있는 강조", value: [{ text: "가", emphasis: "bold" }, { text: "나", emphasis: "underline" }] },
  ])("$name은 갔다 와도 같다", ({ value }) => {
    expect(fromEditorDocument(toEditorDocument(value))).toEqual(value);
  });

  it("내용이 없는 문단은 빈 글이다", () => {
    expect(fromEditorDocument({ type: "doc", content: [{ type: "paragraph" }] })).toEqual([]);
  });

  it("모르는 서식은 글만 남긴다", () => {
    const document = { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "글", marks: [{ type: "italic" }] }] }] };
    expect(fromEditorDocument(document)).toEqual(["글"]);
  });
});
