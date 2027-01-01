"use client";

import { Button, NativeSelect, Pagination, Text, TextInput } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, type ReactNode, useTransition } from "react";
import { FILTER_MAX_LENGTH, isFiltered, type PostFilter, toFilterQuery } from "../model/postFilter";
import { newPostLinkId, postAdminPath, postCategoryAdminPath, statusLabels } from "../model/postForm";
import type { PostCategory, PostStatus } from "../model/types";
import styles from "./PostAdminFilter.module.scss";

interface PostAdminFilterProps {
  filter: PostFilter;
  status?: PostStatus;
  categories: readonly PostCategory[];
  totalItems: number;
  totalPages: number;
  // 거른 목록
  children: ReactNode;
}

// 조건은 주소에 남아 새로 고치거나 글을 고치고 돌아와도 그대로다
export function PostAdminFilter({ filter, status, categories, totalItems, totalPages, children }: PostAdminFilterProps) {
  const router = useRouter();
  const [isLoading, startLoading] = useTransition();

  const open = (next: Partial<PostFilter> & { status?: string }) => {
    const query = new URLSearchParams(toFilterQuery({ ...filter, page: 1, ...next }));
    const nextStatus = "status" in next ? next.status : status;
    if (nextStatus) query.set("status", nextStatus);
    startLoading(() => router.push(query.size > 0 ? `${postAdminPath}?${query}` : postAdminPath));
  };

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    open({ keyword: String(new FormData(event.currentTarget).get("keyword")).trim() });
  };

  return (
    <div className={styles.list} aria-busy={isLoading}>
      <div className={styles.head}>
        <Text role="status">
          {isFiltered(filter) || status ? "조건에 맞는 글" : "모든 글"} {totalItems}개
        </Text>
        <Button component={Link} href={postCategoryAdminPath} variant="default">
          분류 관리
        </Button>
        <Button id={newPostLinkId} component={Link} href={`${postAdminPath}/new`} leftSection={<IconPlus />}>
          글쓰기
        </Button>
      </div>
      <form className={styles.filter} role="search" onSubmit={search}>
        <NativeSelect
          size="md"
          aria-label="상태"
          value={status ?? ""}
          onChange={(event) => open({ status: event.currentTarget.value })}
          data={[{ value: "", label: "모든 상태" }, ...Object.entries(statusLabels).map(([value, label]) => ({ value, label }))]}
        />
        <NativeSelect
          size="md"
          aria-label="분류"
          value={filter.category}
          onChange={(event) => open({ category: event.currentTarget.value })}
          data={[{ value: "", label: "모든 분류" }, ...categories.map(({ slug, name }) => ({ value: slug, label: name }))]}
        />
        <TextInput
          type="search"
          name="keyword"
          aria-label="제목, 요약, 태그에서 찾기"
          placeholder="제목, 요약, 태그"
          defaultValue={filter.keyword}
          maxLength={FILTER_MAX_LENGTH}
          className={styles.keyword}
        />
        <Button type="submit" variant="default">
          찾기
        </Button>
      </form>
      {children}
      {totalPages > 1 ? (
        <Pagination
          className={styles.pages}
          value={filter.page}
          total={totalPages}
          onChange={(page) => open({ page })}
          getItemProps={(page) => ({ "aria-label": `${page}쪽` })}
          getControlProps={(control) => ({ "aria-label": control === "next" ? "다음 쪽" : "이전 쪽" })}
        />
      ) : null}
    </div>
  );
}
