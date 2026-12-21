"use client";

import { useEffect, useRef } from "react";
import { pixelEdgeHeights } from "../model/pixelEdge";
import styles from "./PixelEdge.module.scss";

const CELL_SIZE = 8;
const MAX_DEVICE_PIXEL_RATIO = 2;
const EDGE_SEED = 7;
// 푸터 글자를 가리지 않도록 해안선은 캔버스 위쪽 일부에만 둔다
const COAST_MIN_SHARE = 0.1;
const COAST_RANGE_SHARE = 0.2;
const DITHER_ROWS = 2;
const SPECKLE_THRESHOLD = 0.7;
const EROSION_THRESHOLD = 0.4;

function readColor(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function drawShore(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ratio = Math.min(window.devicePixelRatio || 1, MAX_DEVICE_PIXEL_RATIO);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);

  const sectionColor = readColor("--color-section-bg");
  const footerColor = readColor("--color-footer-bg");
  const columns = Math.ceil(width / CELL_SIZE);
  const rows = Math.ceil(height / CELL_SIZE);
  const heights = pixelEdgeHeights(columns, EDGE_SEED);

  heights.forEach((edgeHeight, column) => {
    const coastRow = Math.floor(rows * (COAST_MIN_SHARE + COAST_RANGE_SHARE * edgeHeight));
    for (let row = 0; row < coastRow + DITHER_ROWS; row += 1) {
      // 이웃 열의 높이를 재사용해 같은 칸이면 항상 같은 무늬가 나오게 한다
      const noise = heights[(column * 7 + row * 3) % columns];
      const distanceFromCoast = row - coastRow;
      if (distanceFromCoast >= 0) {
        if (noise > SPECKLE_THRESHOLD) continue;
        context.fillStyle = sectionColor;
      } else if (distanceFromCoast >= -DITHER_ROWS && noise < EROSION_THRESHOLD) {
        context.fillStyle = footerColor;
      } else {
        context.fillStyle = sectionColor;
      }
      context.fillRect(column * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE);
    }
  });
}

export function PixelEdge() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // 관찰을 시작하면 첫 콜백이 바로 불려 처음 그리기를 맡는다
    const observer = new ResizeObserver(() => drawShore(canvas));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return <canvas className={styles.canvas} ref={canvasRef} aria-hidden="true" />;
}
