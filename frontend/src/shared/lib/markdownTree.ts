import type { Element, ElementContent, Root } from "hast";
import { toString } from "hast-util-to-string";
import { SKIP, visit } from "unist-util-visit";
import { toMediaPath } from "./mediaPath";
import type { SizedImage } from "./storedImage";

const HEADING = /^h([1-6])$/;
const MEDIA_REFERENCE = /^media:(.+)$/i;
const LANGUAGE_CLASS = /^language-(.+)$/;
export const mermaidLanguage = "mermaid";

// 본문 제목 하나. 목차가 쓴다
export interface MarkdownHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

function getHeadingLevel(element: Element): number | null {
  const match = HEADING.exec(element.tagName);
  return match ? Number(match[1]) : null;
}

// 화면의 제목이 h1이다. 본문에 h1이 있으면 단계 차이를 지키며 모두 한 단계씩 내린다
export function lowerHeadings() {
  return (tree: Root) => {
    const headings: Element[] = [];
    visit(tree, "element", (element) => {
      if (getHeadingLevel(element)) headings.push(element);
    });
    if (!headings.some((heading) => heading.tagName === "h1")) return;
    for (const heading of headings) heading.tagName = `h${Math.min((getHeadingLevel(heading) ?? 0) + 1, 6)}`;
  };
}

// 목차에 쓸 제목을 headings에 담는다. rehype-slug가 id를 붙인 뒤에 실행한다.
// 문장 부호뿐인 제목은 id가 비어 이을 곳이 없으므로 뺀다
export function collectHeadings({ headings }: { headings: MarkdownHeading[] }) {
  return (tree: Root) => {
    visit(tree, "element", (element) => {
      const level = getHeadingLevel(element);
      const { id } = element.properties;
      const text = toString(element).trim();
      if ((level === 2 || level === 3) && typeof id === "string" && id && text) headings.push({ id, text, level });
    });
  };
}

// media:<파일 id>를 이미지 주소로 바꾸고 크기를 적는다. 모르는 파일은 깨진 이미지 대신 설명 글만 남긴다
export function resolveMediaImages({ images }: { images: readonly SizedImage[] }) {
  const imageById = new Map(images.map((image) => [image.storedFileId.toLowerCase(), image]));

  return (tree: Root) => {
    visit(tree, "element", (element, index, parent) => {
      const reference = element.tagName === "img" ? MEDIA_REFERENCE.exec(String(element.properties.src)) : null;
      if (!reference || !parent || index === undefined) return;
      const image = imageById.get(reference[1].toLowerCase());
      if (image) {
        Object.assign(element.properties, { src: toMediaPath(image.url), width: image.width, height: image.height });
        return;
      }
      parent.children[index] = { type: "text", value: `[이미지를 찾을 수 없습니다: ${String(element.properties.alt ?? "")}]` };
    });
  };
}

// 큰 제목(h2)마다 section으로 묶고 제목 아래의 글을 div에 담는다. 첫 제목 앞의 글은 제목 없는 section이 된다
export function groupSections() {
  return (tree: Root) => {
    const sections: Element[] = [];
    let content: ElementContent[] = [];
    const startSection = (heading: Element[]) => {
      const box: Element = { type: "element", tagName: "div", properties: {}, children: [] };
      content = box.children;
      sections.push({ type: "element", tagName: "section", properties: {}, children: [...heading, box] });
    };
    for (const node of tree.children) {
      if (node.type === "doctype" || (node.type === "text" && !node.value.trim())) continue;
      if (node.type === "element" && node.tagName === "h2") {
        startSection([node]);
        continue;
      }
      if (sections.length === 0) startSection([]);
      content.push(node);
    }
    tree.children = sections;
  };
}

function getLanguage(pre: Element): string | undefined {
  const code = pre.children[0];
  if (code?.type !== "element" || !Array.isArray(code.properties.className)) return undefined;
  return code.properties.className.map((name) => LANGUAGE_CLASS.exec(String(name))?.[1]).find(Boolean);
}

// 코드 블록을 언어를 적은 figure로 감싼다. shiki가 pre를 새로 만들며 언어를 지우므로 그 앞에서 실행한다
export function frameCodeBlocks() {
  return (tree: Root) => {
    visit(tree, "element", (element, index, parent) => {
      if (element.tagName !== "pre" || !parent || index === undefined) return;
      const language = getLanguage(element) ?? "text";
      // 도식의 원문은 색칠하지 않는다
      if (language === mermaidLanguage && element.children[0]?.type === "element") element.children[0].properties = {};
      parent.children[index] = { type: "element", tagName: "figure", properties: { dataLanguage: language }, children: [element] };
      return [SKIP, index + 1];
    });
  };
}
