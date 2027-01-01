"use client";

import { Button, SegmentedControl, TextInput } from "@mantine/core";
import { modals } from "@mantine/modals";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { type ReactNode, type SyntheticEvent, type UIEvent, useRef, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { AdminForm } from "@/shared/components/AdminForm";
import { runAction } from "@/shared/lib/runAction";
import { savePost, type SavePostResult } from "../api/actions";
import { useIsFuture } from "../hooks/useIsFuture";
import { getPublishLabel, postAdminPath, type PostFormValues, postMaxLength, toPostRequest, toSeoulDateTime } from "../model/postForm";
import type { PostCategory, PostImage, PostStatus } from "../model/types";
import styles from "./PostForm.module.scss";
import { PostPreview } from "./PostPreview";
import { PostSettings } from "./PostSettings";

// 편집기는 커서, 글을 쓰는 화면에서만 내려받는다
const MarkdownEditor = dynamic(() => import("./MarkdownEditor").then((module) => module.MarkdownEditor), {
  ssr: false,
  loading: () => <p className={styles.loading}>편집기를 불러오고 있습니다.</p>,
});

interface PostFormProps {
  id?: string;
  status: PostStatus;
  initialValues: PostFormValues;
  initialImages: readonly PostImage[];
  initialPreview: ReactNode;
  categories: readonly PostCategory[];
}

export function PostForm({ id, status, initialValues, initialImages, initialPreview, categories }: PostFormProps) {
  const router = useRouter();
  const { control, register, handleSubmit, reset, getValues, setValue, formState } = useForm<PostFormValues>({
    defaultValues: initialValues,
  });
  const { isDirty, isSubmitting, defaultValues } = formState;
  const [images, setImages] = useState(initialImages);
  // 좁은 화면에서 보이는 쪽. 넓은 화면에서는 둘 다 보인다
  const [pane, setPane] = useState("write");
  const settingsRef = useRef<HTMLDetailsElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const isFuture = useIsFuture(useWatch({ control, name: "publishedAt" }));

  const save = (published: boolean) =>
    handleSubmit(async (values) => {
      let saved: SavePostResult["post"];
      const isSaved = await runAction(async () => {
        const result = await savePost(id, toPostRequest(values, defaultValues?.publishedAt ?? "", published));
        saved = result.post;
        return result;
      });
      if (!isSaved || !saved) return;
      if (!id) {
        // 떠난 화면도 입력을 기억하므로 비우지 않으면 다음 글쓰기 화면에 방금 쓴 글이 남는다
        reset();
        router.replace(`${postAdminPath}/${saved.id}`);
        return;
      }
      // 다른 글에서 가져온 media: 이미지는 저장해야 주소를 안다
      const newImages = saved.contentImages.filter((image) => !images.some(({ storedFileId }) => storedFileId === image.storedFileId));
      if (newImages.length > 0) setImages((current) => [...current, ...newImages]);
      const publishedAt = saved.publishedAt ? toSeoulDateTime(saved.publishedAt) : "";
      const isTimeUntouched = getValues("publishedAt") === values.publishedAt;
      // 기준값만 바꾼다. 저장하는 동안 더 고친 입력은 미저장으로 남는다
      reset({ ...values, publishedAt }, { keepValues: true });
      // 처음 공개하면 서버가 정한 시각을 보여 준다
      if (isTimeUntouched) setValue("publishedAt", publishedAt, { shouldDirty: true });
    });

  // 누른 버튼이 초안인지 공개인지 정한다. 엔터로 저장하면 브라우저가 첫 번째 저장 버튼을 누른 것으로 본다
  const submit = (event: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    const isDraft = event.nativeEvent.submitter?.getAttribute("value") === "draft";
    return save(!isDraft)(event);
  };

  const hideLabel = status === "scheduled" ? "예약 취소" : "감추기";

  const confirmHide = () =>
    modals.openConfirmModal({
      title: status === "scheduled" ? "예약을 취소할까요?" : "글을 감출까요?",
      children: "지금 쓴 내용을 저장하고 초안으로 바꿉니다. 공개 화면에는 보이지 않습니다. 공개 시각은 남아 있어 다시 공개할 수 있습니다.",
      labels: { confirm: hideLabel, cancel: "그대로 두기" },
      onConfirm: () => save(false)(),
    });

  // 접힌 칸 안의 입력은 브라우저가 가리킬 수 없어 안내 없이 저장만 막힌다
  const openInvalidSettings = (event: SyntheticEvent) => {
    const settings = settingsRef.current;
    if (settings?.contains(event.target as Node)) settings.open = true;
  };

  // 긴 글에서 고치는 곳과 보이는 곳이 멀어지지 않게 비율로 맞춘다
  const followScroll = ({ target }: UIEvent) => {
    const preview = previewRef.current;
    if (!preview || !(target instanceof HTMLElement)) return;
    const ratio = target.scrollTop / Math.max(target.scrollHeight - target.clientHeight, 1);
    preview.scrollTop = ratio * (preview.scrollHeight - preview.clientHeight);
  };

  const renderActions = (isUploading: boolean) => {
    const isLocked = isSubmitting || isUploading;
    return (
      <>
        {status === "draft" ? (
          <Button type="submit" value="draft" variant="default" disabled={!isDirty || isLocked}>
            초안 저장
          </Button>
        ) : (
          <Button variant="default" disabled={isLocked} onClick={confirmHide}>
            {hideLabel}
          </Button>
        )}
        <Button type="submit" value="publish" disabled={(status !== "draft" && !isDirty) || isUploading} loading={isSubmitting}>
          {getPublishLabel(status, isFuture)}
        </Button>
      </>
    );
  };

  return (
    // 새 글은 저장하면 그 글의 수정 화면으로 옮긴다. 그 사이에 쓴 글이 사라지지 않게 입력을 잠근다
    <div className={styles.page} inert={!id && isSubmitting} onInvalidCapture={openInvalidSettings}>
      <AdminForm isDirty={isDirty} isSaving={isSubmitting} onSubmit={submit} onReset={() => reset()} renderActions={renderActions}>
        <TextInput
          label="제목"
          required
          size="lg"
          classNames={{ input: styles.title }}
          maxLength={postMaxLength.title}
          {...register("title")}
        />
        <PostSettings
          ref={settingsRef}
          control={control}
          register={register}
          setValue={setValue}
          status={status}
          savedSlug={defaultValues?.slug ?? ""}
          hasPublishedAt={Boolean(defaultValues?.publishedAt)}
          categories={categories}
        />
        <div>
          <SegmentedControl
            fullWidth
            className={styles.paneSwitch}
            aria-label="보기"
            value={pane}
            onChange={setPane}
            data={[
              { value: "write", label: "쓰기" },
              { value: "preview", label: "미리보기" },
            ]}
          />
          <div className={styles.workspace} data-pane={pane}>
            <section className={styles.write} aria-label="본문 쓰기" onScrollCapture={followScroll}>
              <Controller
                control={control}
                name="content"
                render={({ field }) => (
                  <MarkdownEditor
                    value={field.value}
                    onChange={field.onChange}
                    onUpload={(image) => setImages((current) => [...current, image])}
                  />
                )}
              />
            </section>
            <PostPreview
              ref={previewRef}
              className={styles.preview}
              control={control}
              images={images}
              initialContent={initialValues.content}
              initialPreview={initialPreview}
            />
          </div>
        </div>
      </AdminForm>
    </div>
  );
}
