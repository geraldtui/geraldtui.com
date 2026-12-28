"use client";

import Link from "next/link";
import { ArrowLeft, Award, Briefcase, GraduationCap, Printer, Wrench } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function ResumePage() {
  const { resume } = siteConfig;

  return (
    <div className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      {/* Top action bar */}
      <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to geraldtui.com
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121212] px-4 py-2.5 font-mono text-xs font-bold text-[#F5F5F5] transition-colors hover:border-[#F5C451]/50 hover:text-[#F5C451]"
        >
          <Printer className="h-4 w-4 text-[#F5C451]" />
          Print / Save PDF
        </button>
      </div>

      {/* Header block */}
      <header className="print-reset rounded-2xl border border-white/10 bg-[#121212] p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-[#F5C451]">
          CURRICULUM VITAE · 2026–2027
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
          {siteConfig.name}
        </h1>
        <p className="mt-2 text-base font-medium text-[#D4D4D8]">
          {siteConfig.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[#A1A1AA]">
          <span>{siteConfig.location}</span>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-[#F5F5F5] hover:text-[#F5C451]"
          >
            {siteConfig.email}
          </a>
          <a
            href={`https://${siteConfig.domain}`}
            className="text-[#F5F5F5] hover:text-[#F5C451]"
          >
            {siteConfig.domain}
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5F5F5] hover:text-[#F5C451]"
          >
            github.com/geraldtui
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5F5F5] hover:text-[#F5C451]"
          >
            linkedin.com/in/geraldtui
          </a>
        </div>

        <p className="mt-6 border-t border-white/10 pt-6 text-sm leading-relaxed text-[#A1A1AA]">
          {resume.summary}
        </p>
      </header>

      {/* Work Experience */}
      <section className="mt-12">
        <div className="flex items-center gap-2.5">
          <Briefcase className="h-4 w-4 text-[#F5C451]" />
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#F5C451]">
            Work Experience
          </h2>
        </div>

        <div className="mt-6 space-y-6">
          {resume.experiences.map((exp) => (
            <article
              key={`${exp.company}-${exp.role}`}
              className="print-reset rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-lg font-semibold text-[#F5F5F5]">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-[#D4D4D8]">
                    {exp.company}{" "}
                    <span className="text-[#A1A1AA]">· {exp.location}</span>
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-[#F5C451]">
                  {exp.period}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {exp.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4D8]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C451]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Technical Stack */}
      <section className="mt-12">
        <div className="flex items-center gap-2.5">
          <Wrench className="h-4 w-4 text-[#F5C451]" />
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#F5C451]">
            Technical Stack
          </h2>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {resume.skills.map((skill) => (
            <div
              key={skill.group}
              className="print-reset rounded-2xl border border-white/10 bg-[#121212] p-5"
            >
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#F5F5F5]">
                {skill.group}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-[#0B0B0B] px-2.5 py-1 font-mono text-xs text-[#D4D4D8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="mt-12 grid gap-8 md:grid-cols-2">
        <div>
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-4 w-4 text-[#F5C451]" />
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#F5C451]">
              Education
            </h2>
          </div>
          <div className="mt-5 space-y-4">
            {resume.education.map((edu) => (
              <div
                key={edu.degree}
                className="print-reset rounded-2xl border border-white/10 bg-[#121212] p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-semibold text-[#F5F5F5]">
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-xs text-[#F5C451]">
                    {edu.year}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#D4D4D8]">{edu.school}</p>
                {edu.note && (
                  <p className="mt-1.5 text-xs text-[#A1A1AA]">{edu.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2.5">
            <Award className="h-4 w-4 text-[#F5C451]" />
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#F5C451]">
              Certifications & Recognition
            </h2>
          </div>
          <div className="mt-5 space-y-4">
            <div className="print-reset rounded-2xl border border-white/10 bg-[#121212] p-5">
              <ul className="space-y-3">
                {resume.certifications.map((cert) => (
                  <li key={cert.name}>
                    <p className="text-sm font-semibold text-[#F5F5F5]">
                      {cert.name}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">{cert.issuer}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="print-reset rounded-2xl border border-white/10 bg-[#121212] p-5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#F5F5F5]">
                Awards & Scholarships
              </h3>
              <ul className="mt-3 space-y-2">
                {resume.awards.map((award) => (
                  <li
                    key={award}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#D4D4D8]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C451]" />
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Community Leadership */}
      <section className="mt-12">
        <div className="print-reset rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h2 className="text-base font-semibold text-[#F5F5F5]">
              {resume.community.role}
            </h2>
            <span className="font-mono text-xs text-[#F5C451]">
              {resume.community.period}
            </span>
          </div>
          <ul className="mt-4 space-y-2">
            {resume.community.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4D8]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C451]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
