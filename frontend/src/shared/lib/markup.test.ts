import { describe, expect, it } from "vitest";
import { escapeXml, toInlineJson } from "./markup";

describe("escapeXml", () => {
  it("XML에서 뜻이 있는 글자를 바꾼다", () => {
    expect(escapeXml(`<a href="x">A & B's</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;A &amp; B&apos;s&lt;/a&gt;");
  });

  it("XML이 허용하지 않는 제어 문자를 지우고 줄바꿈은 남긴다", () => {
    expect(escapeXml("가\u0008나\n다")).toBe("가나\n다");
  });
});

describe("toInlineJson", () => {
  it("값으로 script 태그를 닫을 수 없고 뜻은 그대로다", () => {
    const value = { title: "</script><script>alert(1)</script>" };
    expect(toInlineJson(value)).not.toContain("<");
    expect(JSON.parse(toInlineJson(value))).toEqual(value);
  });
});
