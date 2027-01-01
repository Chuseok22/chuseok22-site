export interface AccordionRow {
  label: string;
  summary: string;
  body: string;
}

export const emptyAccordionRow: AccordionRow = { label: "", summary: "", body: "" };

// 백엔드 검증과 같은 길이다
export const accordionRowMaxLength = { label: 100, summary: 300, body: 2000 };
