"use client";

import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import { createClient } from "@/lib/supabase/client";

export default function TiptapEditor({
  name,
  initialHtml
}: {
  name: string;
  initialHtml: string;
}) {
  const [html, setHtml] = useState(initialHtml);
  const [preview, setPreview] = useState(false);
  const [uploading, setUploading] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: "Write your note from grace…" })
    ],
    content: initialHtml,
    immediatelyRender: false,
    onUpdate({ editor: e }) {
      setHtml(e.getHTML());
    }
  });

  const addLink = () => {
    if (!editor) return;
    const url = window.prompt("Enter URL");
    if (!url) return;
    editor.chain().focus().setLink({ href: url }).run();
  };

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    const supabase = createClient();
    if (!supabase) {
      alert("Supabase is not configured yet.");
      return;
    }
    setUploading(true);
    try {
      const ext = file.name.split(".").pop() || "jpg";
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from("blog-images").upload(path, file);
      if (error) throw error;
      const { data } = supabase.storage.from("blog-images").getPublicUrl(path);
      editor.chain().focus().setImage({ src: data.publicUrl }).run();
    } catch (err: any) {
      alert(err?.message || "Image upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const btnCls =
    "mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1.5 border border-parchment/20 hover:border-ochre text-parchment/80";

  return (
    <div className="border border-parchment/20 bg-ink-soft">
      <input type="hidden" name={name} value={html} />

      <div className="flex flex-wrap items-center gap-2 border-b border-parchment/15 p-3">
        <button type="button" onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} className={btnCls}>
          H2
        </button>
        <button type="button" onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()} className={btnCls}>
          H3
        </button>
        <button type="button" onClick={() => editor?.chain().focus().toggleBold().run()} className={btnCls}>
          Bold
        </button>
        <button type="button" onClick={() => editor?.chain().focus().toggleItalic().run()} className={btnCls}>
          Italic
        </button>
        <button type="button" onClick={() => editor?.chain().focus().toggleBlockquote().run()} className={btnCls}>
          Quote
        </button>
        <button type="button" onClick={() => editor?.chain().focus().toggleBulletList().run()} className={btnCls}>
          List
        </button>
        <button type="button" onClick={addLink} className={btnCls}>
          Link
        </button>
        <label className={`${btnCls} cursor-pointer`}>
          {uploading ? "Uploading…" : "Image"}
          <input type="file" accept="image/*" onChange={uploadImage} className="hidden" />
        </label>
        <button
          type="button"
          onClick={() => setPreview((v) => !v)}
          className={`${btnCls} ml-auto border-ochre/60 text-ochre`}
        >
          {preview ? "Edit" : "Preview"}
        </button>
      </div>

      {preview ? (
        <div
          className="p-6 min-h-[320px] space-y-4 text-parchment/85 [&_h2]:display [&_h2]:text-2xl [&_blockquote]:border-l-2 [&_blockquote]:border-ochre [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-ochre"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <EditorContent
          editor={editor}
          className="p-6 min-h-[320px] prose prose-invert max-w-none focus:outline-none [&_.ProseMirror]:min-h-[280px] [&_.ProseMirror]:outline-none"
        />
      )}
    </div>
  );
}
