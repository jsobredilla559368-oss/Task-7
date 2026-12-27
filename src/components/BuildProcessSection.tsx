import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code,
  Compass,
  Plus,
  RocketLaunch,
} from '@phosphor-icons/react';
import {
  DELIVERY_STEPS,
  ENGINEERING_HOTSPOTS,
  ENGINEERING_STANDARDS,
  PROCESS_SCENES,
  PROFILE,
} from '../data/portfolio';
import {
  clamp,
  easeInOutCubic,
  mapPlateauTimeline,
  seg,
  smoothFollow,
  useReducedMotion,
  wordRevealTransform,
  type TimelineStop,
} from '../lib/cinematicScroll';
import { drawProcessCanvas } from './CinematicProcessCanvas';

interface BuildProcessSectionProps {
  onStartProject: () => void;
}

const TIMELINE_STOPS: readonly TimelineStop[] = [
  { scroll: 0.0, story: 0.0 },
  { scroll: 0.16, story: 0.05 },
  { scroll: 0.28, story: 1.0 },
  { scroll: 0.44, story: 1.05 },
  { scroll: 0.56, story: 2.0 },
  { scroll: 0.7, story: 2.05 },
  { scroll: 0.84, story: 3.0 },
  { scroll: 1.0, story: 3.0 },
];

const HEADER_OFFSET = 78;
const RAIL_ICONS = [Compass, Code, RocketLaunch] as const;

export function BuildProcessSection({ onStartProject }: BuildProcessSectionProps) {
  const reducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 960 : true,
  );
  const [activeScene, setActiveScene] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string>('frontend');
  const [activeStandard, setActiveStandard] = useState<number>(0);

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const staticCanvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const beatRefs = useRef<Array<HTMLDivElement | null>>([]);
  const wordRefs = useRef<Array<Array<HTMLSpanElement | null>>>([[], [], []]);
  const hotspotsWrapRef = useRef<HTMLDivElement>(null);
  const settlePanelRef = useRef<HTMLDivElement>(null);
  const telemetryCardRef = useRef<HTMLDivElement>(null);
  const pipelinePathRef = useRef<SVGPathElement>(null);
  const buildCountRef = useRef<HTMLSpanElement>(null);
  const mistRef = useRef<HTMLDivElement>(null);
  const activeStandardRef = useRef(activeStandard);
  activeStandardRef.current = activeStandard;

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 960);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const cinematicActive = isDesktop && !reducedMotion;

  // Render crisp static skyline snapshot for mobile / reduced-motion layout
  useEffect(() => {
    if (cinematicActive) return;
    const canvas = staticCanvasRef.current;
    if (!canvas) return;
    const render = () => drawProcessCanvas(canvas, 2.95, 0, 0, activeStandard);
    render();
    window.addEventListener('resize', render, { passive: true });
    return () => window.removeEventListener('resize', render);
  }, [cinematicActive, activeStandard]);

  // Single rAF reversible cinematic scroll + pointer parallax loop on desktop
  useEffect(() => {
    if (!cinematicActive) return;

    let rafId = 0;
    let sp = 0;
    let mx = 0;
    let my = 0;
    let sx = 0;
    let sy = 0;
    let lastTime = performance.now();
    let lastSceneIndex = -1;

    const pathEl = pipelinePathRef.current;
    const pathLen = pathEl ? pathEl.getTotalLength() : 220;
    if (pathEl) {
      pathEl.style.strokeDasharray = `${pathLen}`;
      pathEl.style.strokeDashoffset = `${pathLen}`;
    }

    const onPointerMove = (event: PointerEvent) => {
      mx = event.clientX / window.innerWidth - 0.5;
      my = event.clientY / window.innerHeight - 0.5;
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - lastTime);
      lastTime = now;

      const section = sectionRef.current;
      if (section) {
        const rect = section.getBoundingClientRect();
        const stageH = Math.max(320, window.innerHeight - HEADER_OFFSET);
        const total = Math.max(1, section.offsetHeight - stageH);
        const rawP = clamp((HEADER_OFFSET - rect.top) / total);
        sp = smoothFollow(sp, rawP, dt, 0.86);
        sx += (mx - sx) * 0.06;
        sy += (my - sy) * 0.06;

        const storyT = mapPlateauTimeline(sp, TIMELINE_STOPS);

        if (canvasRef.current) {
          drawProcessCanvas(canvasRef.current, storyT, sx, sy, activeStandardRef.current);
        }

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${sp.toFixed(4)})`;
        }

        const sceneIdx = sp < 0.24 ? 0 : sp < 0.52 ? 1 : sp < 0.77 ? 2 : 3;
        if (sceneIdx !== lastSceneIndex) {
          lastSceneIndex = sceneIdx;
          setActiveScene(sceneIdx);
        }

        if (mistRef.current) {
          const mistOpacity = 1 - easeInOutCubic(seg(sp, 0.72, 0.84));
          mistRef.current.style.opacity = mistOpacity.toFixed(3);
        }

        const windows: Array<[number, number, number, number]> = [
          [0.0, 0.06, 0.19, 0.26],
          [0.25, 0.34, 0.47, 0.54],
          [0.53, 0.61, 0.73, 0.79],
        ];

        windows.forEach(([inA, inB, outA, outB], beatIdx) => {
          const beatEl = beatRefs.current[beatIdx];
          if (!beatEl) return;
          const inP = beatIdx === 0 ? 1 : seg(sp, inA, inB);
          const outP = seg(sp, outA, outB);
          const visible = inP * (1 - outP);
          beatEl.style.visibility = visible > 0.01 ? 'visible' : 'hidden';
          beatEl.style.opacity = visible.toFixed(3);

          const words = wordRefs.current[beatIdx];
          if (words && words.length > 0) {
            words.forEach((wordEl, wIdx) => {
              if (!wordEl) return;
              const tf = wordRevealTransform(inP, outP, wIdx, words.length);
              wordEl.style.opacity = tf.opacity.toFixed(3);
              wordEl.style.transform = `translate3d(0, ${tf.translateY.toFixed(2)}px, 0)`;
              wordEl.style.filter = tf.blur > 0.15 ? `blur(${tf.blur.toFixed(2)}px)` : 'none';
            });
          }
        });

        if (hotspotsWrapRef.current) {
          const hIn = easeInOutCubic(seg(sp, 0.55, 0.63));
          const hOut = easeInOutCubic(seg(sp, 0.73, 0.79));
          const hAlpha = hIn * (1 - hOut);
          hotspotsWrapRef.current.style.visibility = hAlpha > 0.02 ? 'visible' : 'hidden';
          hotspotsWrapRef.current.style.opacity = hAlpha.toFixed(3);
          hotspotsWrapRef.current.style.pointerEvents = hAlpha > 0.45 ? 'auto' : 'none';
          hotspotsWrapRef.current.style.transform = `translate3d(${(-sx * 16).toFixed(2)}px, ${(
            -sy * 10
          ).toFixed(2)}px, 0)`;
        }

        const settleP = easeInOutCubic(seg(sp, 0.77, 0.89));
        if (settlePanelRef.current) {
          settlePanelRef.current.style.visibility = settleP > 0.01 ? 'visible' : 'hidden';
          settlePanelRef.current.style.opacity = settleP.toFixed(3);
          settlePanelRef.current.style.pointerEvents = settleP > 0.45 ? 'auto' : 'none';
          settlePanelRef.current.style.transform = `translate3d(0, ${((1 - settleP) * 24).toFixed(
            2,
          )}px, 0)`;
        }

        if (telemetryCardRef.current) {
          telemetryCardRef.current.style.transform = `perspective(900px) rotateY(${(
            sx * 7
          ).toFixed(2)}deg) rotateX(${(-sy * 6).toFixed(2)}deg)`;
        }

        if (pathEl) {
          const drawP = seg(sp, 0.79, 0.94);
          pathEl.style.strokeDashoffset = `${(pathLen * (1 - drawP)).toFixed(2)}`;
        }

        if (buildCountRef.current) {
          const countP = seg(sp, 0.79, 0.93);
          buildCountRef.current.textContent = `${Math.round(10 * countP)}`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [cinematicActive]);

  const jumpToScene = (targetIdx: number) => {
    const clampedIdx = clamp(targetIdx, 0, PROCESS_SCENES.length - 1);
    const section = sectionRef.current;
    if (!section) return;
    const stageH = Math.max(320, window.innerHeight - HEADER_OFFSET);
    const total = Math.max(1, section.offsetHeight - stageH);
    const sectionTop = section.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    const targetScroll = sectionTop + PROCESS_SCENES[clampedIdx].scrollTarget * total;
    window.scrollTo({ top: targetScroll, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  // --- Mobile & Reduced-Motion Accessible Layout ---
  if (!cinematicActive) {
    return (
      <section
        id="process"
        className="surface-dark bg-[var(--ink)] text-[var(--plaster)] block-space"
      >
        <div className="wrap">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="display-h2 text-[var(--plaster)] m-0">From brief to live deploy.</h2>
              <p className="mt-3 text-[16.5px] text-[var(--dark-muted)] max-w-[56ch] m-0">
                How each project moves from initial requirements through design, engineering, and
                verified deployment.
              </p>
            </div>
            <a
              href="#work"
              className="link-editorial text-[var(--plaster)] hover:text-[var(--citron)] shrink-0"
            >
              <span>Skip to projects</span>
              <ArrowDown size={16} weight="bold" aria-hidden="true" />
            </a>
          </div>

          {/* Compact crisp skyline rail (no label collision, no empty bottom band) */}
          <div className="mt-7 rounded-[6px] overflow-hidden border border-white/20 h-[126px] sm:h-[180px]">
            <canvas ref={staticCanvasRef} aria-hidden="true" className="w-full h-full block" />
          </div>

          <ol className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 list-none p-0 m-0">
            {PROCESS_SCENES.map((scene) => (
              <li
                key={scene.index}
                className="p-6 rounded-[6px] border border-white/18 bg-[var(--chamber)]"
              >
                <span className="font-[var(--font-mono)] text-[11.5px] tracking-[0.1em] uppercase text-[var(--citron)] tabular-num">
                  {scene.index} · {scene.stageLabel}
                </span>
                <h3 className="display-h3 text-[var(--plaster)] mt-2 m-0">{scene.headline}</h3>
                <p className="mt-2 text-[15.5px] leading-[1.55] text-[var(--dark-muted)] m-0">
                  {scene.subline}
                </p>
              </li>
            ))}
          </ol>

          {/* Interactive 01-05 Engineering Standards selector */}
          <div className="mt-10 pt-8 border-t border-white/18 grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 items-start">
            <div>
              <h3 className="display-h3 text-[var(--plaster)] m-0">Engineering standards</h3>
              <p className="mt-2 text-[15.5px] text-[var(--dark-muted)] m-0">
                Select any standard to inspect how interfaces and backends are built and verified.
              </p>
              <div className="mt-5 p-5 rounded-[6px] border border-white/22 bg-[var(--chamber)]">
                <span className="font-[var(--font-mono)] text-[11px] tracking-[0.1em] uppercase text-[var(--citron)]">
                  Standard {ENGINEERING_STANDARDS[activeStandard].code}
                </span>
                <p className="mt-1.5 text-[18px] font-bold text-[var(--plaster)] m-0">
                  {ENGINEERING_STANDARDS[activeStandard].title}
                </p>
                <p className="mt-1.5 text-[15px] text-[var(--dark-muted)] m-0">
                  {ENGINEERING_STANDARDS[activeStandard].summary}
                </p>
              </div>
            </div>

            <div className="flex flex-col divide-y divide-white/15 border-t border-b border-white/15">
              {ENGINEERING_STANDARDS.map((item, idx) => (
                <button
                  key={item.code}
                  type="button"
                  aria-pressed={activeStandard === idx}
                  onClick={() => setActiveStandard(idx)}
                  className={`flex items-center justify-between gap-4 py-3.5 px-2 text-left min-h-[48px] transition-colors ${
                    activeStandard === idx
                      ? 'text-[var(--citron)] font-bold'
                      : 'text-[var(--plaster)] hover:text-[var(--citron)]'
                  }`}
                >
                  <span className="flex items-center gap-3.5">
                    <span className="font-[var(--font-mono)] text-[11.5px] opacity-75 tabular-num">
                      {item.code}
                    </span>
                    <span className="text-[15px]">{item.title}</span>
                  </span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" className="shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button type="button" onClick={onStartProject} className="btn-citron">
              Start a project
            </button>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial text-[var(--plaster)] hover:text-[var(--citron)]"
            >
              <span>View resume</span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    );
  }

  // --- Desktop Cinematic Sticky Scroll Stage (560vh Runway, Reversible Forward & Backward) ---
  return (
    <section
      id="process"
      ref={sectionRef}
      aria-label="Build process showcase"
      className="surface-dark relative bg-[var(--ink)] text-[var(--plaster)]"
      style={{ height: '560vh' }}
    >
      <div
        className="sticky overflow-hidden"
        style={{
          top: 'var(--header-h)',
          height: 'calc(100svh - var(--header-h))',
        }}
      >
        {/* Layer 0: High-DPI architectural canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full block"
        />

        {/* Layer 1: Smooth radial obsidian contrast mist protecting left-side copy */}
        <div
          ref={mistRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 54% 74% at 24% 48%, rgba(14,26,23,0.92) 0%, rgba(14,26,23,0.58) 58%, transparent 100%)',
          }}
        />

        {/* Top bar clearly visible below sticky header */}
        <div className="wrap relative z-30 pt-5 flex items-center justify-between">
          <span className="font-[var(--font-mono)] text-[11.5px] tracking-[0.12em] uppercase text-[var(--dark-muted)] tabular-num">
            BUILD PROCESS · <span className="text-[var(--citron)]">{PROCESS_SCENES[activeScene].stageLabel}</span>
          </span>
          <a
            href="#work"
            className="link-editorial text-[var(--plaster)] hover:text-[var(--citron)] text-[14.5px] min-h-[44px]"
          >
            <span>Skip process</span>
            <ArrowDown size={15} weight="bold" aria-hidden="true" />
          </a>
        </div>

        {/* Layer 2: Beats 01, 02, 03 reversible word-by-word optical blur captions */}
        {PROCESS_SCENES.slice(0, 3).map((scene, beatIdx) => {
          const words = scene.headline.split(' ');
          return (
            <div
              key={scene.index}
              ref={(el) => {
                beatRefs.current[beatIdx] = el;
              }}
              className="pointer-events-none absolute inset-0 z-20 flex items-center pb-20"
              style={{ visibility: beatIdx === 0 ? 'visible' : 'hidden' }}
            >
              <div className="wrap">
                <div className="max-w-[45%]">
                  <h2 className="display-stage text-[var(--plaster)] m-0">
                    {words.map((word, wIdx) => (
                      <span
                        key={`${scene.index}-${wIdx}`}
                        ref={(el) => {
                          if (!wordRefs.current[beatIdx]) wordRefs.current[beatIdx] = [];
                          wordRefs.current[beatIdx][wIdx] = el;
                        }}
                        className="inline-block mr-[0.22em] will-change-[transform,opacity,filter]"
                      >
                        {word}
                      </span>
                    ))}
                  </h2>
                  <p className="mt-5 text-[18.5px] leading-[1.52] text-[var(--dark-muted)] max-w-[38ch]">
                    {scene.subline}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {/* Layer 3: Beat 03 Interactive Engineering Hotspots */}
        <div
          ref={hotspotsWrapRef}
          className="absolute inset-0 z-25 will-change-transform"
          style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
        >
          {ENGINEERING_HOTSPOTS.map((spot) => {
            const isOpen = activeHotspot === spot.id;
            return (
              <div
                key={spot.id}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveHotspot(spot.id)}
                  onMouseEnter={() => setActiveHotspot(spot.id)}
                  className="group inline-flex items-center gap-2.5 min-h-[44px] pr-3.5 pl-1.5 py-1.5 rounded-[6px] bg-[var(--ink-deep)]/92 border border-white/25 text-left text-[var(--plaster)] hover:border-[var(--citron)] transition-colors"
                >
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[var(--citron)] text-[var(--ink-deep)] rotate-45'
                        : 'bg-white/15 text-[var(--plaster)]'
                    }`}
                  >
                    <Plus size={14} weight="bold" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-[var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.1em] leading-tight">
                      {spot.label}
                    </span>
                    {isOpen && (
                      <span className="text-[12.5px] font-normal text-[var(--dark-muted)] mt-0.5 leading-snug max-w-[215px]">
                        {spot.detail}
                      </span>
                    )}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Layer 4: Beat 04 Settled Horizon Deck */}
        <div
          ref={settlePanelRef}
          className="absolute inset-x-0 z-25 will-change-[transform,opacity]"
          style={{
            top: '42.5%',
            bottom: '84px',
            visibility: 'hidden',
            opacity: 0,
            pointerEvents: 'none',
          }}
        >
          <div className="wrap h-full flex flex-col justify-center">
            <div className="grid grid-cols-[1.22fr_0.8fr_0.96fr] gap-7 items-center">
              {/* Left: Settled headline + 3-step delivery guide */}
              <div>
                <h2 className="display-h2 text-[var(--plaster)] m-0">From brief to live deploy.</h2>
                <div className="mt-4 grid grid-cols-3 gap-5">
                  {DELIVERY_STEPS.map((step, idx) => {
                    const Icon = RAIL_ICONS[idx];
                    return (
                      <div key={step.number}>
                        <div className="flex items-center gap-2 text-[var(--citron)]">
                          <span className="font-[var(--font-mono)] text-[13px] font-semibold leading-none tabular-num">
                            {step.number}
                          </span>
                          <span aria-hidden="true" className="h-[1px] flex-1 bg-white/25" />
                          <Icon size={17} weight="regular" aria-hidden="true" className="shrink-0 text-[var(--plaster)]" />
                        </div>
                        <h3 className="font-[var(--font-display)] text-[17.5px] font-bold text-[var(--plaster)] mt-2 m-0">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-[1.48] text-[var(--dark-muted)] m-0">
                          {step.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Center: 3D-tilted frosted Obsidian Telemetry Card (sole frosted element on page) */}
              <div
                ref={telemetryCardRef}
                className="p-5 rounded-[8px] bg-[var(--chamber)]/85 backdrop-blur-md border border-white/20 will-change-transform"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[14.5px] font-bold leading-snug text-[var(--plaster)] m-0">
                      Shipped web builds
                    </p>
                    <p className="font-[var(--font-mono)] text-[11px] tracking-[0.08em] uppercase text-[var(--dark-muted)] mt-1 m-0">
                      Projects + Client Sites
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-[4px] bg-[var(--citron)] text-[var(--ink-deep)] font-[var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.05em]">
                    Verified
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-2.5">
                  <span
                    ref={buildCountRef}
                    className="font-[var(--font-display)] text-[48px] font-extrabold leading-none text-[var(--plaster)] tabular-num"
                  >
                    10
                  </span>
                  <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.08em] text-[var(--dark-muted)]">
                    Live URLs · 2 Certs
                  </span>
                </div>

                <svg
                  viewBox="0 0 220 40"
                  className="w-full h-10 mt-2.5 overflow-visible"
                  aria-hidden="true"
                >
                  <line x1="12" y1="20" x2="208" y2="20" stroke="rgba(244,245,240,0.2)" strokeWidth="1.5" />
                  <path
                    ref={pipelinePathRef}
                    d="M 12 20 L 78 20 L 142 20 L 208 20"
                    fill="none"
                    stroke="#C9F31D"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {[12, 78, 142, 208].map((cx, i) => (
                    <circle
                      key={cx}
                      cx={cx}
                      cy={20}
                      r={i === 3 ? 5 : 3.5}
                      fill={i === 3 ? '#C9F31D' : '#F4F5F0'}
                    />
                  ))}
                </svg>

                <div className="flex justify-between font-[var(--font-mono)] text-[11px] uppercase tracking-[0.06em] text-[var(--dark-muted)] mt-1">
                  <span>Brief</span>
                  <span>UI</span>
                  <span>Code</span>
                  <span>Live</span>
                </div>
              </div>

              {/* Right: Clickable 01-05 Engineering Standards Index syncing with skyline */}
              <div className="rounded-[8px] bg-[var(--chamber)]/75 border border-white/20 px-4 py-1.5">
                <ul className="m-0 p-0 list-none divide-y divide-white/15">
                  {ENGINEERING_STANDARDS.map((item, idx) => {
                    const isSelected = activeStandard === idx;
                    return (
                      <li key={item.code}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setActiveStandard(idx)}
                          onMouseEnter={() => setActiveStandard(idx)}
                          className={`w-full grid grid-cols-[26px_1fr_16px] items-center gap-2 py-2 text-left min-h-[44px] transition-all ${
                            isSelected
                              ? 'text-[var(--citron)] pl-1.5 font-bold'
                              : 'text-[var(--plaster)] hover:text-[var(--citron)]'
                          }`}
                        >
                          <span className="font-[var(--font-mono)] text-[11px] opacity-75 tabular-num">
                            {item.code}
                          </span>
                          <span className="text-[13px] leading-snug">{item.title}</span>
                          <ArrowRight
                            size={14}
                            weight="bold"
                            aria-hidden="true"
                            className={`transition-transform ${isSelected ? 'translate-x-1' : ''}`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Dock: Persistent CTAs + Tabular Counter + Citron Scrub Bar + Prev/Next */}
        <div className="absolute inset-x-0 bottom-0 z-30 h-[82px] bg-[var(--ink-deep)]/95 border-t border-white/18">
          <div className="wrap h-full flex items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <button type="button" onClick={onStartProject} className="btn-citron">
                Start a project
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[var(--plaster)] hover:text-[var(--citron)] text-[15px]"
              >
                <span>View resume</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>

            <div className="flex items-center gap-5">
              <span
                className="font-[var(--font-mono)] text-[12.5px] font-medium tracking-[0.1em] text-[var(--plaster)] tabular-num"
                aria-live="polite"
              >
                {PROCESS_SCENES[activeScene].index}
              </span>

              <div
                aria-hidden="true"
                className="w-[130px] h-[3px] bg-white/20 rounded-full overflow-hidden"
              >
                <div
                  ref={progressBarRef}
                  className="h-full w-full bg-[var(--citron)] origin-left scale-x-0"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => jumpToScene(activeScene - 1)}
                  disabled={activeScene === 0}
                  aria-label="Previous process stage"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-white/45 text-[var(--plaster)] bg-transparent hover:border-[var(--citron)] hover:text-[var(--citron)] transition-colors"
                >
                  <ArrowLeft size={17} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToScene(activeScene + 1)}
                  disabled={activeScene === PROCESS_SCENES.length - 1}
                  aria-label="Next process stage"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-white/45 text-[var(--plaster)] bg-transparent hover:border-[var(--citron)] hover:text-[var(--citron)] transition-colors"
                >
                  <ArrowRight size={17} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
