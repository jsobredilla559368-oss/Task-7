import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Browser, Code } from '@phosphor-icons/react';
import { PROFILE, type InquiryTopic } from '../data/portfolio';
import { clamp, useReducedMotion } from '../lib/cinematicScroll';

interface HeroProps {
  onSelectTriage: (topic: InquiryTopic) => void;
  onStartProject: () => void;
}

export function Hero({ onSelectTriage, onStartProject }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (window.innerWidth < 960) return;
      targetX = event.clientX / window.innerWidth - 0.5;
      targetY = event.clientY / window.innerHeight - 0.5;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;

      const section = sectionRef.current;
      if (section && portraitRef.current) {
        const rect = section.getBoundingClientRect();
        const exitProgress = clamp(-rect.top / Math.max(1, rect.height));
        const scale = 1.03 + exitProgress * 0.08;
        const shiftY = exitProgress * 16;
        portraitRef.current.style.transform = `translate3d(${(-curX * 10).toFixed(2)}px, ${(
          shiftY -
          curY * 7
        ).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [reducedMotion]);

  return (
    <section id="top" ref={sectionRef} className="bg-[var(--plaster)]">
      {/* Upper exhibition headline band across full container */}
      <div className="border-b border-[var(--rule)]">
        <div className="wrap py-9 sm:py-11 lg:py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-10">
          <h1 className="display-h1 text-[var(--ink)] m-0 max-w-[16ch]">
            <span className="line-mask">
              <span className="line-rise">Websites &amp; web apps</span>
            </span>
            <span className="line-mask">
              <span className="line-rise line-rise-delay text-[var(--emerald)]">
                built to ship.
              </span>
            </span>
          </h1>

          <div className="lg:text-right shrink-0 pb-1">
            <p className="font-[var(--font-mono)] text-[11.5px] leading-[1.7] tracking-[0.08em] uppercase text-[var(--sub)] tabular-num m-0">
              <strong className="text-[var(--ink)] font-semibold">{PROFILE.location}</strong>
              <br />
              {PROFILE.coordinates}
              <br />
              <span className="text-[var(--emerald)] font-semibold">
                OPEN FOR FREELANCE &amp; FULL-TIME
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Lower asymmetric exhibition split: Left framed portrait plate / Right positioning & actions */}
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[390px_1fr] xl:grid-cols-[430px_1fr]">
          {/* Left studio mat column with framed vertical portrait plate */}
          <div className="bg-[var(--ash)] border-b lg:border-b-0 lg:border-r border-[var(--rule)] p-5 sm:p-7 lg:py-8 lg:pr-8 lg:pl-7 flex flex-col justify-between gap-4">
            <div className="relative rounded-[5px] overflow-hidden bg-[var(--ink)] border border-[var(--ink)] aspect-[4/4] sm:aspect-[4/3] lg:aspect-[4/4.3]">
              <img
                ref={portraitRef}
                src="/assets/portrait.jpg"
                width={960}
                height={960}
                fetchPriority="high"
                alt="Isaac Sobredilla, developer and builder based in Davao City, Philippines"
                className="w-full h-full object-cover object-[50%_18%] will-change-transform block"
              />

              {/* Subtle bottom contrast scrim for specimen caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(14,26,23,0.06) 0%, rgba(14,26,23,0.04) 56%, rgba(8,17,14,0.88) 100%)',
                }}
              />

              {/* Precision gallery crosshair registration ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-3 font-[var(--font-mono)] text-[12px] leading-none text-[var(--citron)]"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-3 font-[var(--font-mono)] text-[12px] leading-none text-[var(--citron)]"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-11 left-3 font-[var(--font-mono)] text-[12px] leading-none text-[var(--citron)]"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-11 right-3 font-[var(--font-mono)] text-[12px] leading-none text-[var(--citron)]"
              >
                +
              </span>

              {/* Portrait plate specimen footer */}
              <div className="absolute inset-x-0 bottom-0 px-3.5 py-2.5 bg-[var(--ink)]/90 border-t border-white/15 flex items-center justify-between gap-2">
                <span className="font-[var(--font-mono)] text-[11px] tracking-[0.09em] uppercase text-[var(--plaster)]">
                  FIG. 01 · ISAAC SOBREDILLA
                </span>
                <span className="font-[var(--font-mono)] text-[11px] tracking-[0.08em] uppercase text-[var(--citron)] tabular-num">
                  UTC+8
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="font-[var(--font-mono)] text-[11px] tracking-[0.08em] uppercase text-[var(--sub)]">
                Developer &amp; Builder
              </span>
              <a
                href="#process"
                className="inline-flex items-center gap-1.5 min-h-[44px] font-[var(--font-mono)] text-[11.5px] font-semibold tracking-[0.08em] uppercase text-[var(--ink)] hover:text-[var(--emerald)] transition-colors no-underline"
              >
                <span>How I build</span>
                <ArrowDown size={14} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right positioning statement, dual-audience triage, and focal Citron CTA */}
          <div className="py-8 sm:py-10 lg:py-11 lg:pl-12 xl:pl-16 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[clamp(18px,1.45vw,21px)] leading-[1.54] text-[var(--sub)] max-w-[54ch] m-0">
                I design and engineer responsive business websites and full-stack React, TypeScript,
                and Laravel web applications from {PROFILE.location}. Clear scope, typed code, and
                verifiable live previews before launch.
              </p>

              {/* Sharp hairline-framed dual-audience triage */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => onSelectTriage('Freelance website build')}
                  className="group flex items-center justify-between gap-4 min-h-[86px] px-5 py-4 rounded-[6px] border-[1.5px] border-[var(--ink)] bg-[var(--white)] text-left text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--plaster)] transition-colors"
                >
                  <span className="flex items-start gap-3.5">
                    <Browser
                      size={22}
                      weight="regular"
                      aria-hidden="true"
                      className="shrink-0 mt-0.5 text-[var(--emerald)] group-hover:text-[var(--citron)] transition-colors"
                    />
                    <span className="flex flex-col">
                      <span className="font-[var(--font-display)] text-[20px] font-bold leading-[1.15]">
                        Website project
                      </span>
                      <span className="text-[13.5px] text-[var(--sub)] group-hover:text-[var(--dark-muted)] mt-1 transition-colors">
                        Landing page, studio site, or redesign
                      </span>
                    </span>
                  </span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] bg-[var(--ash)] text-[var(--ink)] group-hover:bg-[var(--citron)] group-hover:text-[var(--ink-deep)] shrink-0 transition-colors">
                    <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTriage('Full-time developer role')}
                  className="group flex items-center justify-between gap-4 min-h-[86px] px-5 py-4 rounded-[6px] border-[1.5px] border-[var(--ink)] bg-[var(--white)] text-left text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--plaster)] transition-colors"
                >
                  <span className="flex items-start gap-3.5">
                    <Code
                      size={22}
                      weight="regular"
                      aria-hidden="true"
                      className="shrink-0 mt-0.5 text-[var(--emerald)] group-hover:text-[var(--citron)] transition-colors"
                    />
                    <span className="flex flex-col">
                      <span className="font-[var(--font-display)] text-[20px] font-bold leading-[1.15]">
                        Hiring a developer
                      </span>
                      <span className="text-[13.5px] text-[var(--sub)] group-hover:text-[var(--dark-muted)] mt-1 transition-colors">
                        React, TypeScript, Laravel &amp; PostgreSQL
                      </span>
                    </span>
                  </span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] bg-[var(--ash)] text-[var(--ink)] group-hover:bg-[var(--citron)] group-hover:text-[var(--ink-deep)] shrink-0 transition-colors">
                    <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            {/* Primary conversion action + Resume link */}
            <div className="pt-6 border-t border-[var(--rule)] flex flex-wrap items-center gap-x-7 gap-y-4">
              <button type="button" onClick={onStartProject} className="btn-citron btn-citron-lg">
                Start a project
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[var(--ink)] hover:text-[var(--emerald)]"
              >
                <span>View resume</span>
                <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
