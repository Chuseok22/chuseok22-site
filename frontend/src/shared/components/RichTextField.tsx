"use client";

import { Input } from "@mantine/core";
import { RichTextEditor } from "@mantine/tiptap";
import { Bold } from "@tiptap/extension-bold";
import { Document } from "@tiptap/extension-document";
import { Paragraph } from "@tiptap/extension-paragraph";
import { Text } from "@tiptap/extension-text";
import { Underline } from "@tiptap/extension-underline";
import { UndoRedo } from "@tiptap/extensions";
import { Fragment, type Node, Slice } from "@tiptap/pm/model";
import { useEditor } from "@tiptap/react";
import { useEffect, useId } from "react";
import type { RichText } from "../lib/richText";
import { fromEditorDocument, toEditorDocument } from "../lib/richTextDocument";
import styles from "./RichTextField.module.scss";

interface RichTextFieldProps {
  label: string;
  value: RichText;
  onChange: (value: RichText) => void;
  className?: string;
}

// 여기에 없는 서식은 붙여 넣어도 사라진다. 조각 하나에 강조는 하나라 굵게와 밑줄은 겹치지 않는다
const extensions = [
  Document.extend({ content: "paragraph" }),
  Paragraph,
  Text,
  Bold.extend({ excludes: "_" }),
  Underline.extend({ excludes: "_" }),
  UndoRedo,
];

// 문단이 하나뿐이라 여러 문단을 붙여 넣으면 뒷부분이 버려진다. 빈칸으로 이어 한 문단으로 만든다
function joinParagraphs(slice: Slice): Slice {
  const nodes: Node[] = [];
  slice.content.descendants((node) => {
    if (node.isTextblock && nodes.length > 0) nodes.push(node.type.schema.text(" "));
    if (node.isText) nodes.push(node);
  });
  return new Slice(Fragment.from(nodes), 0, 0);
}

// 굵게와 밑줄만 쓰는 본문 입력
export function RichTextField({ label, value, onChange, className }: RichTextFieldProps) {
  const labelId = useId();
  const editor = useEditor({
    extensions,
    content: toEditorDocument(value),
    // 서버에서 그린 화면과 어긋나지 않게 브라우저에서만 편집기를 만든다
    immediatelyRender: false,
    editorProps: {
      attributes: { role: "textbox", "aria-labelledby": labelId, "aria-required": "true" },
      transformPastedHTML: (html) => html.replace(/<br\s*\/?>/gi, " "),
      transformPasted: joinParagraphs,
    },
    onUpdate: ({ editor: updated }) => onChange(fromEditorDocument(updated.getJSON())),
  });

  // 되돌리기처럼 밖에서 바뀐 값만 편집기에 넣는다. 입력할 때마다 넣으면 커서가 움직인다
  useEffect(() => {
    if (!editor || JSON.stringify(fromEditorDocument(editor.getJSON())) === JSON.stringify(value)) return;
    editor.commands.setContent(toEditorDocument(value), { emitUpdate: false });
  }, [editor, value]);

  return (
    <Input.Wrapper
      label={label}
      required
      size="md"
      labelElement="div"
      labelProps={{ id: labelId, onClick: () => editor?.commands.focus() }}
      className={className}
    >
      <RichTextEditor
        editor={editor}
        labels={{ boldControlLabel: "굵게", underlineControlLabel: "밑줄" }}
        classNames={{ control: styles.control, content: styles.content }}
      >
        <RichTextEditor.Toolbar>
          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Bold />
            <RichTextEditor.Underline />
          </RichTextEditor.ControlsGroup>
        </RichTextEditor.Toolbar>
        <RichTextEditor.Content />
      </RichTextEditor>
    </Input.Wrapper>
  );
}
