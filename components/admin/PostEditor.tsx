"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save, Trash2 } from "lucide-react";
import type { BlogPost } from "@/lib/db";

interface Props {
  initial: Partial<BlogPost>;
  postId?: number;
}

export default function PostEditor({ initial, postId }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(initial.title ?? "");
  const [slug, setSlug] = useState(initial.slug ?? "");
  const [date, setDate] = useState(initial.date ?? new Date().toISOString().slice(0, 10));
  const [subtitle, setSubtitle] = useState(initial.subtitle ?? "");
  const [coverImage, setCoverImage] = useState(initial.cover_image ?? "");
  const [contentMd, setContentMd] = useState(initial.content_md ?? "");
  const [status, setStatus] = useState<"draft" | "published">(
    (initial.status as "draft" | "published") ?? "draft"
  );
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const save = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const payload = {
        title,
        slug: slug || undefined,
        date,
        subtitle: subtitle || null,
        cover_image: coverImage || null,
        content_md: contentMd || null,
        status,
      };
      const res = await fetch(
        postId ? `/api/admin/blog/${postId}` : "/api/admin/blog",
        {
          method: postId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Save failed");
      }
      const data = await res.json();
      setMsg({ ok: true, text: postId ? "Saved." : "Created." });
      if (!postId && data.id) router.replace(`/admin/blog/${data.id}`);
      else router.refresh();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : "Save failed" });
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!postId || !confirm("Delete this post permanently?")) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/blog/${postId}`, { method: "DELETE" });
      router.replace("/admin/blog");
    } finally {
      setDeleting(false);
    }
  };

  const inputCls =
    "w-full p-3 rounded-md bg-zinc-900 border border-zinc-800 text-white placeholder:text-zinc-500 focus:outline-none focus:border-brand-sage/60 focus:ring-1 focus:ring-brand-sage/40 transition-all";

  return (
    <div className="space-y-5">
      {msg && (
        <div
          className={`p-3 rounded-md text-sm border ${
            msg.ok
              ? "bg-brand-charcoal/30 border-brand-sage/50 text-brand-cream"
              : "bg-red-900/30 border-red-700/50 text-red-200"
          }`}
        >
          {msg.text}
        </div>
      )}

      <div>
        <label className="block text-xs text-zinc-400 mb-1.5 tracking-wide uppercase">Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-zinc-400 mb-1.5 tracking-wide uppercase">Slug</label>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="auto-generated from title"
            className={`${inputCls} font-mono text-sm`}
          />
        </div>
        <div>
          <label className="block text-xs text-zinc-400 mb-1.5 tracking-wide uppercase">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-zinc-400 mb-1.5 tracking-wide uppercase">Subtitle</label>
        <input
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          className={inputCls}
        />
      </div>

      <div>
        <label className="block text-xs text-zinc-400 mb-1.5 tracking-wide uppercase">
          Cover image URL
        </label>
        <input
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
          placeholder="/cover-something.png or full URL"
          className={inputCls}
        />
      </div>

      <div>
        <label className="block text-xs text-zinc-400 mb-1.5 tracking-wide uppercase">
          Content (Markdown)
        </label>
        <textarea
          value={contentMd}
          onChange={(e) => setContentMd(e.target.value)}
          rows={20}
          className={`${inputCls} font-mono text-sm resize-vertical`}
        />
      </div>

      <div className="flex items-center justify-between gap-4 pt-2">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as "draft" | "published")}
          className={`${inputCls} max-w-xs`}
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>

        <div className="flex items-center gap-3">
          {postId && (
            <button
              onClick={remove}
              disabled={deleting}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm text-red-300 hover:bg-red-900/30 rounded-md transition-colors disabled:opacity-50"
            >
              {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 size={14} />}
              Delete
            </button>
          )}
          <button
            onClick={save}
            disabled={saving || !title}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-brand-blue text-brand-cream hover:bg-brand-sage transition-colors text-sm font-medium disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save size={14} />}
            {postId ? "Save changes" : "Create post"}
          </button>
        </div>
      </div>
    </div>
  );
}
