"use client";

import { Button, Input, Text } from "@mantine/core";
import { Dropzone, type FileRejection } from "@mantine/dropzone";
import { IconPhotoUp } from "@tabler/icons-react";
import Image from "next/image";
import { unstable_rethrow } from "next/navigation";
import { useId, useRef, useState } from "react";
import { requestFailedMessage } from "../lib/runAction";
import type { StoredImage } from "../lib/storedImage";
import { uploadImage, type UploadResult } from "../lib/uploadImage";
import styles from "./ImageField.module.scss";

// 백엔드 제한과 같다
const maxFileBytes = 10 * 1024 * 1024;
const acceptedTypes = ["image/jpeg", "image/png", "image/webp"];

const rejectionMessages: Record<string, string> = {
  "file-too-large": "파일은 10MB 이하만 올릴 수 있습니다",
  "file-invalid-type": "JPG, PNG, WebP 이미지만 올릴 수 있습니다",
  "too-many-files": "이미지를 하나만 골라 주세요",
};

interface ImageFieldProps {
  label: string;
  value: StoredImage | null;
  onChange: (value: StoredImage | null) => void;
  className?: string;
}

// 이미지 하나를 고르면 바로 올리고 결과를 onChange로 알린다. 폼을 저장해야 화면에 연결된다
export function ImageField({ label, value, onChange, className }: ImageFieldProps) {
  const labelId = useId();
  const openPicker = useRef<() => void>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async ([file]: File[]) => {
    if (!file) return;
    const formData = new FormData();
    formData.set("file", file);
    setError(null);
    setIsUploading(true);
    const result = await uploadImage(formData).catch((failure: unknown): UploadResult => {
      unstable_rethrow(failure);
      return { message: requestFailedMessage };
    });
    setIsUploading(false);
    if ("image" in result) onChange(result.image);
    else setError(result.message);
  };

  const reject = ([rejection]: FileRejection[]) => {
    const code = rejection?.errors[0]?.code ?? "";
    setError(rejectionMessages[code] ?? "이 파일은 올릴 수 없습니다");
  };

  return (
    <Input.Wrapper
      size="md"
      className={className}
      role="group"
      aria-labelledby={labelId}
      label={label}
      labelElement="div"
      labelProps={{ id: labelId }}
      error={error}
      errorProps={{ role: "alert" }}
    >
      <Dropzone
        className={styles.dropzone}
        openRef={openPicker}
        accept={acceptedTypes}
        maxSize={maxFileBytes}
        multiple={false}
        loading={isUploading}
        rejectColor="var(--color-ink)"
        // 누르는 곳은 아래 버튼 하나로 두어 키보드와 보조 기술에서도 같게 쓴다
        activateOnClick={false}
        activateOnKeyboard={false}
        enablePointerEvents
        inputProps={{ "aria-labelledby": labelId }}
        onDrop={upload}
        onReject={reject}
      >
        <div className={styles.content}>
          <div className={styles.preview}>
            {value ? <Image src={value.url} alt="올린 이미지" fill sizes="8rem" className={styles.image} /> : <IconPhotoUp aria-hidden />}
          </div>
          <div className={styles.guide}>
            <Text size="sm" role="status">
              {isUploading ? "올리는 중입니다" : "이미지를 끌어 놓거나 골라 주세요. JPG, PNG, WebP, 10MB까지 됩니다."}
            </Text>
            <Text size="sm" c="dimmed">
              사진의 촬영 위치 정보가 공개 파일에 남습니다.
            </Text>
            <div className={styles.actions}>
              <Button variant="default" disabled={isUploading} onClick={() => openPicker.current?.()}>
                {value ? "바꾸기" : "이미지 고르기"}
              </Button>
              {value ? (
                <Button
                  variant="subtle"
                  disabled={isUploading}
                  onClick={() => {
                    setError(null);
                    onChange(null);
                  }}
                >
                  빼기
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </Dropzone>
    </Input.Wrapper>
  );
}
