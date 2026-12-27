import { useState } from 'react';
import { ArrowRight, Check, EnvelopeSimple } from '@phosphor-icons/react';
import { PROFILE, type InquiryTopic } from '../data/portfolio';

type ProjectType = 'landing' | 'multipage' | 'fullstack';
type DesignState = 'ready' | 'needed';

interface ScopeResult {
  minDays: number;
  maxDays: number;
  deliverables: string[];
  summaryLine: string;
  inquiryTopic: InquiryTopic;
}

interface ScopeEstimatorSectionProps {
  onApplyScope: (topic: InquiryTopic, prefillNote: string) => void;
}

function computeScope(
  projectType: ProjectType,
  designState: DesignState,
  interactiveUi: boolean,
  needsBackend: boolean,
): ScopeResult {
  let minDays = projectType === 'landing' ? 3 : projectType === 'multipage' ? 7 : 14;
  let maxDays = projectType === 'landing' ? 5 : projectType === 'multipage' ? 12 : 24;

  const deliverables: string[] = [
    'Responsive mobile and desktop layout verified in Chrome',
    'Clean Git repository and Vercel deployment setup',
  ];

  if (designState === 'needed') {
    minDays += 2;
    maxDays += 4;
    deliverables.unshift('Wireframe structure and UI visual direction before build');
  } else {
    deliverables.unshift('Direct build from your provided Figma file or visual references');
  }

  if (interactiveUi) {
    minDays += 2;
    maxDays += 3;
    deliverables.push('Custom interactive sections (tabs, sliders, or scroll choreography)');
  }

  if (needsBackend || projectType === 'fullstack') {
    if (projectType !== 'fullstack') {
      minDays += 4;
      maxDays += 6;
    }
    deliverables.push('Laravel and PostgreSQL data model with admin workflows');
  }

  const typeLabel =
    projectType === 'landing'
      ? 'Landing page'
      : projectType === 'multipage'
        ? 'Multi-section website'
        : 'Full-stack web application';

  const summaryLine = `Scope estimate: ${typeLabel} (${
    designState === 'needed' ? 'including UI/UX design' : 'from existing design'
  }${interactiveUi ? ', custom interactive UI' : ''}${
    needsBackend || projectType === 'fullstack' ? ', backend/database' : ''
  }): typical window ${minDays} to ${maxDays} working days.`;

  return {
    minDays,
    maxDays,
    deliverables,
    summaryLine,
    inquiryTopic:
      projectType === 'fullstack' || needsBackend
        ? 'Full-stack web application'
        : 'Freelance website build',
  };
}

export function ScopeEstimatorSection({ onApplyScope }: ScopeEstimatorSectionProps) {
  const [projectType, setProjectType] = useState<ProjectType>('landing');
  const [designState, setDesignState] = useState<DesignState>('needed');
  const [interactiveUi, setInteractiveUi] = useState(true);
  const [needsBackend, setNeedsBackend] = useState(false);

  const result = computeScope(projectType, designState, interactiveUi, needsBackend);

  return (
    <section
      id="estimator"
      className="surface-dark bg-[var(--ink)] text-[var(--plaster)] block-space"
    >
      <div className="wrap grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-start">
        {/* Left: Direct Interactive Scope Controls (upgraded from collapsed accordion) */}
        <div>
          <h2 className="display-h2 text-[var(--plaster)] m-0">Planning a timeline?</h2>
          <p className="mt-3 text-[16.5px] leading-[1.56] text-[var(--dark-muted)] max-w-[46ch] m-0">
            Configure your build type and add-ons below to preview a realistic working-day window
            and deliverable checklist before sending your brief.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <p className="font-[var(--font-mono)] text-[11.5px] uppercase tracking-[0.1em] text-[var(--citron)] mb-2.5 m-0">
                01 · Project type
              </p>
              <div className="index-rail" role="group" aria-label="Select project type">
                {(
                  [
                    { id: 'landing', label: 'Landing page' },
                    { id: 'multipage', label: 'Business site' },
                    { id: 'fullstack', label: 'Full-stack app' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={projectType === item.id}
                    onClick={() => setProjectType(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-[var(--font-mono)] text-[11.5px] uppercase tracking-[0.1em] text-[var(--citron)] mb-2.5 m-0">
                02 · Design readiness
              </p>
              <div className="index-rail" role="group" aria-label="Select design readiness">
                {(
                  [
                    { id: 'needed', label: 'Need UI/UX design' },
                    { id: 'ready', label: 'Have Figma or refs' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={designState === item.id}
                    onClick={() => setDesignState(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <fieldset className="border-0 p-0 m-0">
              <legend className="font-[var(--font-mono)] text-[11.5px] uppercase tracking-[0.1em] text-[var(--citron)] mb-2.5">
                03 · Optional add-ons
              </legend>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                <label
                  htmlFor="est-interactive"
                  className="inline-flex items-center gap-2.5 min-h-[44px] text-[15px] text-[var(--plaster)]"
                >
                  <input
                    id="est-interactive"
                    type="checkbox"
                    checked={interactiveUi}
                    onChange={(event) => setInteractiveUi(event.target.checked)}
                    className="w-4 h-4 accent-[var(--citron)]"
                  />
                  <span>Interactive sections &amp; scroll UI</span>
                </label>
                <label
                  htmlFor="est-backend"
                  className="inline-flex items-center gap-2.5 min-h-[44px] text-[15px] text-[var(--plaster)]"
                >
                  <input
                    id="est-backend"
                    type="checkbox"
                    checked={needsBackend}
                    onChange={(event) => setNeedsBackend(event.target.checked)}
                    className="w-4 h-4 accent-[var(--citron)]"
                  />
                  <span>Laravel / PostgreSQL backend</span>
                </label>
              </div>
            </fieldset>
          </div>

          <div className="mt-7 pt-5 border-t border-white/15">
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Project scope question')}`}
              className="link-editorial text-[var(--plaster)] hover:text-[var(--citron)] text-[15px]"
            >
              <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
              <span>Email about custom project scope</span>
            </a>
          </div>
        </div>

        {/* Right: Live Architectural Scope Readout Panel */}
        <output
          aria-live="polite"
          className="block rounded-[8px] border border-white/25 bg-[var(--chamber)] p-6 sm:p-8"
        >
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/18">
            <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--dark-muted)]">
              LIVE TIMELINE ESTIMATE
            </span>
            <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.08em] text-[var(--citron)]">
              PLANNING RANGE ONLY
            </span>
          </div>

          <p className="mt-5 font-[var(--font-display)] text-[clamp(38px,4vw,52px)] font-extrabold leading-none text-[var(--citron)] tabular-num m-0">
            {result.minDays} to {result.maxDays} working days
          </p>
          <p className="mt-2.5 text-[14.5px] leading-[1.52] text-[var(--dark-muted)] m-0">
            Estimated working days from kickoff to verified launch. Final schedule is confirmed once
            we review your brief and content readiness.
          </p>

          <div className="mt-6 pt-5 border-t border-white/18">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--dark-muted)] mb-3 m-0">
              Included deliverables
            </p>
            <ul className="space-y-2.5 list-none p-0 m-0">
              {result.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-[1.48] text-[var(--plaster)]"
                >
                  <Check
                    size={17}
                    weight="bold"
                    aria-hidden="true"
                    className="shrink-0 mt-0.5 text-[var(--citron)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => onApplyScope(result.inquiryTopic, result.summaryLine)}
              className="btn-citron w-full"
            >
              <span>Use this scope in inquiry form</span>
              <ArrowRight size={17} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </output>
      </div>
    </section>
  );
}
