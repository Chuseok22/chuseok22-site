"use client";

import { IconArrowsMaximize, IconChevronLeft, IconChevronRight, IconX } from "@tabler/icons-react";
import Image from "next/image";
import { type CSSProperties, type KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { PageControls } from "@/shared/components/PageControls";
import { usePagedStrip } from "@/shared/hooks/usePagedStrip";
import { nextSlideIndex, toVisibleRange } from "../model/galleryIndex";
import type { ProjectImage } from "../model/projectView";
import styles from "./ProjectGallery.module.scss";

// 화면 캡처 한 장이 차지하는 폭은 갤러리의 전체 폭을 넘지 않는다
const imageSizes = "(min-width: 64rem) 40rem, 90vw";

// 화면 캡처를 옆으로 넘겨 보고, 누르면 크게 본다
export function ProjectGallery({ images, label }: { images: readonly ProjectImage[]; label: string }) {
  const stripRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const strip = usePagedStrip(stripRef);
  const [range, setRange] = useState("1");
  const [zoomedIndex, setZoomedIndex] = useState(0);
  const zoomed = images[zoomedIndex];

  // 한 번에 보이는 장수가 칸의 폭에 따라 달라 실제 위치로 센다
  const updateRange = useCallback(() => {
    const element = stripRef.current;
    if (!element) return;
    const { left, right } = element.getBoundingClientRect();
    const items = Array.from(element.children, (child) => child.getBoundingClientRect());
    setRange(toVisibleRange(items, left, right));
  }, []);

  useEffect(() => {
    if (!stripRef.current) return;
    const observer = new ResizeObserver(updateRange);
    observer.observe(stripRef.current);
    return () => observer.disconnect();
    // 관리자 미리보기에서 그림을 더하거나 빼면 칸의 크기가 그대로여도 다시 센다
  }, [updateRange, images.length]);

  const updateStrip = () => {
    strip.updateEdges();
    updateRange();
  };

  const openZoom = (index: number) => {
    setZoomedIndex(index);
    dialogRef.current?.showModal();
  };
  const moveZoom = (direction: 1 | -1) => setZoomedIndex((current) => nextSlideIndex(current, images.length, direction));
  const moveZoomByKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") moveZoom(-1);
    if (event.key === "ArrowRight") moveZoom(1);
  };

  return (
    <section className={styles.gallery} aria-label={`${label} 화면 캡처`}>
      <ul className={styles.strip} ref={stripRef} onScroll={updateStrip}>
        {images.map((image, index) => (
          <li className={image.height > image.width ? `${styles.item} ${styles.tall}` : styles.item} key={index}>
            <figure className={styles.figure}>
              <button
                type="button"
                className={styles.open}
                style={{ "--image-ratio": image.width / image.height } as CSSProperties}
                aria-label={`${image.caption} 크게 보기`}
                onClick={() => openZoom(index)}
              >
                <Image className={styles.image} src={image.url} alt={image.alt} width={image.width} height={image.height} sizes={imageSizes} />
                <span className={styles.openMark}>
                  <IconArrowsMaximize aria-hidden="true" />
                </span>
              </button>
              <figcaption className={styles.caption}>{image.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className={styles.bar}>
        <span>
          {range} / {images.length}
        </span>
        <PageControls strip={strip} previousLabel="이전 화면 보기" nextLabel="다음 화면 보기" />
      </div>
      <dialog
        ref={dialogRef}
        className={styles.zoom}
        aria-label={`${label} 화면 크게 보기`}
        onKeyDown={moveZoomByKey}
        // 창 바깥(배경)을 누르면 닫는다
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <div className={styles.zoomStage}>
          <Image key={zoomed.url} src={zoomed.url} alt={zoomed.alt} fill sizes="95vw" className={styles.zoomImage} />
        </div>
        <div className={styles.bar}>
          <span aria-live="polite">
            {zoomedIndex + 1} / {images.length} · {zoomed.caption}
          </span>
          <div className={styles.zoomControls}>
            {images.length > 1 ? (
              <>
                <button type="button" className={styles.control} aria-label="이전 화면" onClick={() => moveZoom(-1)}>
                  <IconChevronLeft aria-hidden="true" />
                </button>
                <button type="button" className={styles.control} aria-label="다음 화면" onClick={() => moveZoom(1)}>
                  <IconChevronRight aria-hidden="true" />
                </button>
              </>
            ) : null}
            <button type="button" className={styles.control} aria-label="닫기" onClick={() => dialogRef.current?.close()}>
              <IconX aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
