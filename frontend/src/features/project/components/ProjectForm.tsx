"use client";

import { SegmentedControl, TagsInput, TextInput } from "@mantine/core";
import { type ReactNode, useState } from "react";
import { flushSync } from "react-dom";
import { Controller, useForm, useWatch } from "react-hook-form";
import { AdminForm, AdminFormSection, wideField } from "@/shared/components/AdminForm";
import { ImageField } from "@/shared/components/ImageField";
import { MarkdownWorkspace } from "@/shared/components/MarkdownWorkspace";
import { RichTextField } from "@/shared/components/RichTextField";
import { SlugField } from "@/shared/components/SlugField";
import { SortableFieldList } from "@/shared/components/SortableFieldList";
import { useSaveEntry } from "@/shared/hooks/useSaveEntry";
import type { SizedImage } from "@/shared/lib/storedImage";
import { createProject, updateProject } from "../api/actions";
import {
  emptyLabeledValue,
  findSlideProblems,
  maxWorkItems,
  projectAdminPath,
  type ProjectFormValues,
  projectMaxLength,
  toProjectDraft,
} from "../model/projectForm";
import { toProjectPath } from "../model/projectPath";
import { ProjectDetail } from "./ProjectDetail";
import styles from "./ProjectForm.module.scss";
import { ProjectFormNavigation } from "./ProjectFormNavigation";
import { ProjectSummary } from "./ProjectSummary";
import { SlideUpload } from "./SlideUpload";

const sections = {
  basics: { id: "project-basics", title: "기본 정보" },
  summary: { id: "project-summary", title: "목록에 보이는 요약" },
  paragraphs: { id: "project-paragraphs", title: "본문" },
  slides: { id: "project-slides", title: "화면 캡처" },
  panel: { id: "project-panel", title: "요약 패널" },
  links: { id: "project-links", title: "링크" },
  techGroups: { id: "project-tech", title: "기술 스택" },
};

const panelKinds: { value: ProjectFormValues["panel"]["kind"]; label: string }[] = [
  { value: "none", label: "쓰지 않음" },
  { value: "scope", label: "글 목록" },
  { value: "figures", label: "숫자" },
];

const views = [
  { value: "basics", label: "기본 내용" },
  { value: "story", label: "상세 글" },
];

const previews = [
  { value: "summary", label: "목록" },
  { value: "detail", label: "상세" },
];

interface ProjectFormProps {
  id?: string;
  initialValues: ProjectFormValues;
  // 저장된 상세 글이 가리키는 이미지
  contentImages: readonly SizedImage[];
  initialStory: ReactNode;
}

export function ProjectForm({ id, initialValues, contentImages, initialStory }: ProjectFormProps) {
  const { control, register, handleSubmit, reset, getValues, setValue, formState } = useForm<ProjectFormValues>({
    defaultValues: initialValues,
  });
  const draft = useWatch({ control, compute: (values) => values });
  const [preview, setPreview] = useState("summary");
  const [view, setView] = useState("basics");
  // 편집기는 처음 열 때 내려받고, 그 뒤에는 쓰던 자리와 되돌리기 기록이 남게 숨기기만 한다
  const [isStoryOpened, setIsStoryOpened] = useState(false);
  const previewProject = { id: "preview", ...toProjectDraft(draft), contentImages };
  const savedSlug = formState.defaultValues?.slug ?? "";

  const showView = (next: string) => {
    setView(next);
    if (next === "story") setIsStoryOpened(true);
  };
  const showBasics = () => setView("basics");

  // 떠난 화면도 상태를 기억한다. 추가한 뒤 다시 추가할 때 기본 내용부터 쓰게 한다
  const resetForm: typeof reset = (...values) => {
    reset(...values);
    if (!id) showBasics();
  };

  const save = handleSubmit(
    useSaveEntry({ id, listPath: projectAdminPath, reset: resetForm, onCreate: createProject, onUpdate: updateProject }),
    // 막힌 입력은 모두 기본 내용에 있다
    showBasics,
  );

  const describeSlide = (index: number) => {
    const slide = getValues(`slides.${index}`);
    return { title: slide.caption, problems: findSlideProblems(slide) };
  };

  return (
    <AdminForm
      isDirty={formState.isDirty}
      isSaving={formState.isSubmitting}
      onSubmit={save}
      onReset={() => reset()}
      preview={
        view === "story" ? null : preview === "summary" ? (
          <ProjectSummary project={previewProject} />
        ) : (
          <ProjectDetail project={previewProject} story={<p className={styles.storyNote}>상세 글은 위의 ‘상세 글’에서 쓰면서 봅니다.</p>} />
        )
      }
      previewControl={
        <SegmentedControl size="xs" value={preview} onChange={setPreview} data={previews} aria-label="미리보기에서 볼 화면" />
      }
    >
      <SegmentedControl
        className={styles.segments}
        value={view}
        onChange={showView}
        data={views}
        aria-label="쓸 내용"
      />
      {/* 숨긴 입력은 브라우저가 가리킬 수 없어 안내 없이 저장만 막힌다. 안내하기 전에 펼쳐 둔다 */}
      <div hidden={view !== "basics"} onInvalidCapture={() => flushSync(showBasics)}>
        <ProjectFormNavigation sections={Object.values(sections)} />
        <div className={styles.sections}>
          <AdminFormSection {...sections.basics}>
            <TextInput
              label="분류"
              required
              className={wideField}
              placeholder="모바일 앱 · 팀 프로젝트"
              maxLength={projectMaxLength.kicker}
              {...register("kicker")}
            />
            <TextInput label="이름" required maxLength={projectMaxLength.title} {...register("title")} />
            <TextInput
              label="영문 이름"
              description="대표 그림이 없으면 그 자리에 크게 보입니다."
              maxLength={projectMaxLength.englishName}
              {...register("englishName")}
            />
            <div className={wideField}>
              <SlugField
                registration={register("slug")}
                value={draft.slug}
                placeholder="my-project"
                source={draft.englishName || draft.title}
                onSuggest={(suggestion) => setValue("slug", suggestion, { shouldDirty: true })}
                warning={
                  savedSlug && draft.slug !== savedSlug
                    ? `주소를 바꾸면 이전 주소(${toProjectPath(savedSlug)})로 들어온 사람은 프로젝트를 볼 수 없습니다.`
                    : undefined
                }
              />
            </div>
            <SortableFieldList control={control} name="facts" label="사실" emptyRow={emptyLabeledValue}>
              {(index) => (
                <>
                  <TextInput
                    label="이름"
                    required
                    placeholder="역할"
                    maxLength={projectMaxLength.label}
                    {...register(`facts.${index}.label`)}
                  />
                  <TextInput label="내용" required maxLength={projectMaxLength.value} {...register(`facts.${index}.value`)} />
                </>
              )}
            </SortableFieldList>
          </AdminFormSection>

          <AdminFormSection
            {...sections.summary}
            description="홈의 프로젝트 목록에 보입니다. 기술은 기술 스택의 앞에서부터 세 개, 대표 그림은 이미지가 있는 첫 캡처를 씁니다."
          >
            <TextInput
              label="한 줄 설명"
              required
              className={wideField}
              maxLength={projectMaxLength.summary}
              {...register("summary")}
            />
            <TextInput
              label="역할"
              required
              placeholder="3인 팀 · 유일한 개발자"
              className={wideField}
              maxLength={projectMaxLength.role}
              {...register("role")}
            />
            <TextInput
              label="성과 한 줄"
              description="강조해서 보입니다. 없으면 비워 두세요."
              className={wideField}
              maxLength={projectMaxLength.achievement}
              {...register("achievement")}
            />
            <TextInput
              label="한 일의 제목"
              required
              placeholder="앱 개발 전담"
              className={wideField}
              maxLength={projectMaxLength.workTitle}
              {...register("workTitle")}
            />
            <SortableFieldList control={control} name="workItems" label="한 일" emptyRow={{ text: "" }} maxRows={maxWorkItems}>
              {(index) => (
                <TextInput
                  label="내용"
                  required
                  className={wideField}
                  maxLength={projectMaxLength.workItem}
                  {...register(`workItems.${index}.text`)}
                />
              )}
            </SortableFieldList>
          </AdminFormSection>

          <AdminFormSection {...sections.paragraphs}>
            <SortableFieldList control={control} name="paragraphs" label="문단" emptyRow={{ text: [] }}>
              {(index) => (
                <Controller
                  control={control}
                  name={`paragraphs.${index}.text`}
                  render={({ field }) => (
                    <RichTextField label="글" className={wideField} value={field.value} onChange={field.onChange} />
                  )}
                />
              )}
            </SortableFieldList>
          </AdminFormSection>

          <AdminFormSection {...sections.slides} description="이 순서대로 넘겨 봅니다. 이미지가 없는 캡처는 보이지 않습니다.">
            <SortableFieldList
              control={control}
              name="slides"
              label="캡처"
              emptyRow={{ caption: "", alt: "", image: null }}
              describeRow={describeSlide}
              renderAppender={(append) => (
                <SlideUpload onUpload={(image) => append({ caption: "", alt: "", image }, { shouldFocus: false })} />
              )}
            >
              {(index) => (
                <>
                  <Controller
                    control={control}
                    name={`slides.${index}.image`}
                    render={({ field }) => (
                      <ImageField
                        label={`캡처 ${index + 1} 이미지`}
                        className={wideField}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                  <TextInput
                    label="설명"
                    description="캡처 아래에 보입니다."
                    required
                    maxLength={projectMaxLength.caption}
                    {...register(`slides.${index}.caption`)}
                  />
                  <TextInput
                    label="대체 글"
                    description="이미지를 볼 수 없을 때 읽어 줍니다."
                    required
                    maxLength={projectMaxLength.alt}
                    {...register(`slides.${index}.alt`)}
                  />
                </>
              )}
            </SortableFieldList>
          </AdminFormSection>

          <AdminFormSection {...sections.panel} description="이미지가 있는 캡처가 하나도 없을 때 그 자리에 보입니다.">
            <Controller
              control={control}
              name="panel.kind"
              render={({ field }) => (
                <SegmentedControl
                  ref={field.ref}
                  value={field.value}
                  onChange={field.onChange}
                  data={panelKinds}
                  aria-label="요약 패널 종류"
                  className={`${wideField} ${styles.segments}`}
                />
              )}
            />
            {draft.panel.kind === "none" ? null : (
              <>
                <TextInput
                  label="제목"
                  required
                  className={wideField}
                  maxLength={projectMaxLength.label}
                  {...register("panel.title")}
                />
                <SortableFieldList control={control} name="panel.rows" label="패널 항목" emptyRow={emptyLabeledValue}>
                  {(index) => (
                    <>
                      <TextInput
                        label="이름"
                        required
                        maxLength={projectMaxLength.label}
                        {...register(`panel.rows.${index}.label`)}
                      />
                      <TextInput
                        label={draft.panel.kind === "scope" ? "내용" : "숫자"}
                        required
                        maxLength={projectMaxLength.value}
                        {...register(`panel.rows.${index}.value`)}
                      />
                    </>
                  )}
                </SortableFieldList>
              </>
            )}
          </AdminFormSection>

          <AdminFormSection {...sections.links}>
            <SortableFieldList control={control} name="links" label="링크" emptyRow={{ label: "", href: "" }}>
              {(index) => (
                <>
                  <TextInput label="이름" required maxLength={projectMaxLength.label} {...register(`links.${index}.label`)} />
                  <TextInput
                    label="주소"
                    type="url"
                    required
                    placeholder="https://"
                    maxLength={projectMaxLength.href}
                    {...register(`links.${index}.href`)}
                  />
                </>
              )}
            </SortableFieldList>
          </AdminFormSection>

          <AdminFormSection {...sections.techGroups}>
            <SortableFieldList control={control} name="techGroups" label="기술 묶음" emptyRow={{ label: "", items: [] }}>
              {(index) => (
                <>
                  <TextInput
                    label="묶음 이름"
                    required
                    placeholder="백엔드"
                    className={wideField}
                    maxLength={projectMaxLength.label}
                    {...register(`techGroups.${index}.label`)}
                  />
                  <Controller
                    control={control}
                    name={`techGroups.${index}.items`}
                    rules={{ validate: (items) => items.length > 0 || "기술을 하나 이상 넣어 주세요" }}
                    render={({ field, fieldState }) => (
                      <TagsInput
                        {...field}
                        label="기술"
                        description="쓰고 엔터나 쉼표를 누르면 하나씩 들어갑니다."
                        size="md"
                        withAsterisk
                        className={wideField}
                        maxLength={projectMaxLength.label}
                        error={fieldState.error?.message}
                      />
                    )}
                  />
                </>
              )}
            </SortableFieldList>
          </AdminFormSection>
        </div>
      </div>
      {isStoryOpened ? (
        <div hidden={view !== "story"}>
          <p className={styles.storyGuide}>
            큰 제목(##)마다 구역 하나가 되어 왼쪽에 제목, 오른쪽에 내용이 놓입니다. 번호 목록은 단계로 보입니다. 비워 두면 구역 없이 나머지만 보입니다.
          </p>
          <Controller
            control={control}
            name="content"
            render={({ field }) => (
              <MarkdownWorkspace
                value={field.value}
                onChange={field.onChange}
                images={contentImages}
                layout="sections"
                initialPreview={initialStory}
              />
            )}
          />
        </div>
      ) : null}
    </AdminForm>
  );
}
