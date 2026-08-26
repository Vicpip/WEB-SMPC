"use client";

import { useState, type ReactNode } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TiptapImage from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import CharacterCount from "@tiptap/extension-character-count";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Highlighter,
  Heading1,
  Heading2,
  Heading3,
  Pilcrow,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Link2,
  ImageIcon,
  Minus,
  Quote,
  Code2,
  Undo2,
  Redo2,
} from "lucide-react";

interface RichTextEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
  maxLength?: number;
}

function ToolbarButton({
  onClick,
  active,
  disabled,
  label,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`flex h-8 w-8 items-center justify-center rounded transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? "bg-accent text-white" : "text-text hover:bg-border"
      }`}
    >
      {children}
    </button>
  );
}

function ToolbarDivider() {
  return <div className="mx-1 h-5 w-px shrink-0 bg-border" />;
}

export default function RichTextEditor({ content, onChange, placeholder, maxLength }: RichTextEditorProps) {
  const [showLinkPopover, setShowLinkPopover] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkWarning, setLinkWarning] = useState<string | null>(null);
  const [showImagePopover, setShowImagePopover] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        link: { openOnClick: false, autolink: true },
      }),
      TiptapImage,
      Placeholder.configure({
        placeholder: placeholder ?? "Escribe el contenido del artículo...",
      }),
      CharacterCount.configure(maxLength ? { limit: maxLength } : {}),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Highlight,
    ],
    content,
    editorProps: {
      attributes: {
        class: "editor-prose focus:outline-none",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  if (!editor) {
    return <div className="min-h-[400px] rounded-md border border-border bg-surface" />;
  }

  function openLinkPopover() {
    if (editor!.state.selection.empty) {
      setLinkWarning("Selecciona texto primero");
      setTimeout(() => setLinkWarning(null), 2500);
      return;
    }
    setLinkUrl((editor!.getAttributes("link").href as string | undefined) ?? "");
    setShowImagePopover(false);
    setShowLinkPopover((v) => !v);
  }

  function applyLink() {
    const url = linkUrl.trim();
    if (!url) return;
    editor!.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    editor!.commands.setTextSelection(editor!.state.selection.to);
    setShowLinkPopover(false);
    setLinkUrl("");
  }

  function removeLink() {
    editor!.chain().focus().extendMarkRange("link").unsetLink().run();
    editor!.commands.setTextSelection(editor!.state.selection.to);
    setShowLinkPopover(false);
    setLinkUrl("");
  }

  function openImagePopover() {
    setShowLinkPopover(false);
    setShowImagePopover((v) => !v);
  }

  function applyImage() {
    const url = imageUrl.trim();
    if (!url) return;
    editor!.chain().focus().setImage({ src: url, alt: imageAlt.trim() || undefined }).run();
    setShowImagePopover(false);
    setImageUrl("");
    setImageAlt("");
  }

  const characters = editor.storage.characterCount.characters() as number;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-center gap-0.5 rounded-t-md border border-b-0 border-border bg-bg px-2 py-1.5">
        <ToolbarButton label="Negrita" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold size={16} />
        </ToolbarButton>
        <ToolbarButton label="Cursiva" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Subrayado"
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon size={16} />
        </ToolbarButton>
        <ToolbarButton label="Tachado" active={editor.isActive("strike")} onClick={() => editor.chain().focus().toggleStrike().run()}>
          <Strikethrough size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Resaltar"
          active={editor.isActive("highlight")}
          onClick={() => editor.chain().focus().toggleHighlight().run()}
        >
          <Highlighter size={16} />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          label="Encabezado 1"
          active={editor.isActive("heading", { level: 1 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        >
          <Heading1 size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Encabezado 2"
          active={editor.isActive("heading", { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Encabezado 3"
          active={editor.isActive("heading", { level: 3 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Párrafo"
          active={editor.isActive("paragraph")}
          onClick={() => editor.chain().focus().setParagraph().run()}
        >
          <Pilcrow size={16} />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          label="Alinear izquierda"
          active={editor.isActive({ textAlign: "left" })}
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          <AlignLeft size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Centrar"
          active={editor.isActive({ textAlign: "center" })}
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <AlignCenter size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Alinear derecha"
          active={editor.isActive({ textAlign: "right" })}
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          <AlignRight size={16} />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          label="Lista con viñetas"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Lista numerada"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered size={16} />
        </ToolbarButton>

        <ToolbarDivider />

        <div className="relative">
          <ToolbarButton label="Enlace" active={editor.isActive("link")} onClick={openLinkPopover}>
            <Link2 size={16} />
          </ToolbarButton>
          {linkWarning && (
            <div className="absolute left-0 top-full z-10 mt-1 whitespace-nowrap rounded-md border border-border bg-surface px-2 py-1 text-xs text-error shadow-md">
              {linkWarning}
            </div>
          )}
          {showLinkPopover && (
            <div className="absolute left-0 top-full z-10 mt-1 w-64 rounded-md border border-border bg-surface p-3 shadow-md">
              <label className="mb-1 block text-xs font-medium text-text">URL</label>
              <input
                type="text"
                autoFocus
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://..."
                className="mb-2 w-full rounded-md border border-border bg-bg px-2 py-1.5 text-sm text-text"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={applyLink}
                  className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white"
                >
                  Agregar
                </button>
                {editor.isActive("link") && (
                  <button
                    type="button"
                    onClick={removeLink}
                    className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-text"
                  >
                    Quitar
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <ToolbarButton label="Imagen" onClick={openImagePopover}>
            <ImageIcon size={16} />
          </ToolbarButton>
          {showImagePopover && (
            <div className="absolute left-0 top-full z-10 mt-1 w-64 rounded-md border border-border bg-surface p-3 shadow-md">
              <label className="mb-1 block text-xs font-medium text-text">URL de la imagen</label>
              <input
                type="text"
                autoFocus
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="mb-2 w-full rounded-md border border-border bg-bg px-2 py-1.5 text-sm text-text"
              />
              <label className="mb-1 block text-xs font-medium text-text">Texto alternativo</label>
              <input
                type="text"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                className="mb-2 w-full rounded-md border border-border bg-bg px-2 py-1.5 text-sm text-text"
              />
              <button
                type="button"
                onClick={applyImage}
                className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white"
              >
                Insertar
              </button>
            </div>
          )}
        </div>

        <ToolbarButton label="Divisor" onClick={() => editor.chain().focus().setHorizontalRule().run()}>
          <Minus size={16} />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          label="Cita"
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote size={16} />
        </ToolbarButton>
        <ToolbarButton
          label="Código"
          active={editor.isActive("codeBlock")}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        >
          <Code2 size={16} />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton label="Deshacer" disabled={!editor.can().undo()} onClick={() => editor.chain().focus().undo().run()}>
          <Undo2 size={16} />
        </ToolbarButton>
        <ToolbarButton label="Rehacer" disabled={!editor.can().redo()} onClick={() => editor.chain().focus().redo().run()}>
          <Redo2 size={16} />
        </ToolbarButton>
      </div>

      <div
        className="min-h-[400px] max-h-[600px] cursor-text overflow-y-auto rounded-b-md border border-border bg-surface p-4"
        onClick={() => editor.chain().focus().run()}
      >
        <EditorContent editor={editor} />
      </div>

      <p className="text-right text-xs text-text-secondary">
        {characters} caracteres{maxLength ? ` / ${maxLength}` : ""}
      </p>
    </div>
  );
}
