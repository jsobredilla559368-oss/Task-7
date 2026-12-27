import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, List, X } from '@phosphor-icons/react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface HeaderProps {
  onStartProject: () => void;
}

export function Header({ onStartProject }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 h-[var(--header-h)] bg-[var(--plaster)] border-b border-[var(--rule)]">
        <div className="wrap h-full flex items-center justify-between gap-6">
          {/* Bespoke Obsidian & Citron IS monogram */}
          <a
            href="#top"
            className="inline-flex items-center gap-3 min-h-[44px] text-[var(--ink)] no-underline shrink-0"
            aria-label="Isaac Sobredilla, back to top"
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="36" height="36" rx="5" fill="#0E1A17" />
              <rect x="25" y="6" width="5" height="5" rx="1" fill="#C9F31D" />
              <text
                x="7"
                y="26"
                fill="#F4F5F0"
                fontFamily="'Bricolage Grotesque', sans-serif"
                fontWeight="800"
                fontSize="16"
                letterSpacing="-0.5"
              >
                IS
              </text>
            </svg>
            <span className="flex flex-col leading-none">
              <span className="font-[var(--font-display)] font-extrabold text-[22px] sm:text-[24px] leading-[0.98] tracking-[-0.025em] text-[var(--ink)]">
                Isaac Sobredilla
              </span>
              <span className="font-[var(--font-mono)] font-medium text-[11px] leading-none tracking-[0.08em] uppercase text-[var(--sub)] mt-[4px]">
                Davao City · PH
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center min-h-[44px] text-[15px] font-semibold text-[var(--ink)] hover:text-[var(--emerald)] transition-colors underline-offset-[5px] hover:underline decoration-[1.5px]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop actions (dark obsidian CTA keeps Citron reserved for hero/contact focal points) */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-[15px] font-bold text-[var(--ink)] hover:text-[var(--emerald)] transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </a>
            <button type="button" onClick={onStartProject} className="btn-obsidian">
              Start a project
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={toggleBtnRef}
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[var(--ink)] text-[var(--ink)] bg-transparent hover:bg-[var(--ash)] transition-colors"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X size={21} weight="bold" aria-hidden="true" />
            ) : (
              <List size={21} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile slide-down drawer */}
        {menuOpen && (
          <div
            id="mobile-drawer"
            className="lg:hidden absolute inset-x-0 top-[var(--header-h)] bg-[var(--plaster)] border-b border-[var(--ink)] shadow-[0_18px_40px_rgba(14,26,23,0.16)]"
          >
            <nav aria-label="Mobile" className="wrap py-5 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="flex items-center min-h-[46px] text-[17px] font-bold text-[var(--ink)] border-b border-[var(--rule)]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="flex items-center justify-between min-h-[46px] text-[17px] font-bold text-[var(--ink)] border-b border-[var(--rule)]"
              >
                <span>View resume</span>
                <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
              </a>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onStartProject();
                  }}
                  className="btn-citron w-full"
                >
                  Start a project
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
