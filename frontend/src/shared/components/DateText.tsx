import { toDateTimeValue } from "../lib/dateTimeValue";

// 유효한 날짜일 때만 <time>으로, 기간 같은 글은 <span>으로 그린다
export function DateText({ label, className }: { label: string; className?: string }) {
  const dateTime = toDateTimeValue(label);
  return dateTime ? (
    <time className={className} dateTime={dateTime}>
      {label}
    </time>
  ) : (
    <span className={className}>{label}</span>
  );
}
