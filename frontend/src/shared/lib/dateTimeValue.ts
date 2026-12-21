const DOTTED_DATE = /^\d{4}(\.\d{2}){0,2}$/;

// "2026.03.27" 같은 표기를 <time dateTime>에 쓸 수 있는 값으로 바꾼다. 날짜가 아니면 undefined
export function toDateTimeValue(label: string): string | undefined {
  return DOTTED_DATE.test(label) ? label.replaceAll(".", "-") : undefined;
}
