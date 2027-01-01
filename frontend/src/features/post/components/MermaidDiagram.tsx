"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import styles from "./MermaidDiagram.module.scss";

const VIEW_BOX_WIDTH = /viewBox="[-\d.]+ [-\d.]+ ([\d.]+)/;

// 도식의 원래 폭. 좁은 화면에서 얼마나까지 줄일지 CSS가 정할 때 쓴다
function toWidthStyle(svg: string): CSSProperties {
  const width = VIEW_BOX_WIDTH.exec(svg)?.[1] ?? "0";
  return { "--diagram-width": `${width}px` } as CSSProperties;
}

// children은 도식의 원문(pre)이다. 그리기 전과 그리지 못했을 때 그대로 보여 준다
export function MermaidDiagram({ children }: { children: ReactNode }) {
  const sourceRef = useRef<HTMLDivElement>(null);
  const diagramId = `diagram-${useId().replace(/\W/g, "")}`;
  const [svg, setSvg] = useState<string | null>(null);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const source = sourceRef.current?.textContent;
    if (!source) return;
    let isCancelled = false;

    const draw = async () => {
      try {
        // 도식이 있는 글에서만 내려받는다
        const { default: mermaid } = await import("mermaid");
        // strict는 도식 안의 HTML과 클릭 동작을 막는다
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          suppressErrorRendering: true,
          theme: "neutral",
          fontFamily: getComputedStyle(document.body).fontFamily,
        });
        const result = await mermaid.render(diagramId, source);
        // mermaid의 svg에는 이름이 없어 낭독기가 무엇인지 알려 주지 못한다
        if (!isCancelled) setSvg(result.svg.replace("<svg ", '<svg aria-label="도식" '));
      } catch {
        if (!isCancelled) setHasFailed(true);
      }
    };
    void draw();
    return () => {
      isCancelled = true;
    };
  }, [diagramId]);

  if (svg) {
    return (
      <figure
        className={styles.diagram}
        style={toWidthStyle(svg)}
        role="region"
        aria-label="도식"
        tabIndex={0}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    );
  }
  return (
    <figure className={styles.source}>
      {hasFailed ? <figcaption className={styles.failure}>도식을 그리지 못해 원문을 보여 줍니다.</figcaption> : null}
      <div ref={sourceRef}>{children}</div>
    </figure>
  );
}
