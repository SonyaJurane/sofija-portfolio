"use client";

import { useState } from "react";
import type { Metadata } from "next";

export default function WorkWithMe() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  function validate() {
    const e: { [k: string]: string } = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) {
      e.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    // TODO: connect to form handler (Formspree, Resend, etc.)
    setSubmitted(true);
  }

  return (
    <section className="bg-[#141414] min-h-screen pt-40 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <h1
          className="font-[family-name:var(--font-instrument-serif)] text-[#F0EDE6] leading-tight mb-6"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
        >
          Let&apos;s work together
        </h1>
        <p className="font-[family-name:var(--font-dm-sans)] text-base text-[#888880] leading-relaxed mb-14">
          [PLACEHOLDER — contact intro copy to be added. 2–3 sentences.]
        </p>

        {submitted ? (
          <div className="border-l-4 border-[#FFD742] pl-6 py-4">
            <p className="font-[family-name:var(--font-dm-sans)] text-base text-[#F0EDE6]">
              Got it — I&apos;ll be in touch soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] mb-2"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                className="w-full bg-[#1C1C1C] border border-[#2A2A2A] focus:border-[#FFD742] text-[#F0EDE6] font-[family-name:var(--font-dm-sans)] text-sm px-4 py-3 outline-none transition-colors placeholder:text-[#888880]"
                placeholder="Your name"
              />
              {errors.name && (
                <p className="font-[family-name:var(--font-dm-sans)] text-xs text-[#FFD742] mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] mb-2"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                className="w-full bg-[#1C1C1C] border border-[#2A2A2A] focus:border-[#FFD742] text-[#F0EDE6] font-[family-name:var(--font-dm-sans)] text-sm px-4 py-3 outline-none transition-colors placeholder:text-[#888880]"
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="font-[family-name:var(--font-dm-sans)] text-xs text-[#FFD742] mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm((f) => ({ ...f, message: e.target.value }))
                }
                className="w-full bg-[#1C1C1C] border border-[#2A2A2A] focus:border-[#FFD742] text-[#F0EDE6] font-[family-name:var(--font-dm-sans)] text-sm px-4 py-3 outline-none transition-colors resize-none placeholder:text-[#888880]"
                placeholder="Tell me about your project…"
              />
              {errors.message && (
                <p className="font-[family-name:var(--font-dm-sans)] text-xs text-[#FFD742] mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest font-semibold bg-[#FFD742] text-[#141414] px-8 py-3 hover:bg-[#f0c930] transition-colors"
            >
              Send it →
            </button>
          </form>
        )}

        {/* Direct contact */}
        <div className="mt-20 pt-12 border-t border-[#2A2A2A]">
          <p className="font-[family-name:var(--font-dm-sans)] text-xs uppercase tracking-widest text-[#888880] mb-6">
            Or reach me directly
          </p>
          <div className="flex flex-col gap-4">
            <a
              href="mailto:sofijajurane@gmail.com"
              className="font-[family-name:var(--font-instrument-serif)] text-2xl text-[#F0EDE6] hover:text-[#FFD742] transition-colors"
            >
              sofijajurane@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/sofijajurane/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-[family-name:var(--font-instrument-serif)] text-2xl text-[#F0EDE6] hover:text-[#FFD742] transition-colors"
            >
              LinkedIn →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
