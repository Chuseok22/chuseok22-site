import { Badge, Paper, Text } from "@mantine/core";
import Link from "next/link";
import { requireAdmin } from "@/shared/lib/adminSession";
import { getAdminPostCategories, getAdminPosts } from "../api/getAdminPosts";
import { toPostDate } from "../model/postDate";
import { isFiltered, parsePostFilter, type SearchParams } from "../model/postFilter";
import { postAdminPath, statusLabels } from "../model/postForm";
import type { AdminPostSummary, PostStatus } from "../model/types";
import { PostAdminFilter } from "./PostAdminFilter";
import styles from "./PostAdminList.module.scss";
import { PostRowActions } from "./PostRowActions";

const PAGE_SIZE = 20;

function parseStatus(value: string | string[] | undefined): PostStatus | undefined {
  return typeof value === "string" && value in statusLabels ? (value as PostStatus) : undefined;
}

function PostItem({ post }: { post: AdminPostSummary }) {
  const { id, title, status, category, publishedAt } = post;
  return (
    <tr>
      <td className={styles.title}>
        <Link href={`${postAdminPath}/${id}`}>{title}</Link>
      </td>
      <td>
        <Badge className={styles.status} variant={status === "published" ? "filled" : "default"}>{statusLabels[status]}</Badge>
      </td>
      <td>{category.name}</td>
      <td className={styles.date}>{publishedAt ? toPostDate(publishedAt).replaceAll("-", ".") : "날짜 없음"}</td>
      <td className={styles.actions}>
        <PostRowActions post={post} />
      </td>
    </tr>
  );
}

export async function PostAdminList({ searchParams }: { searchParams: SearchParams }) {
  await requireAdmin();
  const filter = parsePostFilter(searchParams);
  const status = parseStatus(searchParams.status);
  const [page, categories] = await Promise.all([getAdminPosts({ ...filter, status }, PAGE_SIZE), getAdminPostCategories()]);
  const isNarrowed = isFiltered(filter) || status !== undefined;

  return (
    <PostAdminFilter
      // 주소가 바뀌면 입력 칸도 그 주소의 값으로 다시 시작한다
      key={filter.keyword}
      filter={filter}
      status={status}
      categories={categories}
      totalItems={page.totalItems}
      totalPages={page.totalPages}
    >
      <Paper withBorder className={styles.card}>
        {page.items.length === 0 ? (
          <Text c="dimmed" className={styles.empty}>
            {/* 마지막 쪽의 글을 모두 지우면 그 쪽이 비어 있다 */}
            {page.totalItems > 0 ? (
              <>
                이 쪽에는 글이 없습니다. <Link href={postAdminPath}>처음부터 보기</Link>
              </>
            ) : isNarrowed ? (
              "조건에 맞는 글이 없습니다."
            ) : (
              "아직 쓴 글이 없습니다. 첫 글을 써 주세요."
            )}
          </Text>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">제목</th>
                <th scope="col">상태</th>
                <th scope="col">분류</th>
                <th scope="col">공개일</th>
                <th scope="col">
                  <span className={styles.hiddenText}>할 일</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {page.items.map((post) => (
                <PostItem key={post.id} post={post} />
              ))}
            </tbody>
          </table>
        )}
      </Paper>
    </PostAdminFilter>
  );
}
