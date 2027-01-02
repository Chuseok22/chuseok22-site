import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { type MarkdownLayout, renderMarkdown } from "./renderMarkdown";

vi.mock("server-only", () => ({}));

const image = {
  storedFileId: "4a788426-b129-4c94-9733-c80f297ffebe",
  url: "http://localhost:8080/media/public/4a/4a788426-b129-4c94-9733-c80f297ffebe.png",
  width: 1200,
  height: 600,
};

async function render(content: string, layout: MarkdownLayout = "article") {
  const { body, headings } = await renderMarkdown(content, [image], layout);
  return { html: renderToStaticMarkup(body), headings };
}

describe("renderMarkdown", () => {
  it("원시 HTML을 태그로 만들지 않는다", async () => {
    const { html } = await render('<script>alert(1)</script>\n\n글 <img src=x onerror="alert(1)"> 끝');
    expect(html).not.toMatch(/<script|<img/);
  });

  it.each(["javascript:alert(1)", "JaVaScRiPt:alert(1)", "data:text/html,x", "vbscript:x"])("%s 링크의 주소를 비운다", async (href) => {
    const { html } = await render(`[누르기](${href}) ![그림](${href})`);
    expect(html).not.toMatch(/javascript:|data:|vbscript:/i);
  });

  it("h1이 있으면 모두 한 단계 내리고 h2와 h3을 목차에 담는다", async () => {
    const { html, headings } = await render("# 준비\n\n## 설치 `npm`\n\n### 더 깊이\n\n# 준비");
    expect(html).not.toContain("<h1");
    expect(headings).toEqual([
      { id: "준비", text: "준비", level: 2 },
      { id: "설치-npm", text: "설치 npm", level: 3 },
      { id: "준비-1", text: "준비", level: 2 },
    ]);
  });

  it("h1이 없으면 제목 단계를 그대로 둔다", async () => {
    const { headings } = await render("## 준비\n\n### 설치");
    expect(headings.map(({ level }) => level)).toEqual([2, 3]);
  });

  it("문장 부호뿐인 제목은 목차에서 뺀다", async () => {
    const { headings } = await render("## !!!\n\n## 준비");
    expect(headings.map(({ text }) => text)).toEqual(["준비"]);
  });

  it("media 이미지를 이 사이트의 주소와 크기로 바꾼다", async () => {
    const { html } = await render(`![구성도](media:${image.storedFileId.toUpperCase()})`);
    expect(html).toContain(encodeURIComponent(`/media/public/4a/${image.storedFileId}.png`));
    expect(html).toContain('width="1200" height="600"');
  });

  it("모르는 media 이미지는 설명만 남긴다", async () => {
    const { html } = await render("![구성도](media:00000000-0000-0000-0000-000000000000)");
    expect(html).not.toContain("<img");
    expect(html).toContain("구성도");
  });

  it("코드에 색을 입히고 언어를 적는다. 모르는 언어도 오류가 나지 않는다", async () => {
    const { html } = await render("```java\nint a = 1;\n```\n\n```모르는말\nabc\n```\n\n```\n그냥\n```");
    expect(html).toContain("--shiki-token-keyword");
    expect(html).toContain(">java<");
    expect(html).toContain(">모르는말<");
    expect(html).toContain("그냥");
  });

  it("조사가 붙은 굵은 글씨를 굵게 그린다", async () => {
    const { html } = await render("**굵게(괄호)**는");
    expect(html).toContain("<strong>굵게(괄호)</strong>는");
  });

  it("sections는 큰 제목마다 구역으로 묶고, 첫 제목 앞의 글도 남긴다", async () => {
    const { html } = await render("머리말\n\n## 문제\n\n### 원인\n\n내용\n\n## 결과", "sections");
    const outline = html.replace(/ (class|id)="[^"]*"/g, "").replace(/\n/g, "");
    expect(outline).toBe(
      "<div><section><div><p>머리말</p></div></section>" +
        "<section><h2>문제</h2><div><h3>원인</h3><p>내용</p></div></section>" +
        "<section><h2>결과</h2><div></div></section></div>",
    );
  });

  it("sections도 원시 HTML과 위험한 주소를 막는다", async () => {
    const { html } = await render('## <img src=x onerror="alert(1)">\n\n<script>alert(1)</script>\n\n[누르기](javascript:alert(1))', "sections");
    expect(html).not.toMatch(/<script|<img|javascript:/);
  });
});
