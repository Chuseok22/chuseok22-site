"use client";

import { ActionIcon, Text } from "@mantine/core";
import {
  IconBold,
  IconCode,
  IconHeading,
  IconItalic,
  IconLink,
  IconPhotoUp,
  IconTable,
} from "@tabler/icons-react";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { type EditorState, Prec, type TransactionSpec } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import CodeMirror, { type ViewUpdate } from "@uiw/react-codemirror";
import { type ChangeEvent, type ClipboardEvent, type DragEvent, type ReactNode, useRef, useState } from "react";
import { acceptedImageTypes, maxImageBytes, toRejectionMessage, uploadImageFile } from "@/shared/lib/imageFile";
import type { SizedImage } from "@/shared/lib/storedImage";
import { useUploadGuard } from "@/shared/lib/uploadGuard";
import {
  countImagesWithoutAlt,
  cycleHeading,
  formatCode,
  imageAltOffset,
  insertBlock,
  insertLink,
  skipImage,
  tableTemplate,
  toggleWrap,
  toImageMarkdown,
} from "../model/markdownEditing";
import styles from "./MarkdownEditor.module.scss";

type Edit = (state: EditorState) => TransactionSpec;

const bold: Edit = (state) => toggleWrap(state, "**");
const italic: Edit = (state) => toggleWrap(state, "*");
const insertTable: Edit = (state) => insertBlock(state, state.selection.main.head, tableTemplate);

function applyEdit(view: EditorView, edit: Edit): void {
  view.dispatch(view.state.update(edit(view.state), { scrollIntoView: true, userEvent: "input" }));
}

function runEdit(view: EditorView, edit: Edit): boolean {
  applyEdit(view, edit);
  view.focus();
  return true;
}

// 단축키 글자는 Windows와 Linux의 Ctrl, macOS의 ⌘를 함께 적는다
const tools: { label: string; shortcut?: string; icon: ReactNode; edit: Edit }[] = [
  { label: "제목 (누를 때마다 큰 제목, 작은 제목, 보통 글)", icon: <IconHeading />, edit: cycleHeading },
  { label: "굵게", shortcut: "b", icon: <IconBold />, edit: bold },
  { label: "기울임", shortcut: "i", icon: <IconItalic />, edit: italic },
  { label: "링크", shortcut: "k", icon: <IconLink />, edit: insertLink },
  { label: "코드", shortcut: "e", icon: <IconCode />, edit: formatCode },
  { label: "표", icon: <IconTable />, edit: insertTable },
];

const highlight = HighlightStyle.define([
  { tag: tags.heading, fontWeight: "var(--font-weight-bold)" },
  { tag: tags.strong, fontWeight: "var(--font-weight-bold)" },
  { tag: tags.emphasis, fontStyle: "italic" },
  { tag: tags.strikethrough, textDecoration: "line-through" },
  { tag: tags.monospace, color: "var(--color-code-constant)" },
  { tag: [tags.link, tags.url], color: "var(--color-code-keyword)" },
  { tag: tags.processingInstruction, color: "var(--color-text-muted)" },
]);

const extensions = [
  markdown({ base: markdownLanguage }),
  syntaxHighlighting(highlight),
  EditorView.lineWrapping,
  EditorView.contentAttributes.of({ "aria-label": "본문 (마크다운)" }),
  // 기본 단축키 가운데 겹치는 것보다 먼저 받는다
  Prec.highest(
    keymap.of(
      tools.flatMap(({ shortcut, edit }) =>
        shortcut ? [{ key: `Mod-${shortcut}`, run: (view: EditorView) => runEdit(view, edit), preventDefault: true }] : [],
      ),
    ),
  ),
];

const setup = {
  lineNumbers: false,
  foldGutter: false,
  highlightActiveLine: false,
  highlightActiveLineGutter: false,
  syntaxHighlighting: false,
  // 글을 쓸 때 따옴표와 괄호가 저절로 닫히면 걸리적거린다
  closeBrackets: false,
  autocompletion: false,
};

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  // 본문에 들어간 이미지를 미리보기가 그릴 수 있게 알린다
  onUpload: (image: SizedImage) => void;
}

export function MarkdownEditor({ value, onChange, onUpload }: MarkdownEditorProps) {
  const viewRef = useRef<EditorView>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  // 올린 이미지가 들어갈 자리. 올리는 동안 글을 더 써도 따라 움직인다
  const insertPosition = useRef(0);
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const [failures, setFailures] = useState<string[]>([]);
  const isUploading = progress !== null;
  useUploadGuard(isUploading);
  const withoutAltCount = countImagesWithoutAlt(value);

  const edit = (run: Edit) => {
    if (viewRef.current) runEdit(viewRef.current, run);
  };

  const followChanges = ({ changes, docChanged }: ViewUpdate) => {
    if (docChanged) insertPosition.current = changes.mapPos(insertPosition.current, 1);
  };

  const upload = async (files: File[], position: number) => {
    const view = viewRef.current;
    if (!view) return;
    if (isUploading) {
      setFailures((current) => [...current, "앞의 이미지를 올리는 중이라 넣지 못했습니다. 끝난 뒤 다시 넣어 주세요"]);
      return;
    }
    // 이미지 표시 안에 두면 뒤에 넣은 글을 따라가지 못해 여러 장의 순서가 뒤집힌다
    insertPosition.current = skipImage(view.state, position);
    setFailures([]);
    for (const [index, file] of files.entries()) {
      setProgress({ current: index + 1, total: files.length });
      const rejection = !acceptedImageTypes.includes(file.type) ? "file-invalid-type" : file.size > maxImageBytes ? "file-too-large" : null;
      const result = rejection ? { message: toRejectionMessage(rejection) } : await uploadImageFile(file);
      if ("image" in result) {
        onUpload(result.image);
        const block = toImageMarkdown(result.image.storedFileId);
        applyEdit(view, (state) => insertBlock(state, insertPosition.current, block, imageAltOffset));
        // 올리는 동안 제목이나 요약을 쓰고 있었다면 커서를 빼앗지 않는다
        const { activeElement } = document;
        if (activeElement === document.body || editorRef.current?.contains(activeElement)) view.focus();
      } else setFailures((current) => [...current, `${file.name}: ${result.message}`]);
    }
    setProgress(null);
  };

  const pickFiles = ({ currentTarget }: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(currentTarget.files ?? []);
    // 같은 파일을 다시 골라도 알 수 있게 비운다
    currentTarget.value = "";
    if (viewRef.current) void upload(files, viewRef.current.state.selection.main.head);
  };

  const pasteFiles = (event: ClipboardEvent) => {
    const { files, types } = event.clipboardData;
    // 표 계산 프로그램 등은 글과 함께 그림도 넣는다. 글이 있으면 글을 붙인다
    if (files.length === 0 || types.includes("text/plain") || !viewRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    void upload(Array.from(files), viewRef.current.state.selection.main.head);
  };

  const dropFiles = (event: DragEvent) => {
    const files = Array.from(event.dataTransfer.files);
    const view = viewRef.current;
    if (files.length === 0 || !view) return;
    event.preventDefault();
    event.stopPropagation();
    void upload(files, view.posAtCoords({ x: event.clientX, y: event.clientY }) ?? view.state.selection.main.head);
  };

  const allowFileDrop = (event: DragEvent) => {
    if (event.dataTransfer.types.includes("Files")) event.preventDefault();
  };

  return (
    <div ref={editorRef} className={styles.editor} onPasteCapture={pasteFiles} onDropCapture={dropFiles} onDragOver={allowFileDrop}>
      <div className={styles.toolbar} role="toolbar" aria-label="본문 도구">
        {tools.map(({ label, shortcut, icon, edit: run }) => (
          <ActionIcon
            key={label}
            size="lg"
            aria-label={label}
            title={shortcut ? `${label} (Ctrl 또는 ⌘ + ${shortcut.toUpperCase()})` : label}
            onClick={() => edit(run)}
          >
            {icon}
          </ActionIcon>
        ))}
        <ActionIcon
          size="lg"
          aria-label="이미지"
          title="이미지 (끌어 놓거나 붙여 넣어도 됩니다)"
          loading={isUploading}
          onClick={() => fileInputRef.current?.click()}
        >
          <IconPhotoUp />
        </ActionIcon>
        <input ref={fileInputRef} type="file" accept={acceptedImageTypes.join(",")} multiple hidden onChange={pickFiles} />
      </div>
      <CodeMirror
        className={styles.code}
        height="100%"
        theme="none"
        value={value}
        basicSetup={setup}
        extensions={extensions}
        // 탭은 다음 칸으로 간다. 들여쓰기는 Ctrl 또는 ⌘ + ]
        indentWithTab={false}
        onCreateEditor={(view) => {
          viewRef.current = view;
        }}
        onChange={onChange}
        onUpdate={followChanges}
      />
      <div className={styles.status}>
        <Text size="xs" c="dimmed" role="status">
          {progress ? `이미지 ${progress.total}장 중 ${progress.current}번째를 올리는 중입니다. ` : ""}
          {withoutAltCount > 0
            ? `대체 글이 없는 이미지가 ${withoutAltCount}개 있습니다. ![ ] 안에 이미지를 설명하는 글을 써 주세요.`
            : ""}
        </Text>
        {failures.length > 0 ? (
          <ul role="alert" className={styles.failures}>
            {failures.map((failure, index) => (
              <li key={index}>{failure}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
