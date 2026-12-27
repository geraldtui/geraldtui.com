import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Play,
  Terminal,
  Youtube,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Subtle ambient warm amber glow echoing GT studio lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-[#F5C451]/[0.07] blur-[120px]"
      />

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121212] px-3.5 py-1.5 font-mono text-xs text-[#D4D4D8]">
              <span className="h-2 w-2 rounded-full bg-[#F5C451]" />
              <span>Senior Cloud &amp; Platform Engineer</span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Resilient cloud infrastructure.{" "}
              <span className="text-[#A1A1AA]">
                Built for scale, reliability, and engineering velocity.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Talofa lava, I&apos;m{" "}
              <span className="text-[#F5F5F5]">{siteConfig.name}</span> (GT).{" "}
              {siteConfig.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#focus"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5C451] px-6 py-3.5 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-[#FFD26B]"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121212] px-6 py-3.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#F5C451]/50 hover:bg-[#171717]"
              >
                <Youtube className="h-4 w-4 text-[#F5C451]" />
                Watch on YouTube
              </a>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
              >
                <FileText className="h-4 w-4" />
                Resume
              </Link>
            </div>
          </div>

          {/* Right portrait card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#121212] p-3 shadow-2xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#18181B]">
                  <img
                    src="/images/profile.png"
                    alt={siteConfig.name}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-transparent p-5 pt-16">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#F5C451]">
                      <Terminal className="h-3.5 w-3.5" />
                      <span>{siteConfig.availability.badge}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#F5F5F5]">
                      {siteConfig.availability.status}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A1A1AA]">
                      {siteConfig.availability.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width credentials & stats strip */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-[#121212] px-6 py-5"
            >
              <p className="font-mono text-xl font-bold tracking-tight text-[#F5C451]">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F5F5F5]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 01 / FOCUS AREAS */}
      <section
        id="focus"
        className="border-t border-white/10 bg-[#0E0E0E] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest text-[#F5C451]">
              01 / FOCUS AREAS
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Engineering craft, mentorship &amp; community.
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA]">
              Building reliable cloud infrastructure by trade, and sharing
              honest career lessons to help engineers and Pasifika talent grow
              in tech.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {siteConfig.services.map((service) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121212] p-8 transition-colors hover:border-[#F5C451]/35"
              >
                <div>
                  <span className="inline-block rounded-md border border-[#F5C451]/25 bg-[#F5C451]/10 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#F5C451]">
                    {service.kicker}
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold text-[#F5F5F5]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-[#D4D4D8]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C451]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#F5C451] transition-colors hover:text-[#FFD26B]"
                  >
                    {service.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / SELECTED IMPACT */}
      <section id="impact" className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-widest text-[#F5C451]">
                02 / TRACK RECORD
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                Enterprise scale, practical outcomes.
              </h2>
            </div>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121212] px-4 py-2.5 font-mono text-xs text-[#F5F5F5] transition-colors hover:border-[#F5C451]/50"
            >
              View Full Resume
              <ArrowUpRight className="h-4 w-4 text-[#F5C451]" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {siteConfig.impactHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-[#121212] p-7 transition-colors hover:border-white/20"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-2xl font-bold text-[#F5C451]">
                    {item.metric}
                  </span>
                  <span className="font-mono text-[11px] text-[#A1A1AA]">
                    {item.context}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F5F5F5]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / YOUTUBE */}
      <section
        id="youtube"
        className="border-t border-white/10 bg-[#0E0E0E] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-widest text-[#F5C451]">
                03 / YOUTUBE · @ITSGERALDTUI
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                Honest conversations on tech, remote work & island life.
              </h2>
              <p className="mt-4 text-base text-[#A1A1AA]">
                Every week I share real, unfiltered lessons on stepping off the
                corporate ladder, remote contracting from Rarotonga, senior
                cloud engineering, and designing work around family.
              </p>
            </div>
            <a
              href={siteConfig.links.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F5C451] px-5 py-3 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-[#FFD26B]"
            >
              <Youtube className="h-4 w-4" />
              Subscribe on YouTube
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* 4 Content Pillars */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.youtubePillars.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-white/10 bg-[#121212] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#F5C451]">
                  {pillar.number}
                </span>
                <h3 className="mt-3 text-base font-semibold text-[#F5F5F5]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Episodes strip */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                Featured Episodes
              </p>
              <a
                href={siteConfig.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#F5C451] hover:underline"
              >
                All Videos →
              </a>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {siteConfig.featuredVideos.map((video) => {
                const href = video.youtubeId
                  ? `https://www.youtube.com/watch?v=${video.youtubeId}`
                  : siteConfig.links.youtube;

                return (
                  <a
                    key={video.episode}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B0B0B] p-5 transition-colors hover:border-[#F5C451]/45"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#F5C451]">
                          {video.episode}
                        </span>
                        <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                          {video.status === "published" ? "Watch" : "On Channel"}
                        </span>
                      </div>
                      <h4 className="mt-3 text-sm font-semibold text-[#F5F5F5] group-hover:text-[#F5C451]">
                        {video.title}
                      </h4>
                    </div>
                    <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/10">
                      <span className="text-xs text-[#A1A1AA]">
                        {video.pillar}
                      </span>
                      <Play className="h-3.5 w-3.5 text-[#F5C451]" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 04 / CONTACT */}
      <section id="contact" className="border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
