"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Briefcase,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  Printer,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/data/site";

export default function ResumePage() {
  const { resume } = siteConfig;

  const contactPills = [
    {
      label: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: siteConfig.domain,
      href: `https://${siteConfig.domain}`,
      icon: Globe,
      external: false,
    },
    {
      label: "github.com/geraldtui",
      href: siteConfig.links.github,
      icon: Github,
      external: true,
    },
    {
      label: "linkedin.com/in/geraldtui",
      href: siteConfig.links.linkedin,
      icon: Linkedin,
      external: true,
    },
  ];

  return (
    <div className="print-container mx-auto max-w-4xl px-6 py-14 sm:py-20">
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
      <header className="print-card rounded-2xl border border-white/10 bg-[#121212] p-8">
        <div className="print-header-row flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="print-accent font-mono text-xs uppercase tracking-widest text-[#F5C451]">
              CURRICULUM VITAE · 2026–2027
            </p>
            <h1 className="print-text-primary mt-2 text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
              {siteConfig.name}
            </h1>
            <p className="print-text-secondary mt-2 text-base font-medium text-[#D4D4D8]">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Vertical contact pills stack */}
          <div className="grid shrink-0 grid-cols-1 gap-1.5">
            {contactPills.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="print-pill inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0B0B0B] px-3 py-1.5 font-mono text-[11px] text-[#E4E4E7] transition-colors hover:border-[#F5C451]/50 hover:text-[#F5C451]"
                >
                  <Icon className="print-accent h-3.5 w-3.5 shrink-0 text-[#F5C451]" />
                  <span className="truncate">{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <p className="print-divider print-text-secondary mt-6 border-t border-white/10 pt-6 text-sm leading-relaxed text-[#A1A1AA]">
          {resume.summary}
        </p>
      </header>

      {/* Technical Stack (first section on both web and print) */}
      <section className="print-section print-keep-together mt-12">
        <div className="print-heading flex items-center gap-2.5">
          <Wrench className="print-accent h-4 w-4 text-[#F5C451]" />
          <h2 className="print-accent font-mono text-xs font-bold uppercase tracking-widest text-[#F5C451]">
            Technical Stack
          </h2>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {resume.skills.map((skill) => (
            <div
              key={skill.group}
              className="print-card rounded-2xl border border-white/10 bg-[#121212] p-5"
            >
              <h3 className="print-text-primary font-mono text-xs font-bold uppercase tracking-wider text-[#F5F5F5]">
                {skill.group}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="print-pill rounded-lg border border-white/10 bg-[#0B0B0B] px-2.5 py-1 font-mono text-xs text-[#D4D4D8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Work Experience */}
      <section className="print-section mt-12">
        <div className="print-heading flex items-center gap-2.5">
          <Briefcase className="print-accent h-4 w-4 text-[#F5C451]" />
          <h2 className="print-accent font-mono text-xs font-bold uppercase tracking-widest text-[#F5C451]">
            Work Experience
          </h2>
        </div>

        <div className="mt-5 space-y-5">
          {resume.experiences.map((exp) => (
            <article
              key={`${exp.company}-${exp.role}`}
              className="print-card rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="print-text-primary text-lg font-semibold text-[#F5F5F5]">
                    {exp.role}
                  </h3>
                  <p className="print-text-secondary text-sm font-medium text-[#D4D4D8]">
                    {exp.company}{" "}
                    <span className="print-text-muted text-[#A1A1AA]">
                      · {exp.location}
                    </span>
                  </p>
                </div>
                <span className="print-accent shrink-0 font-mono text-xs font-bold text-[#F5C451]">
                  {exp.period}
                </span>
              </div>

              <p className="print-text-secondary mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {exp.summary}
              </p>

              <ul className="print-divider mt-4 space-y-2 border-t border-white/10 pt-4">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="print-text-secondary flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4D8]"
                  >
                    <span className="print-bullet mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C451]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Education & Certifications (kept together cleanly on one page in print) */}
      <section className="print-section print-keep-together mt-12 grid gap-6 md:grid-cols-2">
        <div>
          <div className="print-heading flex items-center gap-2.5">
            <GraduationCap className="print-accent h-4 w-4 text-[#F5C451]" />
            <h2 className="print-accent font-mono text-xs font-bold uppercase tracking-widest text-[#F5C451]">
              Education
            </h2>
          </div>
          <div className="mt-4 space-y-3.5">
            {resume.education.map((edu) => (
              <div
                key={edu.degree}
                className="print-card rounded-2xl border border-white/10 bg-[#121212] p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="print-text-primary text-sm font-semibold text-[#F5F5F5]">
                    {edu.degree}
                  </h3>
                  <span className="print-accent font-mono text-xs font-bold text-[#F5C451]">
                    {edu.year}
                  </span>
                </div>
                <p className="print-text-secondary mt-1 text-xs text-[#D4D4D8]">
                  {edu.school}
                </p>
                {edu.note && (
                  <p className="print-text-muted mt-1.5 text-xs text-[#A1A1AA]">
                    {edu.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="print-heading flex items-center gap-2.5">
            <Award className="print-accent h-4 w-4 text-[#F5C451]" />
            <h2 className="print-accent font-mono text-xs font-bold uppercase tracking-widest text-[#F5C451]">
              Certifications &amp; Recognition
            </h2>
          </div>
          <div className="mt-4 space-y-3.5">
            <div className="print-card rounded-2xl border border-white/10 bg-[#121212] p-5">
              <ul className="space-y-2.5">
                {resume.certifications.map((cert) => (
                  <li key={cert.name}>
                    <p className="print-text-primary text-sm font-semibold text-[#F5F5F5]">
                      {cert.name}
                    </p>
                    <p className="print-text-muted text-xs text-[#A1A1AA]">
                      {cert.issuer}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="print-card rounded-2xl border border-white/10 bg-[#121212] p-5">
              <h3 className="print-text-primary font-mono text-xs font-bold uppercase tracking-wider text-[#F5F5F5]">
                Awards &amp; Scholarships
              </h3>
              <ul className="mt-3 space-y-2">
                {resume.awards.map((award) => (
                  <li
                    key={award}
                    className="print-text-secondary flex items-start gap-2 text-xs leading-relaxed text-[#D4D4D8]"
                  >
                    <span className="print-bullet mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C451]" />
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Community Leadership (kept together cleanly on one page in print) */}
      <section className="print-section print-keep-together mt-12">
        <div className="print-card rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h2 className="print-text-primary text-base font-semibold text-[#F5F5F5]">
              {resume.community.role}
            </h2>
            <span className="print-accent font-mono text-xs font-bold text-[#F5C451]">
              {resume.community.period}
            </span>
          </div>
          <ul className="mt-4 space-y-2">
            {resume.community.points.map((point) => (
              <li
                key={point}
                className="print-text-secondary flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4D8]"
              >
                <span className="print-bullet mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C451]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
