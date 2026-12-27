import { ArrowUp, ArrowUpRight } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="surface-dark bg-[var(--ink-deep)] text-[var(--plaster)]">
      <div className="wrap border-t border-white/18 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <svg
            width="32"
            height="32"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" x="2" y="2" rx="5" fill="#F4F5F0" />
            <rect x="24" y="7" width="5" height="5" rx="1" fill="#C9F31D" />
            <text
              x="7"
              y="25"
              fill="#0E1A17"
              fontFamily="'Bricolage Grotesque', sans-serif"
              fontWeight="800"
              fontSize="15"
              letterSpacing="-0.5"
            >
              IS
            </text>
          </svg>
          <span className="flex flex-col leading-none">
            <span className="font-[var(--font-display)] font-extrabold text-[20px] leading-[1] tracking-[-0.02em]">
              Isaac Sobredilla
            </span>
            <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.08em] text-[var(--dark-muted)] mt-1 tabular-num">
              {PROFILE.coordinates}
            </span>
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-x-5 gap-y-2 text-[14.5px] text-[var(--dark-muted)]">
          <span>{PROFILE.location}</span>
          <span aria-hidden="true" className="hidden sm:inline opacity-40">
            ·
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] text-[var(--plaster)] hover:text-[var(--citron)] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] text-[var(--plaster)] hover:text-[var(--citron)] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] text-[var(--plaster)] hover:text-[var(--citron)] transition-colors"
            >
              <span>Facebook</span>
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <a
          href="#top"
          className="link-editorial text-[var(--plaster)] hover:text-[var(--citron)] text-[14.5px] self-start md:self-auto"
        >
          <span>Back to top</span>
          <ArrowUp size={15} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
