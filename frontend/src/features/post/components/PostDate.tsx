import { toPostDate } from "../model/postDate";

export function PostDate({ publishedAt, className, withYear = true }: { publishedAt: string; className?: string; withYear?: boolean }) {
  const date = toPostDate(publishedAt);
  return (
    <time className={className} dateTime={date}>
      {(withYear ? date : date.slice(5)).replaceAll("-", ".")}
    </time>
  );
}
