"use client";

import { Button, Text } from "@mantine/core";
import { Dropzone, type FileRejection } from "@mantine/dropzone";
import { useRef, useState } from "react";
import { acceptedImageTypes, maxImageBytes, toRejectionMessage, uploadImageFile } from "@/shared/lib/imageFile";
import type { StoredImage } from "@/shared/lib/storedImage";
import { useUploadGuard } from "@/shared/lib/uploadGuard";
import styles from "./SlideUpload.module.scss";

// 여러 장을 고르면 차례로 올리고, 한 장이 끝날 때마다 알린다. 실패한 파일은 이름과 이유를 보여 준다
export function SlideUpload({ onUpload }: { onUpload: (image: StoredImage) => void }) {
  const openPicker = useRef<() => void>(null);
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const [failures, setFailures] = useState<string[]>([]);
  useUploadGuard(progress !== null);

  const upload = async (files: File[], rejections: FileRejection[]) => {
    const failed = rejections.map(({ file, errors }) => `${file.name}: ${toRejectionMessage(errors[0]?.code)}`);
    setFailures(failed);
    for (const [index, file] of files.entries()) {
      setProgress({ current: index + 1, total: files.length });
      const result = await uploadImageFile(file);
      if ("image" in result) onUpload(result.image);
      else failed.push(`${file.name}: ${result.message}`);
    }
    setProgress(null);
    setFailures([...failed]);
  };

  return (
    <div>
      <Dropzone
        openRef={openPicker}
        accept={acceptedImageTypes}
        maxSize={maxImageBytes}
        loading={progress !== null}
        rejectColor="var(--color-ink)"
        // 누르는 곳은 아래 버튼 하나로 두어 키보드와 보조 기술에서도 같게 쓴다
        activateOnClick={false}
        activateOnKeyboard={false}
        enablePointerEvents
        inputProps={{ "aria-label": "화면 캡처 여러 장" }}
        onDrop={() => {}}
        onDropAny={upload}
      >
        <div className={styles.content}>
          <Text size="sm" role="status">
            {progress
              ? `${progress.total}장 중 ${progress.current}번째를 올리는 중입니다`
              : "여러 장을 한 번에 끌어 놓거나 골라 주세요. JPG, PNG, WebP, 한 장에 10MB까지 됩니다."}
          </Text>
          <Button variant="default" disabled={progress !== null} onClick={() => openPicker.current?.()}>
            여러 장 고르기
          </Button>
        </div>
      </Dropzone>
      {failures.length > 0 ? (
        <ul className={styles.failures} role="alert">
          {failures.map((failure, index) => (
            <li key={index}>{failure}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
