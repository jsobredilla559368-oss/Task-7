import { useState } from 'react';
import { ArrowUpRight, CaretLeft, CaretRight } from '@phosphor-icons/react';
import { COMPARISON_PROJECTS, type ComparisonProject } from '../data/portfolio';

function WireframeBlueprintSvg({ project }: { project: ComparisonProject }) {
  const [note1, note2, note3] = project.wireframeNotes;

  return (
    <svg
      viewBox="0 0 960 620"
      className="w-full h-full block bg-[#0E1A17]"
      role="img"
      aria-label={`Architectural wireframe blueprint for ${project.title}`}
    >
      <defs>
        <pattern id={`grid-${project.id}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="rgba(244,245,240,0.07)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="960" height="620" fill="#0E1A17" />
      <rect width="960" height="620" fill={`url(#grid-${project.id})`} />

      {/* Header bar wireframe */}
      <rect
        x="28"
        y="24"
        width="904"
        height="54"
        rx="4"
        fill="rgba(244,245,240,0.04)"
        stroke="rgba(244,245,240,0.42)"
        strokeWidth="1.5"
      />
      <rect x="48" y="42" width="128" height="18" rx="2" fill="rgba(244,245,240,0.82)" />
      <rect x="330" y="46" width="52" height="10" rx="2" fill="rgba(184,203,195,0.45)" />
      <rect x="404" y="46" width="56" height="10" rx="2" fill="rgba(184,203,195,0.45)" />
      <rect x="482" y="46" width="48" height="10" rx="2" fill="rgba(184,203,195,0.45)" />
      <rect x="552" y="46" width="60" height="10" rx="2" fill="rgba(184,203,195,0.45)" />
      <rect x="786" y="36" width="126" height="30" rx="5" fill="#C9F31D" />

      {project.id === 'ridgeline' && (
        <>
          <polygon
            points="540,94 932,94 932,516 456,516"
            fill="rgba(244,245,240,0.06)"
            stroke="#C9F31D"
            strokeWidth="2"
          />
          <line x1="540" y1="94" x2="932" y2="516" stroke="rgba(244,245,240,0.16)" strokeWidth="1" />
          <line x1="932" y1="94" x2="456" y2="516" stroke="rgba(244,245,240,0.16)" strokeWidth="1" />
          <circle
            cx="852"
            cy="436"
            r="46"
            fill="none"
            stroke="rgba(244,245,240,0.68)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text
            x="852"
            y="440"
            textAnchor="middle"
            fill="#F4F5F0"
            fontSize="11"
            fontFamily="Azeret Mono, monospace"
          >
            SEAL
          </text>

          <rect x="48" y="138" width="150" height="12" rx="2" fill="rgba(201,243,29,0.85)" />
          <rect x="48" y="168" width="356" height="44" rx="3" fill="rgba(244,245,240,0.86)" />
          <rect x="48" y="224" width="320" height="44" rx="3" fill="rgba(244,245,240,0.86)" />
          <rect x="48" y="290" width="340" height="12" rx="2" fill="rgba(184,203,195,0.45)" />
          <rect x="48" y="312" width="290" height="12" rx="2" fill="rgba(184,203,195,0.45)" />

          <rect x="48" y="352" width="176" height="58" rx="6" fill="none" stroke="rgba(244,245,240,0.62)" strokeWidth="1.5" />
          <rect x="238" y="352" width="176" height="58" rx="6" fill="none" stroke="rgba(244,245,240,0.62)" strokeWidth="1.5" />

          <rect x="48" y="434" width="172" height="46" rx="5" fill="#C9F31D" />
          <line x1="242" y1="464" x2="380" y2="464" stroke="#F4F5F0" strokeWidth="1.5" />

          <rect
            x="28"
            y="532"
            width="904"
            height="64"
            rx="4"
            fill="rgba(244,245,240,0.08)"
            stroke="rgba(244,245,240,0.32)"
            strokeWidth="1.2"
          />
          {[254, 480, 706].map((x) => (
            <line key={x} x1={x} y1="544" x2={x} y2="584" stroke="rgba(244,245,240,0.25)" strokeWidth="1" />
          ))}
        </>
      )}

      {project.id === 'brightline' && (
        <>
          <rect x="48" y="138" width="320" height="44" rx="3" fill="rgba(244,245,240,0.86)" />
          <rect x="48" y="196" width="350" height="44" rx="3" fill="rgba(244,245,240,0.86)" />
          <rect x="48" y="254" width="210" height="44" rx="3" fill="rgba(244,245,240,0.86)" />
          <rect x="48" y="324" width="330" height="12" rx="2" fill="rgba(184,203,195,0.45)" />
          <rect x="48" y="346" width="290" height="12" rx="2" fill="rgba(184,203,195,0.45)" />
          <rect x="48" y="394" width="168" height="46" rx="23" fill="#C9F31D" />

          <rect x="468" y="114" width="446" height="416" rx="16" fill="rgba(244,245,240,0.06)" stroke="rgba(244,245,240,0.58)" strokeWidth="1.5" />
          <line x1="468" y1="114" x2="914" y2="530" stroke="rgba(244,245,240,0.14)" strokeWidth="1" />
          <circle cx="834" cy="482" r="18" fill="none" stroke="rgba(244,245,240,0.62)" strokeWidth="1.5" />
          <circle cx="878" cy="482" r="18" fill="none" stroke="rgba(244,245,240,0.62)" strokeWidth="1.5" />

          <path
            d="M 610 388 L 516 388 Q 498 388 498 406 L 498 548 Q 498 566 480 566 L 54 566"
            fill="none"
            stroke="#C9F31D"
            strokeWidth="2.2"
          />
          <circle cx="610" cy="388" r="7" fill="#C9F31D" />
          <circle cx="54" cy="566" r="6" fill="#F4F5F0" />
        </>
      )}

      {project.id === 'keelstone' && (
        <>
          <rect x="48" y="142" width="176" height="12" rx="2" fill="rgba(201,243,29,0.85)" />
          <rect x="48" y="172" width="340" height="42" rx="3" fill="rgba(244,245,240,0.86)" />
          <rect x="48" y="226" width="380" height="42" rx="3" fill="rgba(244,245,240,0.86)" />
          <rect x="48" y="294" width="330" height="12" rx="2" fill="rgba(184,203,195,0.45)" />
          <rect x="48" y="316" width="286" height="12" rx="2" fill="rgba(184,203,195,0.45)" />
          <rect x="48" y="366" width="168" height="46" rx="6" fill="#C9F31D" />

          <rect x="486" y="114" width="428" height="350" rx="14" fill="rgba(244,245,240,0.06)" stroke="rgba(244,245,240,0.52)" strokeWidth="1.5" />
          <line x1="486" y1="114" x2="914" y2="464" stroke="rgba(244,245,240,0.14)" strokeWidth="1" />

          <rect x="424" y="312" width="218" height="186" rx="10" fill="#08110E" stroke="#C9F31D" strokeWidth="2" />
          <rect x="444" y="336" width="110" height="12" rx="2" fill="#F4F5F0" />
          <line x1="444" y1="364" x2="622" y2="364" stroke="rgba(244,245,240,0.22)" strokeWidth="1" />
          {[390, 428, 466].map((y) => (
            <g key={y}>
              <rect x="444" y={y} width="76" height="10" rx="2" fill="rgba(184,203,195,0.62)" />
              <circle cx="556" cy={y + 5} r="4" fill="#C9F31D" />
              <rect x="568" y={y} width="52" height="10" rx="2" fill="rgba(244,245,240,0.75)" />
            </g>
          ))}
        </>
      )}

      {/* Architectural spec tags along bottom */}
      <g fontFamily="Azeret Mono, monospace" fontSize="11" fill="#F4F5F0">
        <rect x="48" y="556" width="206" height="26" rx="4" fill="rgba(8,17,14,0.88)" stroke="rgba(244,245,240,0.28)" />
        <text x="60" y="573">{note1.toUpperCase()}</text>
        <rect x="268" y="556" width="206" height="26" rx="4" fill="rgba(8,17,14,0.88)" stroke="rgba(244,245,240,0.28)" />
        <text x="280" y="573">{note2.toUpperCase()}</text>
        <rect x="488" y="556" width="216" height="26" rx="4" fill="rgba(8,17,14,0.88)" stroke="#C9F31D" />
        <text x="500" y="573" fill="#C9F31D">{note3.toUpperCase()}</text>
      </g>
    </svg>
  );
}

export function WireframeComparison() {
  const [activeId, setActiveId] = useState<ComparisonProject['id']>('ridgeline');
  const [splitPercent, setSplitPercent] = useState<number>(50);

  const project =
    COMPARISON_PROJECTS.find((item) => item.id === activeId) ?? COMPARISON_PROJECTS[0];

  const handleSelectProject = (id: ComparisonProject['id']) => {
    setActiveId(id);
    setSplitPercent(50);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16 items-center">
      {/* Left explanation & accessible controls */}
      <div>
        <h2 className="display-h2 text-[var(--ink)] m-0">Wireframe to live build.</h2>

        <div
          className="index-rail mt-6"
          role="group"
          aria-label="Choose a build to inspect wireframe versus live UI"
        >
          {COMPARISON_PROJECTS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === activeId}
              onClick={() => handleSelectProject(item.id)}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>

        <div className="mt-7" aria-live="polite">
          <h3 className="display-h3 text-[var(--ink)] m-0">{project.title}</h3>
          <p className="mt-2.5 text-[16px] leading-[1.58] text-[var(--sub)] max-w-[44ch] m-0">
            {project.summary}
          </p>
        </div>

        {/* WCAG 2.2 AA single-pointer preset buttons alongside drag/range slider */}
        <div className="mt-6">
          <p className="text-[13.5px] font-medium text-[var(--sub)] m-0">
            Drag the divider, use Left and Right arrow keys, or pick a view:
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {[
              { label: 'Wireframe', value: 100 },
              { label: '50 / 50 Split', value: 50 },
              { label: 'Live Build', value: 0 },
            ].map((preset) => {
              const isCurrent = Math.abs(splitPercent - preset.value) <= 3;
              return (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setSplitPercent(preset.value)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-[5px] border-[1.5px] text-[13.5px] font-bold transition-colors ${
                    isCurrent
                      ? 'bg-[var(--ink)] text-[var(--citron)] border-[var(--ink)]'
                      : 'bg-[var(--white)] text-[var(--ink)] border-[var(--border-card)] hover:border-[var(--ink)]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial text-[var(--ink)] hover:text-[var(--emerald)]"
          >
            <span>Open {project.shortLabel} live site</span>
            <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Right comparison frame (Obsidian border + accessible native range slider) */}
      <div>
        <div className="relative aspect-[1.55/1] rounded-[8px] overflow-hidden border-[1.5px] border-[var(--ink)] bg-[var(--ink)] select-none">
          <img
            src={project.image}
            width={project.width}
            height={project.height}
            loading="lazy"
            alt={`Live shipped build of ${project.title}`}
            className="absolute inset-0 w-full h-full object-cover object-top block"
          />

          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          >
            <WireframeBlueprintSvg project={project} />
          </div>

          <span className="pointer-events-none absolute top-3.5 left-3.5 px-2.5 py-1 rounded-[4px] bg-[var(--ink)]/92 text-[var(--citron)] font-[var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.08em]">
            Wireframe
          </span>
          <span className="pointer-events-none absolute top-3.5 right-3.5 px-2.5 py-1 rounded-[4px] bg-[var(--ink)]/92 text-[var(--plaster)] font-[var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.08em]">
            Live build
          </span>

          {/* Vertical seam & crisp Citron-accented grip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-[3px] bg-[var(--citron)] shadow-[0_0_12px_rgba(8,17,14,0.5)]"
            style={{ left: `calc(${splitPercent}% - 1.5px)` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[var(--ink)] text-[var(--citron)] border-2 border-[var(--citron)] shadow-[0_6px_18px_rgba(8,17,14,0.4)] flex items-center justify-center gap-0.5"
            style={{ left: `clamp(24px, ${splitPercent}%, calc(100% - 24px))` }}
          >
            <CaretLeft size={16} weight="bold" />
            <CaretRight size={16} weight="bold" />
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={splitPercent}
            onChange={(event) => setSplitPercent(Number(event.target.value))}
            aria-label={`Compare wireframe and live build for ${project.title}`}
            aria-valuetext={`${splitPercent}% wireframe, ${100 - splitPercent}% live build`}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize touch-pan-y m-0 z-10"
          />
        </div>

        {/* Plain-English architectural breakdown chips */}
        <ul className="mt-3 flex flex-wrap gap-2 list-none p-0 m-0">
          {project.wireframeNotes.map((note, idx) => (
            <li
              key={note}
              className="px-2.5 py-1 rounded-[4px] bg-[var(--ash)] border border-[var(--rule)] font-[var(--font-mono)] text-[11px] font-medium text-[var(--ink)]"
            >
              0{idx + 1} · {note}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
