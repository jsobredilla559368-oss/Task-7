import { ArrowUpRight, EnvelopeSimple, MapPin, Plus } from '@phosphor-icons/react';
import { FAQS, PROFILE } from '../data/portfolio';

export function AvailabilityFaqSection() {
  const [emailUser, emailDomain] = PROFILE.email.split('@');

  return (
    <section id="faq" className="bg-[var(--plaster)] block-space">
      <div className="wrap grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-12 lg:gap-16 items-start">
        {/* Left: Framed Davao City availability plate */}
        <div className="rounded-[8px] bg-[var(--ash)] border border-[var(--rule)] p-6 sm:p-8">
          <h2 className="display-h2 text-[var(--ink)] m-0">{PROFILE.location}</h2>
          <p className="mt-3.5 text-[16px] leading-[1.6] text-[var(--sub)] max-w-[40ch] m-0">
            Working remotely with freelance clients and engineering teams worldwide from{' '}
            {PROFILE.timezone}, and available locally in Davao City for full-time or contract roles.
          </p>

          <div className="mt-6 pt-5 border-t border-[var(--rule)] space-y-2.5">
            <div className="flex items-center gap-2.5 text-[15px] font-semibold text-[var(--ink)]">
              <MapPin size={18} weight="bold" aria-hidden="true" className="shrink-0 text-[var(--emerald)]" />
              <span>{PROFILE.education}</span>
            </div>
            <p className="font-[var(--font-mono)] text-[11.5px] tracking-[0.08em] uppercase text-[var(--sub)] tabular-num m-0">
              COORDINATES: {PROFILE.coordinates}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-[var(--rule)] flex flex-col items-start gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-editorial text-[var(--ink)] hover:text-[var(--emerald)] break-words text-[15.5px]"
            >
              <EnvelopeSimple size={18} weight="bold" aria-hidden="true" className="shrink-0" />
              <span>
                {emailUser}
                <wbr />@{emailDomain}
              </span>
            </a>

            <div className="flex flex-wrap gap-6 mt-1">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[var(--ink)] hover:text-[var(--emerald)] text-[15px]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[var(--ink)] hover:text-[var(--emerald)] text-[15px]"
              >
                <span>GitHub</span>
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Numbered Genuine Hiring & Freelance FAQ Accordion */}
        <div>
          <h2 className="display-h3 text-[var(--ink)] text-[clamp(30px,3vw,42px)] m-0">
            Frequently asked questions
          </h2>

          <div className="mt-6 border-t border-b border-[var(--ink)] divide-y divide-[var(--rule)]">
            {FAQS.map((faq, idx) => (
              <details key={faq.id}>
                <summary className="min-h-[62px] py-4 flex items-center justify-between gap-4 text-[17.5px] font-bold leading-[1.35] text-[var(--ink)]">
                  <span className="flex items-baseline gap-3.5">
                    <span className="font-[var(--font-mono)] text-[11.5px] font-semibold text-[var(--emerald)] tabular-num shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-[var(--font-display)] text-[20px] font-bold">
                      {faq.question}
                    </span>
                  </span>
                  <Plus
                    size={20}
                    weight="bold"
                    aria-hidden="true"
                    className="details-plus shrink-0 text-[var(--ink)]"
                  />
                </summary>
                <p className="pb-5 pl-8 pr-6 text-[15.5px] leading-[1.6] text-[var(--sub)] m-0">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
