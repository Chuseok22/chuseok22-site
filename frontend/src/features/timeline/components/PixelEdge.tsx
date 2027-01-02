"use client";

import { useEffect, useRef } from "react";
import { pixelEdgeHeights, pixelFillShare, pseudoRandom } from "../model/pixelEdge";
import styles from "./PixelEdge.module.scss";

const CELL_SIZE = 6;
const MAX_DEVICE_PIXEL_RATIO = 2;
const EDGE_SEED = 7;
// 캔버스 높이에서 해안선이 오르내리는 구간과 그 아래로 번지는 구간의 비율. 더하면 1을 넘지 않는다
const COAST_MIN_SHARE = 0.05;
const COAST_RANGE_SHARE = 0.55;
const FADE_SHARE = 0.38;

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

  context.fillStyle = readColor("--color-section-bg");
  const columns = Math.ceil(width / CELL_SIZE);
  const rows = Math.ceil(height / CELL_SIZE);

  pixelEdgeHeights(columns, EDGE_SEED).forEach((edgeHeight, column) => {
    const coastRow = Math.floor(rows * (COAST_MIN_SHARE + COAST_RANGE_SHARE * edgeHeight));
    for (let row = 0; row < rows; row += 1) {
      const depth = (row - coastRow) / (rows * FADE_SHARE);
      const side = Math.round(CELL_SIZE * pixelFillShare(depth, pseudoRandom(column * 53 + row * 97)));
      if (side === 0) continue;
      const inset = (CELL_SIZE - side) / 2;
      context.fillRect(column * CELL_SIZE + inset, row * CELL_SIZE + inset, side, side);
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
