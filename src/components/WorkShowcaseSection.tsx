import { useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { PROJECTS, type PortfolioProject } from '../data/portfolio';
import { useReducedMotion } from '../lib/cinematicScroll';
import { WireframeComparison } from './WireframeComparison';

type FilterTab = 'featured' | 'fullstack' | 'all';

interface TiltCardProps {
  project: PortfolioProject;
  featuredLead?: boolean;
  disableTilt: boolean;
}

function ProjectCard({ project, featuredLead = false, disableTilt }: TiltCardProps) {
  const [tilt, setTilt] = useState<string>('');

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (disableTilt || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt(
      `perspective(1000px) rotateY(${(x * 4).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`,
    );
  };

  const handlePointerLeave = () => {
    if (tilt) setTilt('');
  };

  if (featuredLead) {
    return (
      <article
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={tilt ? { transform: tilt } : undefined}
        className="surface-dark group lg:col-span-2 rounded-[8px] overflow-hidden border-[1.5px] border-[var(--ink)] bg-[var(--ink)] text-[var(--plaster)] transition-transform duration-300 grid grid-cols-1 lg:grid-cols-[1.32fr_1fr]"
      >
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live website`}
          className="block overflow-hidden bg-[var(--chamber)] aspect-[16/10] lg:aspect-auto lg:h-full"
        >
          <img
            src={project.image}
            width={project.width}
            height={project.height}
            loading="lazy"
            alt={`${project.title} preview`}
            className="w-full h-full object-cover object-top block transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </a>

        <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <span className="font-[var(--font-mono)] text-[11.5px] tracking-[0.1em] uppercase text-[var(--citron)] tabular-num">
              {project.index} · {project.domain}
            </span>
            <h3 className="display-h3 text-[var(--plaster)] mt-2.5 m-0">{project.title}</h3>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[var(--dark-muted)] m-0">
              {project.description}
            </p>
          </div>

          <div className="pt-5 border-t border-white/18 flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="px-2.5 py-1 rounded-[4px] border border-white/22 bg-[var(--chamber)] text-[12px] font-medium text-[var(--plaster)]"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial text-[var(--citron)] hover:text-[var(--plaster)] text-[15px] shrink-0"
            >
              <span>Open live site</span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={tilt ? { transform: tilt } : undefined}
      className="group rounded-[8px] overflow-hidden border-[1.5px] border-[var(--border-card)] bg-[var(--white)] transition-[transform,border-color] duration-300 hover:border-[var(--ink)] flex flex-col"
    >
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} live website`}
        className="block overflow-hidden bg-[var(--ink)] aspect-[16/10] border-b border-[var(--rule)]"
      >
        <img
          src={project.image}
          width={project.width}
          height={project.height}
          loading="lazy"
          alt={`${project.title} preview`}
          className="w-full h-full object-cover object-top block transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </a>

      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
        <div>
          <span className="font-[var(--font-mono)] text-[11.5px] tracking-[0.1em] uppercase text-[var(--emerald)] font-medium tabular-num">
            {project.index} · {project.domain}
          </span>
          <h3 className="display-h3 text-[var(--ink)] mt-2 m-0">{project.title}</h3>
          <p className="mt-2.5 text-[15.5px] leading-[1.58] text-[var(--sub)] m-0">
            {project.description}
          </p>
        </div>

        <div className="pt-4 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="px-2.5 py-1 rounded-[4px] bg-[var(--plaster)] border border-[var(--rule)] text-[12px] font-semibold text-[var(--ink)]"
              >
                {tag}
              </li>
            ))}
          </ul>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial text-[var(--ink)] hover:text-[var(--emerald)] text-[15px] shrink-0"
          >
            <span>Open live site</span>
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function WorkShowcaseSection() {
  const [filter, setFilter] = useState<FilterTab>('featured');
  const reducedMotion = useReducedMotion();

  const filtered = PROJECTS.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  return (
    <section id="work" className="rising-sheet bg-[var(--plaster)] block-space">
      <div className="wrap">
        {/* Part 1: Wireframe-to-Live Comparison Inspector */}
        <WireframeComparison />

        {/* Hairline divider */}
        <hr className="my-16 lg:my-20 border-0 border-t border-[var(--rule)]" />

        {/* Part 2: Filterable Complete Project Catalog */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="display-h2 text-[var(--ink)] m-0">Selected projects.</h2>
            <p className="mt-2.5 text-[16.5px] text-[var(--sub)] max-w-[54ch] m-0">
              Recent Figma Sites builds lead the lineup. Switch to Full-Stack Apps to inspect
              React, TypeScript, and Laravel engineering work.
            </p>
          </div>

          <div
            className="index-rail self-start md:self-auto"
            role="group"
            aria-label="Filter projects"
          >
            {(
              [
                { id: 'featured', label: 'Featured Sites (3)' },
                { id: 'fullstack', label: 'Full-Stack Apps (4)' },
                { id: 'all', label: 'All Work (7)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={filter === tab.id}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project grid with resilient empty state fallback */}
        {filtered.length === 0 ? (
          <div className="mt-10 p-8 rounded-[8px] border border-[var(--ink)] bg-[var(--white)] text-center">
            <p className="text-[18px] font-bold text-[var(--ink)] m-0">
              No projects match this filter.
            </p>
            <button type="button" onClick={() => setFilter('all')} className="btn-obsidian mt-4">
              Show all projects
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6" aria-live="polite">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                featuredLead={filter === 'featured' && idx === 0}
                disableTilt={reducedMotion}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
