"use client";

import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { siteConfig } from "@/data/site";

export function ContactForm() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      {/* Left info column */}
      <div className="space-y-6 lg:col-span-2">
        <div>
          <p className="font-mono text-xs tracking-widest text-[#F5C451]">
            04 / GET IN TOUCH
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F5F5]">
            Always happy to connect.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
            Whether you want to chat about tech careers, speaking, YouTube
            collaborations, or future cloud/platform projects—drop a note below
            or email me directly.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
            Direct Email
          </p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-mono text-sm text-[#F5F5F5] hover:text-[#F5C451]"
            >
              {siteConfig.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#1A1A1A] px-2.5 py-1.5 font-mono text-[11px] text-[#D4D4D8] transition-colors hover:border-[#F5C451]/40 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#F5C451]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
              Base &amp; Timezone
            </p>
            <p className="mt-1 text-sm text-[#D4D4D8]">{siteConfig.location}</p>
            <p className="mt-0.5 font-mono text-xs text-[#A1A1AA]">
              {siteConfig.timezone}
            </p>
          </div>

          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
              Social
            </p>
            <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs">
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5F5F5] hover:text-[#F5C451]"
              >
                LinkedIn ↗
              </a>
              <a
                href={siteConfig.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5F5F5] hover:text-[#F5C451]"
              >
                YouTube ↗
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5F5F5] hover:text-[#F5C451]"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right form column (FormSubmit.co static backend) */}
      <form
        action={`https://formsubmit.co/${siteConfig.email}`}
        method="POST"
        className="space-y-5 rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8 lg:col-span-3"
      >
        <input
          type="hidden"
          name="_subject"
          value="New inquiry from geraldtui.com"
        />
        <input type="hidden" name="_template" value="table" />
        <input type="text" name="_honey" className="hidden" tabIndex={-1} />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#52525B] outline-none transition-colors focus:border-[#F5C451]"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#52525B] outline-none transition-colors focus:border-[#F5C451]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="topic"
            className="block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
          >
            Topic
          </label>
          <select
            id="topic"
            name="topic"
            defaultValue="1:1 Career / Tech Chat"
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F5F5] outline-none transition-colors focus:border-[#F5C451]"
          >
            <option value="1:1 Career / Tech Chat">
              1:1 Career / Tech Chat
            </option>
            <option value="Speaking / Podcast / Collaboration">
              Speaking / Podcast / Collaboration
            </option>
            <option value="Advisory / Future Projects">
              Advisory / Future Projects
            </option>
            <option value="General Inquiry">General Inquiry</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Tell me a bit about what you're working on and how I can help..."
            className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#52525B] outline-none transition-colors focus:border-[#F5C451]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5C451] px-6 py-3.5 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-[#FFD26B] sm:w-auto"
        >
          <Send className="h-4 w-4" />
          Send Message
        </button>
      </form>
    </div>
  );
}
