export type RichSegment = string | { text: string; emphasis: "underline" | "bold" };

export type RichText = readonly RichSegment[];

export function toPlainText(value: RichText): string {
  return value.map((segment) => (typeof segment === "string" ? segment : segment.text)).join("");
}
