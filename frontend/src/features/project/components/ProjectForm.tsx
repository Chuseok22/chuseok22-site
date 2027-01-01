"use client";

import { SegmentedControl, TagsInput, Textarea, TextInput } from "@mantine/core";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { AccordionRowFields } from "@/shared/components/AccordionRowFields";
import { AdminForm, AdminFormSection, wideField } from "@/shared/components/AdminForm";
import { ImageField } from "@/shared/components/ImageField";
import { RichTextField } from "@/shared/components/RichTextField";
import { SortableFieldList } from "@/shared/components/SortableFieldList";
import { emptyAccordionRow } from "@/shared/lib/accordionRow";
import { runAction } from "@/shared/lib/runAction";
import { createProject, updateProject } from "../api/actions";
import {
  emptyLabeledValue,
  findDetailGroupProblems,
  findSlideProblems,
  projectAdminPath,
  type ProjectFormValues,
  projectMaxLength,
  toProjectDraft,
} from "../model/projectForm";
import { ProjectCase } from "./ProjectCase";
import styles from "./ProjectForm.module.scss";
import { ProjectFormNavigation } from "./ProjectFormNavigation";
import { SlideUpload } from "./SlideUpload";

const sections = {
  basics: { id: "project-basics", title: "기본 정보" },
  paragraphs: { id: "project-paragraphs", title: "본문" },
  slides: { id: "project-slides", title: "화면 캡처" },
  panel: { id: "project-panel", title: "요약 패널" },
  links: { id: "project-links", title: "링크" },
  techGroups: { id: "project-tech", title: "기술 스택" },
  detailGroups: { id: "project-details", title: "상세 내용" },
};

const panelKinds: { value: ProjectFormValues["panel"]["kind"]; label: string }[] = [
  { value: "none", label: "쓰지 않음" },
  { value: "scope", label: "글 목록" },
  { value: "figures", label: "숫자" },
];

export function ProjectForm({ id, initialValues }: { id?: string; initialValues: ProjectFormValues }) {
  const router = useRouter();
  const { control, register, handleSubmit, reset, getValues, formState } = useForm<ProjectFormValues>({
    defaultValues: initialValues,
  });
  const draft = useWatch({ control, compute: (values) => values });

  const save = handleSubmit(async (values) => {
    if (!(await runAction(() => (id ? updateProject(id, values) : createProject(values))))) return;
    if (id) {
      // 기준값만 바꾼다. 저장하는 동안 더 고친 입력은 미저장으로 남는다
      reset(values, { keepValues: true });
      return;
    }
    // 떠난 화면도 입력을 기억하므로 비우지 않으면 다음 추가 화면에 방금 쓴 글이 남는다
    reset();
    router.replace(projectAdminPath);
  });

  const describeSlide = (index: number) => {
    const slide = getValues(`slides.${index}`);
    return { title: slide.caption, problems: findSlideProblems(slide) };
  };
  const describeDetailGroup = (index: number) => {
    const group = getValues(`detailGroups.${index}`);
    return { title: group.title, problems: findDetailGroupProblems(group) };
  };

  return (
    <AdminForm
      isDirty={formState.isDirty}
      isSaving={formState.isSubmitting}
      onSubmit={save}
      onReset={() => reset()}
      preview={<ProjectCase project={{ id: "preview", ...toProjectDraft(draft) }} isStacked />}
    >
      <div>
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
            <Textarea
              label="제목"
              description="줄을 바꾸면 공개 화면에서도 바뀝니다."
              required
              autosize
              className={wideField}
              maxLength={projectMaxLength.title}
              {...register("title")}
            />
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

          <AdminFormSection {...sections.slides} description="이 순서대로 넘겨 봅니다. 이미지가 없으면 자리만 보입니다.">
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

          <AdminFormSection {...sections.panel} description="첫 캡처에 이미지가 없을 때 그 자리에 보입니다.">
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
                  className={`${wideField} ${styles.kind}`}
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

          <AdminFormSection {...sections.detailGroups} description="제목 아래에 접었다 펼치는 항목으로 보입니다.">
            <SortableFieldList
              control={control}
              name="detailGroups"
              label="상세 묶음"
              emptyRow={{ title: "", rows: [emptyAccordionRow] }}
              describeRow={describeDetailGroup}
            >
              {(groupIndex) => (
                <>
                  <TextInput
                    label="묶음 제목"
                    required
                    className={wideField}
                    maxLength={projectMaxLength.label}
                    {...register(`detailGroups.${groupIndex}.title`)}
                  />
                  <SortableFieldList
                    control={control}
                    name={`detailGroups.${groupIndex}.rows`}
                    label="펼침 항목"
                    emptyRow={emptyAccordionRow}
                  >
                    {(rowIndex) => (
                      <AccordionRowFields register={(field) => register(`detailGroups.${groupIndex}.rows.${rowIndex}.${field}`)} />
                    )}
                  </SortableFieldList>
                </>
              )}
            </SortableFieldList>
          </AdminFormSection>
        </div>
      </div>
    </AdminForm>
  );
}
