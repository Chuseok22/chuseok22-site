import { EditorState, type TransactionSpec } from "@codemirror/state";
import { describe, expect, it } from "vitest";
import { cycleHeading, formatCode, insertBlock, insertLink, toggleWrap } from "./markdownEditing";

// 글의 [ ]가 고른 자리다
function parse(marked: string): EditorState {
  const anchor = marked.indexOf("[");
  const head = marked.indexOf("]") - 1;
  return EditorState.create({ doc: marked.replace(/[[\]]/g, ""), selection: { anchor, head } });
}

function apply(marked: string, edit: (state: EditorState) => TransactionSpec): string {
  const { state } = parse(marked).update(edit(parse(marked)));
  const { from, to } = state.selection.main;
  return `${state.sliceDoc(0, from)}<${state.sliceDoc(from, to)}>${state.sliceDoc(to)}`;
}

describe("감싸기", () => {
  const bold = (state: EditorState) => toggleWrap(state, "**");
  it("감싸고, 다시 누르면 벗긴다", () => {
    expect(apply("가 [나] 다", bold)).toBe("가 **<나>** 다");
    expect(apply("가 **[나]** 다", bold)).toBe("가 <나> 다");
  });
  it("굵은 글에 기울임을 더하고 빼도 굵게가 남는다", () => {
    const italic = (state: EditorState) => toggleWrap(state, "*");
    expect(apply("**[나]**", italic)).toBe("***<나>***");
    expect(apply("***[나]***", italic)).toBe("**<나>**");
  });
  it("고른 글이 없으면 표시 사이에 커서를 둔다", () => {
    expect(apply("[]", bold)).toBe("**<>**");
  });
});

describe("제목", () => {
  it.each([
    ["제목[]", "## 제목<>"],
    ["## 제목[]", "### 제목<>"],
    ["### 제목[]", "제목<>"],
    ["# 제목[]", "## 제목<>"],
  ])("%s", (before, after) => expect(apply(before, cycleHeading)).toBe(after));
});

describe("코드와 링크", () => {
  it("한 줄은 글 안의 코드, 여러 줄은 코드 블록이 된다", () => {
    expect(apply("가 [나]", formatCode)).toBe("가 `<나>`");
    expect(apply("[가\n나]", formatCode)).toBe("```<>\n가\n나\n```");
  });
  it("주소 자리를 골라 둔다", () => {
    expect(apply("[글]", insertLink)).toBe("[글](<https://>)");
  });
});

describe("블록 넣기", () => {
  it("글 사이에 넣으면 앞뒤를 빈 줄로 떼고, 빈 줄에는 그대로 넣는다", () => {
    expect(apply("가[]나", (state) => insertBlock(state, 1, "표"))).toBe("가\n\n표<>\n\n나");
    expect(apply("[]", (state) => insertBlock(state, 0, "![](a)", 2))).toBe("![<>](a)");
  });
  it("대체 글을 쓰던 이미지를 깨지 않고 그 뒤에 넣는다", () => {
    const insertInto = (doc: string, position: number) => {
      const state = EditorState.create({ doc });
      return state.update(insertBlock(state, position, "![](b)")).state.doc.toString();
    };
    expect(insertInto("![설명](a)", 4)).toBe("![설명](a)\n\n![](b)");
    expect(insertInto("앞 ![](a)\n나", 4)).toBe("앞 ![](a)\n\n![](b)\n\n나");
  });
  it("빈 줄에 넣어도 바로 위아래 글과 붙지 않는다", () => {
    expect(apply("가\n[]\n나", (state) => insertBlock(state, 2, "표"))).toBe("가\n\n표<>\n\n나");
    expect(apply("가\n\n[]\n\n나", (state) => insertBlock(state, 3, "표"))).toBe("가\n\n표<>\n\n나");
    expect(apply("가\n[]나", (state) => insertBlock(state, 2, "표"))).toBe("가\n\n표<>\n\n나");
  });
});
