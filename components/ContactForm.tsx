"use client";

import { useState, useEffect } from "react";
import { Send, CheckCircle, AlertCircle, Loader } from "lucide-react";

export interface PilotFormData {
  name: string;
  email: string;
  company: string;
  role: string;
  facilityCount: string;
  message: string;
}

const initial: PilotFormData = {
  name: "",
  email: "",
  company: "",
  role: "",
  facilityCount: "",
  message: "",
};

export default function ContactForm({
  variant = "pilot",
}: {
  variant?: "pilot" | "general";
}) {
  const [data, setData] = useState<PilotFormData>(initial);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    if (status) {
      const t = setTimeout(() => setStatus(null), 6000);
      return () => clearTimeout(t);
    }
  }, [status]);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, variant }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setData(initial);
      setStatus({ ok: true, msg: "Thanks — we'll be in touch within 1 business day." });
    } catch {
      setStatus({ ok: false, msg: "Something went wrong. Please email hello@ecoyield.ai." });
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full p-4 rounded-lg bg-brand-charcoal/50 border border-brand-charcoal/50 text-brand-cream placeholder:text-brand-cream/40 focus:outline-none focus:border-brand-sage/60 focus:ring-1 focus:ring-brand-sage/40 transition-all";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {status && (
        <div
          className={`p-4 rounded-lg flex items-start gap-3 animate-fadeIn ${
            status.ok
              ? "bg-brand-charcoal/30 border border-brand-sage/40 text-brand-cream"
              : "bg-red-900/20 border border-red-500/30 text-red-200"
          }`}
        >
          {status.ok ? (
            <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          )}
          <p>{status.msg}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Full name"
          required
          value={data.name}
          onChange={onChange}
          className={inputCls}
        />
        <input
          type="email"
          name="email"
          placeholder="Work email"
          required
          value={data.email}
          onChange={onChange}
          className={inputCls}
        />
      </div>

      {variant === "pilot" && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="company"
              placeholder="Company / operation"
              required
              value={data.company}
              onChange={onChange}
              className={inputCls}
            />
            <input
              type="text"
              name="role"
              placeholder="Your role"
              value={data.role}
              onChange={onChange}
              className={inputCls}
            />
          </div>
          <select
            name="facilityCount"
            value={data.facilityCount}
            onChange={onChange}
            required
            className={inputCls}
          >
            <option value="" disabled>
              Number of facilities
            </option>
            <option value="1">1 facility</option>
            <option value="2-5">2–5 facilities</option>
            <option value="6-15">6–15 facilities</option>
            <option value="15+">15+ facilities</option>
          </select>
        </>
      )}

      <textarea
        name="message"
        placeholder={
          variant === "pilot"
            ? "Tell us about your operation and what you'd like to optimize"
            : "How can we help?"
        }
        rows={5}
        value={data.message}
        onChange={onChange}
        className={`${inputCls} resize-none`}
      />

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-4 px-8 rounded-lg bg-brand-blue text-brand-cream hover:bg-brand-sage transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed font-medium tracking-wide"
      >
        {submitting ? (
          <>
            <Loader className="w-4 h-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            {variant === "pilot" ? "Submit pilot inquiry" : "Send message"}
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
