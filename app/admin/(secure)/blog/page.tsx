"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Loader2 } from "lucide-react";
import type { BlogPost } from "@/lib/db";

export default function AdminBlogIndex() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);

  useEffect(() => {
    fetch("/api/admin/blog")
      .then((r) => r.json())
      .then((d) => setPosts(d.posts))
      .catch(() => setPosts([]));
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Blog</h1>
          <p className="text-zinc-500 text-sm mt-1">
            Manage published and draft posts.
          </p>
        </div>
        <Link
          href="/admin/blog/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-brand-blue text-brand-cream hover:bg-brand-sage transition-colors text-sm font-medium"
        >
          <Plus size={16} /> New post
        </Link>
      </div>

      {!posts ? (
        <div className="flex items-center gap-2 text-zinc-500 text-sm">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading…
        </div>
      ) : posts.length === 0 ? (
        <div className="text-zinc-500 text-sm p-8 text-center bg-zinc-900/50 border border-zinc-800 rounded-lg">
          No posts yet. <Link href="/admin/blog/new" className="text-brand-sage hover:text-brand-blue">Write one?</Link>
        </div>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-zinc-900/80 border-b border-zinc-800">
              <tr className="text-zinc-400 text-xs uppercase tracking-wider">
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Slug</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {posts.map((p) => (
                <tr key={p.id} className="hover:bg-zinc-800/30">
                  <td className="px-4 py-3 font-medium text-white">{p.title}</td>
                  <td className="px-4 py-3 text-zinc-400 font-mono text-xs">{p.slug}</td>
                  <td className="px-4 py-3 text-zinc-400">{p.date}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        p.status === "published"
                          ? "bg-brand-blue/20 text-brand-sage"
                          : "bg-zinc-800 text-zinc-400"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/blog/${p.id}`}
                      className="inline-flex items-center gap-1.5 text-brand-sage hover:text-brand-blue text-xs"
                    >
                      <Pencil size={12} /> Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
