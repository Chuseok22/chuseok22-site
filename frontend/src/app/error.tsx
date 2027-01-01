"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";
import { Button } from "@/shared/components/Button";
import styles from "./error.module.scss";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  // 서버에서 다시 가져와야 하므로 새로 고친 뒤 오류 화면을 걷는다
  const retry = () =>
    startTransition(() => {
      router.refresh();
      reset();
    });

  return (
    <div className={styles.error} role="alert">
      <p>내용을 불러오지 못했습니다.</p>
      <Button onClick={retry}>다시 시도</Button>
    </div>
  );
}
