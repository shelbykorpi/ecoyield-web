"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Inbox, ArrowRight, Loader2 } from "lucide-react";

interface Counts {
  totalPosts: number;
  publishedPosts: number;
  totalSubmissions: number;
  unreadSubmissions: number;
}

export default function AdminOverviewPage() {
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    fetch("/api/admin/overview")
      .then((r) => r.json())
      .then(setCounts)
      .catch(() => setCounts(null));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1 text-white">Overview</h1>
      <p className="text-zinc-500 mb-8 text-sm">Site activity at a glance.</p>

      {!counts ? (
        <div className="flex items-center gap-2 text-zinc-500 text-sm">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading…
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/admin/blog"
            className="group p-5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-brand-sage/40 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 rounded-md bg-brand-blue/20">
                <FileText className="w-5 h-5 text-brand-sage" />
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-brand-sage transition-colors" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {counts.publishedPosts}
              <span className="text-zinc-600 text-lg font-normal"> / {counts.totalPosts}</span>
            </div>
            <div className="text-sm text-zinc-400">
              Published posts <span className="text-zinc-600">/ total</span>
            </div>
          </Link>

          <Link
            href="/admin/submissions"
            className="group p-5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-brand-sage/40 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 rounded-md bg-brand-blue/20">
                <Inbox className="w-5 h-5 text-brand-sage" />
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-brand-sage transition-colors" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {counts.unreadSubmissions}
              <span className="text-zinc-600 text-lg font-normal"> / {counts.totalSubmissions}</span>
            </div>
            <div className="text-sm text-zinc-400">
              Unread submissions <span className="text-zinc-600">/ total</span>
            </div>
          </Link>
        </div>
      )}

      <div className="mt-12 p-5 rounded-lg bg-zinc-900/50 border border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-300 mb-3 tracking-wide uppercase">
          Quick links
        </h2>
        <ul className="space-y-2 text-sm">
          <li>
            <Link href="/admin/blog/new" className="text-brand-sage hover:text-brand-blue">
              → Create a new blog post
            </Link>
          </li>
          <li>
            <Link href="/" className="text-brand-sage hover:text-brand-blue">
              → View public site
            </Link>
          </li>
          <li>
            <Link href="/admin/settings" className="text-brand-sage hover:text-brand-blue">
              → Update admin password
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
