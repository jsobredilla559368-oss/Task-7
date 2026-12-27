import { useState } from 'react';
import { Browser, Database } from '@phosphor-icons/react';
import { CAPABILITY_TRACKS, STACK_GROUPS, type InquiryTopic } from '../data/portfolio';

interface CapabilitiesSectionProps {
  onSelectTrackCta: (topic: InquiryTopic) => void;
}

export function CapabilitiesSection({ onSelectTrackCta }: CapabilitiesSectionProps) {
  const [activeId, setActiveId] = useState<'frontend' | 'fullstack'>('frontend');
  const activeTrack =
    CAPABILITY_TRACKS.find((track) => track.id === activeId) ?? CAPABILITY_TRACKS[0];

  return (
    <section id="capabilities" className="bg-[var(--ash)] block-space">
      <div className="wrap">
        {/* Heading + unified active indicator rail */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[58ch]">
            <h2 className="display-h2 text-[var(--ink)] m-0">What I build.</h2>
            <p className="mt-3 text-[16.5px] leading-[1.56] text-[var(--sub)] m-0">
              Switch between frontend craft and full-stack engineering to inspect how each
              engagement is scoped, built, and verified.
            </p>
          </div>

          <div
            className="index-rail self-start md:self-auto"
            role="group"
            aria-label="Capability tracks"
          >
            {CAPABILITY_TRACKS.map((track) => {
              const Icon = track.id === 'frontend' ? Browser : Database;
              const isSelected = track.id === activeId;
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveId(track.id)}
                >
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-[2px] transition-colors ${
                      isSelected ? 'bg-[var(--citron)]' : 'bg-[var(--border-card)]'
                    }`}
                  />
                  <Icon size={17} weight={isSelected ? 'fill' : 'regular'} aria-hidden="true" />
                  <span>{track.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-col dossier: Left numbered breakdown / Right obsidian specimen plate */}
        <div
          className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-14 items-start"
          aria-live="polite"
        >
          <div>
            <h3 className="display-h3 text-[var(--ink)] m-0">{activeTrack.headline}</h3>
            <p className="mt-2.5 text-[16.5px] leading-[1.58] text-[var(--sub)] max-w-[56ch] m-0">
              {activeTrack.summary}
            </p>

            <dl className="mt-7 m-0 divide-y divide-[var(--rule)] border-t border-b border-[var(--ink)]">
              {activeTrack.items.map((item, idx) => (
                <div
                  key={item.title}
                  className="py-5 grid grid-cols-[36px_1fr] gap-4 items-start"
                >
                  <span className="font-[var(--font-mono)] text-[12px] font-semibold text-[var(--emerald)] pt-1 tabular-num">
                    0{idx + 1}
                  </span>
                  <div>
                    <dt className="font-[var(--font-display)] text-[21px] font-bold leading-[1.22] text-[var(--ink)]">
                      {item.title}
                    </dt>
                    <dd className="m-0 mt-1.5 text-[15.5px] leading-[1.58] text-[var(--sub)]">
                      {item.detail}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onSelectTrackCta(activeTrack.inquiryTopic)}
                className="btn-obsidian"
              >
                {activeTrack.ctaLabel}
              </button>
              <a
                href="#work"
                className="link-editorial text-[var(--ink)] hover:text-[var(--emerald)]"
              >
                Browse live work
              </a>
            </div>
          </div>

          {/* Right: Obsidian-framed live specimen plate (no chamfer copy) */}
          <div className="rounded-[8px] bg-[var(--ink)] text-[var(--plaster)] p-3 border border-[var(--ink)]">
            <div className="relative rounded-[4px] overflow-hidden bg-[var(--chamber)] aspect-[16/10]">
              <img
                src={activeTrack.previewImage}
                width={1425}
                height={900}
                loading="lazy"
                alt={activeTrack.previewAlt}
                className="w-full h-full object-cover object-top block"
              />
            </div>
            <div className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2">
              <span className="font-[var(--font-mono)] text-[11px] tracking-[0.08em] uppercase text-[var(--citron)]">
                SPECIMEN · {activeTrack.label}
              </span>
              <span className="text-[13px] text-[var(--dark-muted)]">
                {activeTrack.previewCaption}
              </span>
            </div>
          </div>
        </div>

        {/* Clean verified stack ledger */}
        <div className="mt-16 pt-10 border-t border-[var(--rule)] grid grid-cols-1 md:grid-cols-3 gap-8">
          {STACK_GROUPS.map((group) => (
            <div key={group.label}>
              <h3 className="font-[var(--font-mono)] text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--emerald)] m-0">
                {group.label}
              </h3>
              <ul className="mt-3.5 flex flex-wrap gap-2 list-none p-0 m-0">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1.5 rounded-[4px] border border-[var(--border-card)] bg-[var(--plaster)] text-[13.5px] font-semibold text-[var(--ink)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
