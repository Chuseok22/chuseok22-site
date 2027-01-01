export type YearMonth = { year: number; month: number };

const MONTHS_PER_YEAR = 12;

// origin과 같은 달이 0이고, 이전 달은 음수다
export function monthOffset(date: YearMonth, origin: YearMonth): number {
  return (date.year - origin.year) * MONTHS_PER_YEAR + (date.month - origin.month);
}

// 달 고르기 부품은 그 달 1일을 "2026-01-01" 모양으로 주고받는다
export function toDateString({ year, month }: YearMonth): string {
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-01`;
}

export function fromDateString(date: string): YearMonth {
  const [year, month] = date.split("-").map(Number);
  return { year, month };
}
