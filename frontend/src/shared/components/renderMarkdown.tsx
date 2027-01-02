import "server-only";
import rehypeShiki from "@shikijs/rehype";
import { toString } from "hast-util-to-string";
import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactElement } from "react";
import { MarkdownAsync, type Components, type ExtraProps } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkCjkFriendly from "remark-cjk-friendly";
import remarkGfm from "remark-gfm";
import { createCssVariablesTheme } from "shiki";
import { collectHeadings, frameCodeBlocks, groupSections, lowerHeadings, type MarkdownHeading, mermaidLanguage, resolveMediaImages } from "../lib/markdownTree";
import type { SizedImage } from "../lib/storedImage";
import { CopyButton } from "./CopyButton";
import { MermaidDiagram } from "./MermaidDiagram";
import styles from "./renderMarkdown.module.scss";

// 본문 폭(--layout-prose)과 같다
const bodyImageSizes = "(min-width: 48rem) 44rem, 90vw";

// 색은 디자인 토큰이 정한다. shiki는 글자마다 변수 이름만 적는다
const codeTheme = createCssVariablesTheme({ name: "site", variablePrefix: "--shiki-" });

function CodeFigure({ children, node, "data-language": language }: ComponentProps<"figure"> & ExtraProps & { "data-language"?: string }) {
  // 미리보기에서 원문을 고치면 도식을 새로 그리고, 그대로면 다시 그리지 않게 원문을 key로 쓴다
  if (language === mermaidLanguage) return <MermaidDiagram key={node && toString(node)}>{children}</MermaidDiagram>;

  return (
    <figure className={styles.code} data-part="codeBlock">
      <figcaption className={styles.codeBar}>
        <span>{language}</span>
        <CopyButton />
      </figcaption>
      {children}
    </figure>
  );
}

function ScrollableTable({ children }: ComponentProps<"table">) {
  return (
    // 넘치는 표를 키보드로도 옆으로 넘길 수 있게 포커스를 받는다
    <div className={styles.table} role="region" aria-label="표" tabIndex={0}>
      <table>{children}</table>
    </div>
  );
}

function BodyImage({ src, alt = "", width, height, title }: ComponentProps<"img">) {
  if (typeof src !== "string" || !src) return null;
  if (width && height) {
    return <Image src={src} alt={alt} width={Number(width)} height={Number(height)} title={title} sizes={bodyImageSizes} />;
  }
  // 다른 사이트의 이미지는 크기를 모르고, 허용하지 않은 주소라 next/image가 거절한다
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} title={title} loading="lazy" />;
}

// id와 aria 값은 각주가 본문과 서로 오갈 때 쓴다
function BodyLink({ href = "", children, id, "aria-describedby": describedBy, "aria-label": label }: ComponentProps<"a">) {
  // 위험한 주소는 비워져 온다. 빈 링크는 지금 화면으로 이어지므로 글자만 남긴다
  if (!href) return <span>{children}</span>;
  if (href.startsWith("/") && !href.startsWith("//")) return <Link href={href}>{children}</Link>;
  const isExternal = /^(https?:)?\/\//i.test(href);
  return (
    <a id={id} aria-describedby={describedBy} aria-label={label} href={href} {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

function TaskCheckbox({ checked }: ComponentProps<"input">) {
  return <input type="checkbox" checked={checked} disabled aria-label={checked ? "끝낸 일" : "남은 일"} />;
}

const components: Components = {
  figure: CodeFigure,
  table: ScrollableTable,
  img: BodyImage,
  a: BodyLink,
  input: TaskCheckbox,
};

// article은 한 단으로 이어지는 글, sections는 큰 제목마다 왼쪽에 제목, 오른쪽에 내용을 두는 글이다
export type MarkdownLayout = "article" | "sections";

// 마크다운을 화면으로 바꾸는 단 하나의 길이다. 공개 화면과 관리자 미리보기가 함께 쓴다.
// 원시 HTML은 react-markdown이 글자로만 그리고, 위험한 주소는 기본 urlTransform이 비운다
export async function renderMarkdown(
  content: string,
  images: readonly SizedImage[],
  layout: MarkdownLayout,
): Promise<{ body: ReactElement; headings: readonly MarkdownHeading[] }> {
  const headings: MarkdownHeading[] = [];
  const markdown = await MarkdownAsync({
    children: content,
    components,
    remarkPlugins: [remarkGfm, remarkCjkFriendly],
    remarkRehypeOptions: { footnoteLabel: "각주", footnoteBackLabel: "본문으로 돌아가기" },
    rehypePlugins: [
      lowerHeadings,
      rehypeSlug,
      [collectHeadings, { headings }],
      [resolveMediaImages, { images }],
      frameCodeBlocks,
      ...(layout === "sections" ? [groupSections] : []),
      // 언어 문법은 글에 나온 것만 불러온다
      [rehypeShiki, { theme: codeTheme, langs: [], lazy: true, fallbackLanguage: "text" }],
    ],
  });
  return { body: <div className={layout === "sections" ? `${styles.body} ${styles.sections}` : styles.body}>{markdown}</div>, headings };
}
