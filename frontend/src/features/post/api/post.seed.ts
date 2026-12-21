import type { PostCard } from "../model/types";

// 블로그 페이지는 이후 이슈다. slug가 정해진 글은 해당 경로로, 아직 정해지지 않은 글은 목록 경로로 잇는다
export const postSeed: readonly PostCard[] = [
  {
    id: "mail-protocols",
    title: "SMTP, POP3, IMAP 프로토콜 정리",
    date: "2026.11.28",
    href: "/blog/smtp-pop3-imap",
    thumbnail: { heading: "SMTP · POP3 · IMAP", detail: "$ telnet mail 25\n220 ready", tone: "navy" },
  },
  {
    id: "local-transcription",
    title: "녹음 파일만 넣으면 전사되는 로컬 파이프라인 만들기",
    date: "2026.09.14",
    href: "/blog",
    thumbnail: { heading: "녹음 → 전사", detail: "파일 투입 · 로컬 파이프라인", tone: "gray" },
  },
  {
    id: "bind-mount-permissions",
    title: "Docker bind mount의 UID/GID와 Synology ACL — 전용 그룹으로 해결한 권한 문제",
    date: "2026.09.05",
    href: "/blog/docker-bind-mount-uidgid-synology-acl",
    thumbnail: { heading: "UID / GID", detail: "bind mount\n+ Synology ACL", tone: "lilac" },
  },
  {
    id: "ai-server-isolation",
    title: "독립 배포를 유지하면서 AI 서버를 Docker 내부망으로 격리한 과정",
    date: "",
    href: "/blog",
    thumbnail: { heading: "AI 서버 격리", detail: "Docker 내부망", tone: "navy" },
  },
];
