"use client";

import { Anchor, Button, NativeSelect, Paper, SegmentedControl, TagsInput, Text, Textarea, TextInput } from "@mantine/core";
import { useRouter } from "next/navigation";
import { type Ref, useTransition } from "react";
import { type Control, Controller, type UseFormRegister, type UseFormSetValue, useWatch } from "react-hook-form";
import { ImageField } from "@/shared/components/ImageField";
import {
  postCategoryAdminPath,
  type PostFormValues,
  postMaxLength,
  slugHint,
  slugPattern,
  statusLabels,
  suggestSlug,
} from "../model/postForm";
import type { PostCategory, PostStatus, PostThumbnailTone } from "../model/types";
import styles from "./PostSettings.module.scss";
import { PostThumbnail } from "./PostThumbnail";

const tones: { value: PostThumbnailTone; label: string }[] = [
  { value: "navy", label: "남색" },
  { value: "gray", label: "회색" },
  { value: "lilac", label: "연보라" },
];

interface PostSettingsProps {
  ref: Ref<HTMLDetailsElement>;
  control: Control<PostFormValues>;
  register: UseFormRegister<PostFormValues>;
  setValue: UseFormSetValue<PostFormValues>;
  status: PostStatus;
  savedSlug: string;
  hasPublishedAt: boolean;
  categories: readonly PostCategory[];
}

// 본문 말고 정할 것을 모은 접는 칸. 접어도 지금 값이 한 줄로 보인다
export function PostSettings(props: PostSettingsProps) {
  const { ref, control, register, setValue, status, savedSlug, hasPublishedAt, categories } = props;
  const [title, slug, categoryId, tags, coverImage, thumbnail] = useWatch({
    control,
    name: ["title", "slug", "categoryId", "tags", "coverImage", "thumbnail"],
  });
  const router = useRouter();
  const [isReloading, startReloading] = useTransition();
  const categoryName = categories.find(({ id }) => id === categoryId)?.name;
  const suggestion = slug ? "" : suggestSlug(title);
  const isLinkBroken = status === "published" && slug !== savedSlug;

  return (
    <Paper component="details" withBorder className={styles.settings} ref={ref}>
      <summary className={styles.summary}>
        <b>글 설정</b>
        <span className={styles.current}>
          {[statusLabels[status], categoryName ?? "분류 없음", slug ? `/blog/${slug}` : "주소 없음", ...tags.map((tag) => `#${tag}`)].join(" · ")}
        </span>
      </summary>
      <div className={styles.fields}>
        <div>
          <TextInput
            label="주소"
            description={slugHint}
            required
            placeholder="git-worktree"
            pattern={slugPattern}
            title={slugHint}
            maxLength={postMaxLength.slug}
            {...register("slug")}
          />
          {suggestion ? (
            <Button
              variant="subtle"
              size="xs"
              className={styles.suggestion}
              onClick={() => setValue("slug", suggestion, { shouldDirty: true })}
            >
              제목에서 만들기: {suggestion}
            </Button>
          ) : null}
          {isLinkBroken ? (
            <Text size="sm" role="alert" className={styles.warning}>
              공개한 글의 주소를 바꾸면 이전 주소(/blog/{savedSlug})로 들어온 사람은 글을 볼 수 없습니다.
            </Text>
          ) : null}
        </div>
        <div>
          <NativeSelect
            size="md"
            label="분류"
            description="공개 목록에서 글을 묶습니다"
            required
            data={[{ value: "", label: "분류 고르기" }, ...categories.map(({ id, name }) => ({ value: id, label: name }))]}
            {...register("categoryId")}
          />
          {categories.length === 0 ? (
            <Text size="sm">
              분류가 없습니다.{" "}
              <Anchor href={`${postCategoryAdminPath}/new`} target="_blank">
                새 탭에서 추가
              </Anchor>
              한 뒤{" "}
              {/* 화면을 새로 고치면 쓰던 글이 사라지므로 목록만 다시 가져온다 */}
              <Button variant="default" size="xs" loading={isReloading} onClick={() => startReloading(() => router.refresh())}>
                분류 다시 불러오기
              </Button>
            </Text>
          ) : null}
        </div>
        <Textarea
          label="요약"
          description="목록과 검색 결과에 보입니다. 공개하려면 꼭 있어야 합니다"
          autosize
          minRows={2}
          className={styles.wide}
          maxLength={postMaxLength.summary}
          {...register("summary")}
        />
        <Controller
          control={control}
          name="tags"
          render={({ field }) => (
            <TagsInput
              {...field}
              label="태그"
              description="쓰고 엔터나 쉼표를 누르면 하나씩 들어갑니다"
              size="md"
              maxLength={postMaxLength.tag}
              maxTags={postMaxLength.tagCount}
            />
          )}
        />
        <TextInput
          type="datetime-local"
          label="공개 시각 (한국 시각)"
          description={
            hasPublishedAt
              ? "앞으로 올 시각이면 그때까지 감춥니다"
              : "비우면 공개하는 때로 정합니다. 앞으로 올 시각이면 그때까지 감춥니다"
          }
          required={hasPublishedAt}
          max="9999-12-31T23:59"
          {...register("publishedAt")}
        />
        <Controller
          control={control}
          name="coverImage"
          render={({ field }) => (
            <ImageField label="대표 이미지 (없어도 됩니다)" value={field.value} onChange={field.onChange} />
          )}
        />
        <div className={styles.thumbnail}>
          <div className={styles.thumbnailFields}>
            <TextInput
              label="글자 썸네일"
              description="대표 이미지가 없을 때 보입니다. 비우면 분류 이름이 나옵니다"
              placeholder="UID / GID"
              maxLength={postMaxLength.heading}
              {...register("thumbnail.heading")}
            />
            {thumbnail.heading.trim() ? (
              <>
                <Textarea label="작은 글" autosize maxLength={postMaxLength.detail} {...register("thumbnail.detail")} />
                <Controller
                  control={control}
                  name="thumbnail.tone"
                  render={({ field }) => (
                    <SegmentedControl
                      ref={field.ref}
                      value={field.value}
                      onChange={field.onChange}
                      data={tones}
                      aria-label="글자 썸네일 색"
                      className={styles.tones}
                    />
                  )}
                />
              </>
            ) : null}
          </div>
          <div className={styles.thumbnailPreview}>
            <PostThumbnail
              post={{
                category: { name: categoryName ?? "분류" },
                // 크기는 쓰지 않는다. 자리의 비율에 맞춰 채운다
                coverImage: coverImage && { ...coverImage, width: 0, height: 0 },
                thumbnail: thumbnail.heading.trim() ? thumbnail : null,
              }}
              size="medium"
              imageSizes="20rem"
            />
          </div>
        </div>
      </div>
    </Paper>
  );
}
