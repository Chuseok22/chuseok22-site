"use client";

import { Button, Input, Text } from "@mantine/core";
import { Dropzone, type FileRejection } from "@mantine/dropzone";
import { IconPhotoUp } from "@tabler/icons-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { acceptedImageTypes, maxImageBytes, toRejectionMessage, uploadImageFile } from "../lib/imageFile";
import type { SizedImage, StoredImage } from "../lib/storedImage";
import { useUploadGuard } from "../lib/uploadGuard";
import styles from "./ImageField.module.scss";

interface ImageFieldProps {
  label: string;
  value: StoredImage | null;
  onChange: (value: SizedImage | null) => void;
  className?: string;
}

// 이미지 하나를 고르면 바로 올리고 결과를 onChange로 알린다. 폼을 저장해야 화면에 연결된다
export function ImageField({ label, value, onChange, className }: ImageFieldProps) {
  const labelId = useId();
  const openPicker = useRef<() => void>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useUploadGuard(isUploading);

  // 올리는 동안 줄의 순서가 바뀌거나 줄이 사라져도 다른 줄에 넣지 않게 끝났을 때의 onChange를 부른다
  const latestOnChange = useRef<ImageFieldProps["onChange"]>(null);
  useEffect(() => {
    latestOnChange.current = onChange;
    return () => {
      latestOnChange.current = null;
    };
  }, [onChange]);

  const upload = async ([file]: File[], [rejection]: FileRejection[]) => {
    // 여러 개를 놓으면 첫 파일만 받아들여진다. 말없이 하나만 올리지 않고 다시 고르게 한다
    if (rejection) {
      setError(toRejectionMessage(rejection.errors[0]?.code));
      return;
    }
    if (!file) return;
    setError(null);
    setIsUploading(true);
    const result = await uploadImageFile(file);
    setIsUploading(false);
    if ("image" in result) latestOnChange.current?.(result.image);
    else setError(result.message);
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
        accept={acceptedImageTypes}
        maxSize={maxImageBytes}
        multiple={false}
        loading={isUploading}
        rejectColor="var(--color-ink)"
        // 누르는 곳은 아래 버튼 하나로 두어 키보드와 보조 기술에서도 같게 쓴다
        activateOnClick={false}
        activateOnKeyboard={false}
        enablePointerEvents
        inputProps={{ "aria-labelledby": labelId }}
        onDrop={() => {}}
        onDropAny={upload}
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
              사진에 든 촬영 위치 정보는 지우고 저장합니다.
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
