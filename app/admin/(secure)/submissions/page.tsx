"use client";

import { useEffect, useState } from "react";
import { Loader2, Mail, MailOpen } from "lucide-react";
import type { ContactSubmission } from "@/lib/db";

export default function SubmissionsPage() {
  const [items, setItems] = useState<ContactSubmission[] | null>(null);

  const load = () =>
    fetch("/api/admin/submissions")
      .then((r) => r.json())
      .then((d) => setItems(d.submissions));

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id: number) => {
    await fetch("/api/admin/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-1">Submissions</h1>
      <p className="text-zinc-500 text-sm mb-8">
        Pilot inquiries and general contact form submissions.
      </p>

      {!items ? (
        <div className="flex items-center gap-2 text-zinc-500 text-sm">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading…
        </div>
      ) : items.length === 0 ? (
        <div className="text-zinc-500 text-sm p-8 text-center bg-zinc-900/50 border border-zinc-800 rounded-lg">
          No submissions yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((s) => {
            const unread = !s.read_at;
            return (
              <div
                key={s.id}
                className={`p-5 rounded-lg border transition-colors ${
                  unread
                    ? "bg-brand-charcoal/10 border-brand-sage/30"
                    : "bg-zinc-900 border-zinc-800"
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {unread ? (
                        <Mail className="w-4 h-4 text-brand-sage" />
                      ) : (
                        <MailOpen className="w-4 h-4 text-zinc-600" />
                      )}
                      <span className="font-medium text-white">{s.name}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          s.variant === "pilot"
                            ? "bg-brand-blue/20 text-brand-sage"
                            : "bg-zinc-800 text-zinc-400"
                        }`}
                      >
                        {s.variant}
                      </span>
                    </div>
                    <a
                      href={`mailto:${s.email}`}
                      className="text-sm text-brand-sage hover:text-brand-blue"
                    >
                      {s.email}
                    </a>
                    {(s.company || s.role || s.facility_count) && (
                      <div className="text-xs text-zinc-500 mt-1">
                        {[s.company, s.role, s.facility_count && `${s.facility_count} facilities`]
                          .filter(Boolean)
                          .join(" · ")}
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-zinc-500 flex-shrink-0">
                    {s.created_at && new Date(s.created_at).toLocaleString()}
                  </div>
                </div>
                {s.message && (
                  <p className="text-sm text-zinc-300 whitespace-pre-wrap mt-2 mb-3">
                    {s.message}
                  </p>
                )}
                {unread && (
                  <button
                    onClick={() => s.id && markRead(s.id)}
                    className="text-xs text-zinc-400 hover:text-zinc-100"
                  >
                    Mark read
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
