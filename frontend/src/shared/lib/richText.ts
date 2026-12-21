export type RichSegment = string | { text: string; emphasis: "underline" | "bold" };

export type RichText = readonly RichSegment[];
