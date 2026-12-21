export type YearMonth = { year: number; month: number };

const MONTHS_PER_YEAR = 12;

// origin과 같은 달이 0이고, 이전 달은 음수다
export function monthOffset(date: YearMonth, origin: YearMonth): number {
  return (date.year - origin.year) * MONTHS_PER_YEAR + (date.month - origin.month);
}
