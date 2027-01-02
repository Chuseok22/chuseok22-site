"use client";

import { SegmentedControl } from "@mantine/core";
import dynamic from "next/dynamic";
import { type ReactNode, type UIEvent, useRef, useState } from "react";
import type { SizedImage } from "../lib/storedImage";
import { MarkdownPreview } from "./MarkdownPreview";
import styles from "./MarkdownWorkspace.module.scss";
import type { MarkdownLayout } from "./renderMarkdown";

// 편집기는 커서, 글을 쓰는 화면에서만 내려받는다
const MarkdownEditor = dynamic(() => import("./MarkdownEditor").then((module) => module.MarkdownEditor), {
  ssr: false,
  loading: () => <p className={styles.loading}>편집기를 불러오고 있습니다.</p>,
});

interface MarkdownWorkspaceProps {
  value: string;
  onChange: (value: string) => void;
  // 저장된 본문이 가리키는 이미지. 저장하면 늘어날 수 있다
  images: readonly SizedImage[];
  layout: MarkdownLayout;
  initialPreview: ReactNode;
}

// 마크다운을 쓰는 쪽과 보는 쪽. 좁은 화면에서는 하나씩, 넓은 화면에서는 나란히 보인다
export function MarkdownWorkspace({ value, onChange, images, layout, initialPreview }: MarkdownWorkspaceProps) {
  // 좁은 화면에서 보이는 쪽
  const [pane, setPane] = useState("write");
  const [knownImages, setKnownImages] = useState(images);
  const previewRef = useRef<HTMLDivElement>(null);

  // 다른 글에서 가져온 media: 이미지는 저장해야 주소를 안다. 본문에서 지운 이미지도 되살릴 수 있게 남겨 둔다
  const newImages = images.filter((image) => !knownImages.some(({ storedFileId }) => storedFileId === image.storedFileId));
  if (newImages.length > 0) setKnownImages([...knownImages, ...newImages]);

  // 긴 글에서 고치는 곳과 보이는 곳이 멀어지지 않게 비율로 맞춘다
  const followScroll = ({ target }: UIEvent) => {
    const preview = previewRef.current;
    if (!preview || !(target instanceof HTMLElement)) return;
    const ratio = target.scrollTop / Math.max(target.scrollHeight - target.clientHeight, 1);
    preview.scrollTop = ratio * (preview.scrollHeight - preview.clientHeight);
  };

  return (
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
          <MarkdownEditor
            value={value}
            onChange={onChange}
            onUpload={(image) => setKnownImages((current) => [...current, image])}
          />
        </section>
        <MarkdownPreview
          ref={previewRef}
          className={styles.preview}
          content={value}
          images={knownImages}
          layout={layout}
          initialPreview={initialPreview}
        />
      </div>
    </div>
  );
}
