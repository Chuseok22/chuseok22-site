"use client";

import { Text } from "@mantine/core";
import { unstable_rethrow } from "next/navigation";
import { type ReactNode, type Ref, startTransition, useEffect, useRef, useState } from "react";
import { type Control, useWatch } from "react-hook-form";
import { requestFailedMessage } from "@/shared/lib/runAction";
import { previewPost } from "../api/actions";
import type { PostFormValues } from "../model/postForm";
import type { PostImage } from "../model/types";
import styles from "./PostPreview.module.scss";

// 입력이 이만큼 멈추면 새로 그린다
const PAUSE_MS = 500;

interface PostPreviewProps {
  ref: Ref<HTMLDivElement>;
  className?: string;
  control: Control<PostFormValues>;
  images: readonly PostImage[];
  initialContent: string;
  initialPreview: ReactNode;
}

// 공개 글과 같은 렌더러로 서버에서 그린 본문을 보여 준다
export function PostPreview({ ref, className, control, images, initialContent, initialPreview }: PostPreviewProps) {
  const content = useWatch({ control, name: "content" });
  const [body, setBody] = useState(initialPreview);
  const [failure, setFailure] = useState<{ content: string; message: string } | null>(null);
  const shown = useRef({ content: initialContent, images });

  useEffect(() => {
    // 그리는 중에 보이는 내용으로 되돌아왔으면 새로 부를 것이 없다
    if (content === shown.current.content && images === shown.current.images) return;
    let isStale = false;
    const timer = setTimeout(async () => {
      const result = await previewPost(content, images).catch((error: unknown) => {
        unstable_rethrow(error);
        return { message: requestFailedMessage };
      });
      // 더 늦게 쓴 글이 있으면 그 결과만 보여 준다
      if (isStale) return;
      if ("body" in result) {
        shown.current = { content, images };
        // 받은 화면의 부품이 도착할 때까지 이전 미리보기를 둔다. 그냥 바꾸면 화면 전체가 잠깐 가려져 편집기가 커서를 잃는다
        startTransition(() => setBody(result.body));
      }
      setFailure("message" in result ? { content, message: result.message } : null);
    }, PAUSE_MS);
    return () => {
      isStale = true;
      clearTimeout(timer);
    };
  }, [content, images]);

  return (
    // 키보드로도 스크롤할 수 있게 포커스를 받는다
    <div ref={ref} className={`${styles.preview} ${className ?? ""}`} role="region" aria-label="미리보기" tabIndex={0}>
      <p className={styles.label}>미리보기</p>
      {failure?.content === content ? (
        <Text size="sm" role="alert" className={styles.failure}>
          {failure.message}
        </Text>
      ) : null}
      {/* 본문의 링크를 눌러 쓰던 화면을 떠나지 않게 한다 */}
      <div className={styles.body} inert>
        {content.trim() ? body : <p className={styles.empty}>본문을 쓰면 공개 화면과 같은 모양으로 보입니다.</p>}
      </div>
    </div>
  );
}
