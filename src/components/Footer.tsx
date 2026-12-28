import Link from "next/link";
import { Github, Linkedin, Mail, Youtube } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-white/10 bg-[#0B0B0B]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#F5F5F5]">
            {siteConfig.name}{" "}
            <span className="font-mono text-xs text-[#F5C451]">(GT)</span>
          </p>
          <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
            {siteConfig.location} · © {year} {siteConfig.domain}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={siteConfig.links.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#121212] px-3 py-2 text-xs text-[#D4D4D8] transition-colors hover:border-[#F5C451]/40 hover:text-white"
          >
            <Youtube className="h-4 w-4 text-[#F5C451]" />
            <span>YouTube</span>
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#121212] px-3 py-2 text-xs text-[#D4D4D8] transition-colors hover:border-[#F5C451]/40 hover:text-white"
          >
            <Linkedin className="h-4 w-4 text-[#F5C451]" />
            <span>LinkedIn</span>
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#121212] px-3 py-2 text-xs text-[#D4D4D8] transition-colors hover:border-[#F5C451]/40 hover:text-white"
          >
            <Github className="h-4 w-4 text-[#F5C451]" />
            <span>GitHub</span>
          </a>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#121212] px-3 py-2 text-xs text-[#D4D4D8] transition-colors hover:border-[#F5C451]/40 hover:text-white"
          >
            <Mail className="h-4 w-4 text-[#F5C451]" />
            <span>Contact</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
