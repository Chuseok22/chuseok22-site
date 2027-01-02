import { Button, Text, TextInput } from "@mantine/core";
import type { UseFormRegisterReturn } from "react-hook-form";
import { slugHint, slugMaxLength, slugPattern, suggestSlug } from "../lib/slug";
import styles from "./SlugField.module.scss";

interface SlugFieldProps {
  registration: UseFormRegisterReturn;
  value: string;
  placeholder: string;
  // 주소가 비었을 때 이 글로 주소를 제안한다
  source: string;
  onSuggest: (slug: string) => void;
  // 이미 쓰는 주소를 바꿀 때의 안내
  warning?: string;
}

// 공개 화면의 주소를 쓰는 칸
export function SlugField({ registration, value, placeholder, source, onSuggest, warning }: SlugFieldProps) {
  const suggestion = value ? "" : suggestSlug(source);

  return (
    <div>
      <TextInput
        label="주소"
        description={slugHint}
        required
        placeholder={placeholder}
        pattern={slugPattern}
        title={slugHint}
        maxLength={slugMaxLength}
        {...registration}
      />
      {suggestion ? (
        <Button variant="subtle" size="xs" className={styles.suggestion} onClick={() => onSuggest(suggestion)}>
          제목에서 만들기: {suggestion}
        </Button>
      ) : null}
      {warning ? (
        <Text size="sm" role="alert" className={styles.warning}>
          {warning}
        </Text>
      ) : null}
    </div>
  );
}
