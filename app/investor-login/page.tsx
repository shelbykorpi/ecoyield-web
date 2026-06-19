"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, Lock } from "lucide-react";

function InvestorLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/investor-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Incorrect password");
      }
      const next = searchParams.get("next") || "/";
      router.replace(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Incorrect password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-blue/20 text-brand-sage mb-4">
            <Lock size={20} />
          </div>
          <h1 className="text-2xl font-bold text-brand-sage">
            EcoYield<span className="text-white/80">.ai</span>
          </h1>
          <p className="text-sm text-zinc-400 mt-1">Investor Preview</p>
        </div>

        <form
          onSubmit={onSubmit}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4"
        >
          {error && (
            <div className="p-3 rounded-md bg-red-900/30 border border-red-700/50 text-red-200 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs text-zinc-400 mb-1.5 tracking-wide uppercase">
              Access Password
            </label>
            <input
              type="password"
              required
              autoFocus
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter access password"
              className="w-full p-3 rounded-md bg-zinc-950 border border-zinc-800 text-white placeholder:text-zinc-600 focus:outline-none focus:border-brand-sage/60 focus:ring-1 focus:ring-brand-sage/40 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-4 rounded-md bg-brand-blue text-brand-cream hover:bg-brand-sage transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed font-medium"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Continue"}
          </button>
        </form>

        <p className="text-xs text-zinc-600 text-center mt-4">
          This site is private. Contact us if you need access.
        </p>
      </div>
    </div>
  );
}

export default function InvestorLoginPage() {
  return (
    <Suspense>
      <InvestorLoginForm />
    </Suspense>
  );
}
