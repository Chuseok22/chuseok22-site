"use client";

import { Badge, Paper, Progress, RingProgress, Text, Title } from "@mantine/core";
import { IconArrowRight, IconArrowUpRight, IconCircleCheck } from "@tabler/icons-react";
import Link from "next/link";
import type { ContentStatus } from "@/shared/lib/contentStatus";
import type { ExternalLink } from "@/shared/lib/externalLink";
import type { AdminArea } from "./adminAreas";
import styles from "./AdminOverview.module.scss";

export type AdminAreaStatus = AdminArea & ContentStatus;

// Mantine이 rem으로 바꾸는 도형 크기다
const ringSize = 148;
const ringThickness = 10;

function toPercent(filled: number, total: number): number {
  return total === 0 ? 0 : Math.floor((filled / total) * 100);
}

export function AdminOverview({ areas, links }: { areas: readonly AdminAreaStatus[]; links: readonly Omit<ExternalLink, "kind">[] }) {
  const filled = areas.reduce((sum, area) => sum + area.filled, 0);
  const total = areas.reduce((sum, area) => sum + area.total, 0);
  const percent = toPercent(filled, total);
  const todos = areas.flatMap((area) => area.missing.map((message) => ({ ...area, message })));

  return (
    <div className={styles.overview}>
      <Paper component="section" className={styles.summary} aria-labelledby="overview-summary">
        <RingProgress
          size={ringSize}
          thickness={ringThickness}
          roundCaps
          rootColor="var(--color-section-fold-line)"
          sections={[{ value: percent, color: "var(--color-section-ink)" }]}
          label={<span className={styles.percent}>{percent}%</span>}
        />
        <div>
          <Title order={2} id="overview-summary">
            전체 완성도
          </Title>
          <p className={styles.summaryText}>
            {total}개 항목 중 {filled}개를 채웠습니다.
          </p>
        </div>
      </Paper>

      <Paper component="section" withBorder className={styles.card} aria-labelledby="overview-todos">
        <div className={styles.cardHead}>
          <Title order={2} id="overview-todos">
            채울 것
          </Title>
          <Badge variant="light">{todos.length}</Badge>
        </div>
        {todos.length === 0 ? (
          <div className={styles.done}>
            <IconCircleCheck />
            <Text>모두 채웠습니다</Text>
          </div>
        ) : (
          <ul className={styles.rows}>
            {todos.map(({ href, label, message }) => (
              <li key={`${href} ${message}`}>
                <Link className={styles.row} href={href}>
                  <span>{message}</span>
                  <small>{label}</small>
                  <IconArrowRight />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Paper>

      <section className={styles.areas} aria-label="영역별 상태">
        {areas.map((area) => (
          <Paper key={area.href} component={Link} href={area.href} withBorder className={styles.area}>
            <span className={styles.areaHead}>
              <span className={styles.areaIcon}>{area.icon}</span>
              <span className={styles.areaLabel}>{area.label}</span>
              <Badge variant={area.filled === area.total ? "filled" : "default"}>
                {area.filled === area.total ? "완료" : "채우는 중"}
              </Badge>
            </span>
            <span className={styles.areaProgress}>
              <span className={styles.areaCount}>
                {area.filled}
                <small> / {area.total}</small>
              </span>
              <Progress value={toPercent(area.filled, area.total)} aria-label={`${area.label} 완성도`} />
            </span>
          </Paper>
        ))}
      </section>

      <Paper component="section" withBorder className={`${styles.card} ${styles.links}`} aria-labelledby="overview-links">
        <div className={styles.cardHead}>
          <Title order={2} id="overview-links">
            바로 가기
          </Title>
        </div>
        <ul className={styles.rows}>
          {links.map(({ href, label }) => (
            <li key={href}>
              <a className={styles.row} href={href} target="_blank" rel="noopener noreferrer">
                <span>{label}</span>
                <IconArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
      </Paper>
    </div>
  );
}
