"use client";

import Image from "next/image";
import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { nextSlideIndex } from "../model/galleryIndex";
import type { ProjectSlide } from "../model/types";
import styles from "./ProjectGallery.module.scss";

// 케이스가 두 열이 되는 폭부터 그림 칸은 화면의 절반 남짓이다
const imageSizes = "(min-width: 48rem) 55vw, 100vw";

const autoplayIntervalMilliseconds = 4000;

function formatCounter(index: number, count: number): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(index + 1)} / ${pad(count)}`;
}

interface ProjectGalleryProps {
  slides: readonly ProjectSlide[];
  label: string;
  // 첫 화면 캡처가 준비되기 전에 자리표시자 안에 보여 줄 내용이다
  placeholderPanel?: ReactNode;
}

export function ProjectGallery({ slides, label, placeholderPanel }: ProjectGalleryProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const hintId = useId();
  const count = slides.length;

  // 재생 중에 움직임 줄이기 설정이 켜지면 재생 버튼이 숨겨지므로 자동 재생도 멈춘다
  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stopWhenReduced = () => {
      if (reducedMotionQuery.matches) {
        setPlaying(false);
      }
    };
    reducedMotionQuery.addEventListener("change", stopWhenReduced);
    return () => reducedMotionQuery.removeEventListener("change", stopWhenReduced);
  }, []);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((current) => nextSlideIndex(current, count, 1));
    }, autoplayIntervalMilliseconds);
    return () => window.clearInterval(timer);
  }, [playing, count]);

  // 캡처가 없어도 요약은 보여 준다
  if (count === 0) {
    return placeholderPanel ? (
      <div className={styles.gallery}>
        <div className={styles.stage} data-part="stage">
          <div className={styles.placeholder}>{placeholderPanel}</div>
        </div>
      </div>
    ) : null;
  }

  const move = (direction: 1 | -1) => setIndex((current) => nextSlideIndex(current, count, direction));

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };

  const slide = slides[index];
  const counter = formatCounter(index, count);

  return (
    <figure
      className={styles.gallery}
      role="group"
      aria-roledescription="갤러리"
      aria-label={`${label} 화면 갤러리`}
      onKeyDown={handleKeyDown}
    >
      <div
        className={styles.stage}
        data-part="stage"
        tabIndex={0}
        role="group"
        aria-roledescription="슬라이드"
        aria-label={`${counter}: ${slide.alt}`}
        aria-describedby={hintId}
      >
        <span id={hintId} className={styles.visuallyHidden}>
          좌우 화살표 키로 이동합니다.
        </span>
        {slide.imageUrl ? (
          <Image className={styles.image} src={slide.imageUrl} alt={slide.alt} fill sizes={imageSizes} />
        ) : (
          <div className={styles.placeholder}>
            {index === 0 && placeholderPanel ? placeholderPanel : <span aria-hidden="true">{slide.caption}</span>}
          </div>
        )}
      </div>
      <figcaption className={styles.caption} data-part="caption">
        {/* 슬라이드가 바뀌면 번호와 설명을 함께 알린다. 재생 중에는 알리지 않는다 */}
        <span className={styles.visuallyHidden} aria-live={playing ? "off" : "polite"}>
          {counter}, {slide.caption}
        </span>
        <span className={styles.counter} aria-hidden="true">
          {counter}
        </span>
        <strong className={styles.title} aria-hidden="true">
          {slide.caption}
        </strong>
        <div className={styles.tools}>
          <button type="button" className={styles.control} aria-label="이전 화면" onClick={() => move(-1)}>
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            className={`${styles.control} ${styles.play}`}
            aria-label={playing ? "자동 재생 정지" : "자동 재생 시작"}
            aria-pressed={playing}
            onClick={() => setPlaying((current) => !current)}
          >
            <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
          </button>
          <button type="button" className={styles.control} aria-label="다음 화면" onClick={() => move(1)}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
