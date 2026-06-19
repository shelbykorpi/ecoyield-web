"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";

export default function SettingsPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((d) => {
        if (d.admin) {
          setUsername(d.admin.username);
          setEmail(d.admin.email);
        }
      });
  }, []);

  const save = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const body: Record<string, string> = { username, email };
      if (newPassword) body.password = newPassword;
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Save failed");
      }
      setMsg({ ok: true, text: "Saved." });
      setNewPassword("");
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : "Save failed" });
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    "w-full p-3 rounded-md bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-brand-sage/60 focus:ring-1 focus:ring-brand-sage/40 transition-all";

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
      <p className="text-zinc-500 text-sm mb-8">Update your admin profile and password.</p>

      {msg && (
        <div
          className={`p-3 mb-5 rounded-md text-sm border ${
            msg.ok
              ? "bg-brand-charcoal/30 border-brand-sage/50 text-brand-cream"
              : "bg-red-900/30 border-red-700/50 text-red-200"
          }`}
        >
          {msg.text}
        </div>
      )}

      <div className="space-y-5">
        <div>
          <label className="block text-xs text-zinc-400 mb-1.5 tracking-wide uppercase">
            Username
          </label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={inputCls}
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5 tracking-wide uppercase">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-400 mb-1.5 tracking-wide uppercase">
            New password (leave blank to keep current)
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Min 8 characters"
            className={inputCls}
          />
        </div>

        <button
          onClick={save}
          disabled={saving}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-brand-blue text-brand-cream hover:bg-brand-sage transition-colors text-sm font-medium disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save size={14} />}
          Save changes
        </button>
      </div>
    </div>
  );
}
