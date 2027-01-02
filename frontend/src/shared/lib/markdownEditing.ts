import { EditorSelection, type EditorState, type TransactionSpec } from "@codemirror/state";

const HEADING_PREFIX = /^(#{1,6})\s+/;
const IMAGE = /!\[[^\]]*\]\([^)]*\)/g;
const IMAGE_WITHOUT_ALT = /!\[\s*\]\(/g;

export const tableTemplate = "| 항목 | 설명 |\n|---|---|\n| 내용 | 내용 |";

// 자리 앞뒤로 이어진 별표의 수. 굵게(**) 안에서 기울임(*)을 눌러도 굵게를 벗기지 않으려고 센다
function countStars(text: string): number {
  return /^\**/.exec(text)?.[0].length ?? 0;
}

// 고른 글을 표시로 감싼다. 이미 감싸여 있으면 벗긴다
export function toggleWrap(state: EditorState, mark: string): TransactionSpec {
  return state.changeByRange(({ from, to }) => {
    const start = from - mark.length;
    const end = to + mark.length;
    const isBoldOnly = mark === "*" && countStars(state.sliceDoc(to, to + 3)) === 2;
    const isWrapped = !isBoldOnly && start >= 0 && state.sliceDoc(start, from) === mark && state.sliceDoc(to, end) === mark;
    if (isWrapped) {
      return {
        changes: [
          { from: start, to: from },
          { from: to, to: end },
        ],
        range: EditorSelection.range(start, to - mark.length),
      };
    }
    return {
      changes: [
        { from, insert: mark },
        { from: to, insert: mark },
      ],
      range: EditorSelection.range(from + mark.length, to + mark.length),
    };
  });
}

// 본문의 가장 큰 제목은 h2다. 누를 때마다 h2, h3, 보통 글 차례로 바뀐다
export function cycleHeading(state: EditorState): TransactionSpec {
  const line = state.doc.lineAt(state.selection.main.head);
  const prefix = HEADING_PREFIX.exec(line.text);
  const level = prefix?.[1].length ?? 0;
  const insert = level === 2 ? "### " : level > 2 ? "" : "## ";
  return { changes: { from: line.from, to: line.from + (prefix?.[0].length ?? 0), insert } };
}

// 여러 줄을 고르면 코드 블록, 한 줄이면 글 안의 코드로 바꾼다
export function formatCode(state: EditorState): TransactionSpec {
  const { from, to } = state.selection.main;
  const selected = state.sliceDoc(from, to);
  const isBlock = selected.includes("\n") || (selected === "" && state.doc.lineAt(from).text === "");
  if (!isBlock) return toggleWrap(state, "`");
  const opening = "```";
  return {
    changes: { from, to, insert: `${opening}\n${selected}\n${opening}` },
    // 언어를 바로 적을 수 있게 여는 표시 뒤에 둔다
    selection: EditorSelection.cursor(from + opening.length),
  };
}

// 고른 글을 링크로 만들고 주소 자리를 골라 둔다
export function insertLink(state: EditorState): TransactionSpec {
  const { from, to } = state.selection.main;
  const text = state.sliceDoc(from, to) || "글자";
  const address = "https://";
  const start = from + text.length + 3;
  return {
    changes: { from, to, insert: `[${text}](${address})` },
    selection: EditorSelection.range(start, start + address.length),
  };
}

// 자리가 이미지 표시 안이면 그 뒤를, 아니면 그대로 돌려준다. 이미지를 넣으면 커서가 대체 글 자리에 있다
export function skipImage(state: EditorState, position: number): number {
  const line = state.doc.lineAt(position);
  const offset = position - line.from;
  for (const { 0: image, index } of line.text.matchAll(IMAGE)) {
    if (index < offset && offset < index + image.length) return line.from + index + image.length;
  }
  return position;
}

// 앞뒤 글과 빈 줄로 떼어 넣는다. cursorOffset은 넣은 글의 처음부터 센 커서 자리다
export function insertBlock(state: EditorState, target: number, block: string, cursorOffset = block.length): TransactionSpec {
  const position = skipImage(state, target);
  const line = state.doc.lineAt(position);
  const isBlankLine = (number: number) => number < 1 || number > state.doc.lines || !state.doc.line(number).text.trim();
  const before = state.sliceDoc(line.from, position).trim() ? "\n\n" : isBlankLine(line.number - 1) ? "" : "\n";
  const after = state.sliceDoc(position, line.to).trim() ? "\n\n" : isBlankLine(line.number + 1) ? "" : "\n";
  return {
    changes: { from: position, insert: before + block + after },
    selection: EditorSelection.cursor(position + before.length + cursorOffset),
  };
}

export function toImageMarkdown(storedFileId: string): string {
  return `![](media:${storedFileId})`;
}

// 대체 글을 바로 쓸 수 있게 여는 괄호 뒤를 가리킨다
export const imageAltOffset = 2;

export function countImagesWithoutAlt(content: string): number {
  return content.match(IMAGE_WITHOUT_ALT)?.length ?? 0;
}
