import { useRef, useState } from 'react';
import { ArrowUpRight, MagnifyingGlassPlus } from '@phosphor-icons/react';
import { CERTIFICATIONS, CLIENT_WEBSITES, type Certification } from '../data/portfolio';
import { CertificateModal } from './CertificateModal';

export function CredentialsSection() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenCert = (cert: Certification, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setSelectedCert(cert);
  };

  const handleCloseCert = () => {
    setSelectedCert(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  return (
    <section id="credentials" className="bg-[var(--ash)] block-space">
      <div className="wrap">
        {/* Shipped Client Websites: Horizontal Exhibition Index Ledger (varies rhythm sharply!) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="display-h2 text-[var(--ink)] m-0">Shipped client work.</h2>
            <p className="mt-2.5 text-[16.5px] leading-[1.56] text-[var(--sub)] max-w-[54ch] m-0">
              Live freelance portfolios and blogs delivered for real clients. Every site is linked
              directly for verification.
            </p>
          </div>
          <span className="font-[var(--font-mono)] text-[11.5px] uppercase tracking-[0.1em] text-[var(--emerald)] font-semibold">
            03 LIVE CLIENT URLS
          </span>
        </div>

        <div className="mt-8 border-t border-b border-[var(--ink)] divide-y divide-[var(--rule)]">
          {CLIENT_WEBSITES.map((client) => (
            <article
              key={client.id}
              className="group py-6 px-3 -mx-3 rounded-[6px] hover:bg-[var(--plaster)] transition-colors grid grid-cols-1 md:grid-cols-[120px_220px_1fr_auto] gap-4 md:gap-6 items-center"
            >
              <span className="font-[var(--font-mono)] text-[11.5px] font-semibold tracking-[0.1em] uppercase text-[var(--emerald)] tabular-num">
                {client.index}
              </span>

              <div>
                <h3 className="display-h3 text-[var(--ink)] m-0">{client.client}</h3>
                <p className="text-[13.5px] font-semibold text-[var(--sub)] mt-1 m-0">
                  {client.type}
                </p>
              </div>

              <p className="text-[15.5px] leading-[1.56] text-[var(--sub)] m-0 max-w-[52ch]">
                {client.description}
              </p>

              <a
                href={client.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[5px] border-[1.5px] border-[var(--ink)] text-[14.5px] font-bold text-[var(--ink)] bg-transparent group-hover:bg-[var(--ink)] group-hover:text-[var(--citron)] transition-colors shrink-0 self-start md:self-center no-underline"
              >
                <span>Visit site</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        {/* Verified Certiport Certifications */}
        <div className="mt-16 lg:mt-20">
          <div>
            <h2 className="display-h2 text-[var(--ink)] m-0">Verified certifications.</h2>
            <p className="mt-2.5 text-[16.5px] text-[var(--sub)] max-w-[56ch] m-0">
              Official Information Technology Specialist credentials awarded by Certiport and
              Pearson VUE, each verifiable by ID.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="rounded-[8px] border-[1.5px] border-[var(--ink)] bg-[var(--white)] overflow-hidden grid grid-cols-1 sm:grid-cols-[204px_1fr]"
              >
                <button
                  type="button"
                  onClick={(event) => handleOpenCert(cert, event.currentTarget)}
                  aria-label={`Inspect ${cert.title} certificate full size`}
                  className="group relative bg-[var(--ink)] p-4 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-[var(--ink)] min-h-[196px]"
                >
                  <img
                    src={cert.image}
                    width={cert.width}
                    height={cert.height}
                    loading="lazy"
                    alt={`${cert.title} certificate thumbnail`}
                    className="w-full h-[156px] object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-[var(--citron)] text-[var(--ink-deep)] font-[var(--font-mono)] text-[11px] font-semibold uppercase">
                    <MagnifyingGlassPlus size={13} weight="bold" aria-hidden="true" />
                    <span>Zoom</span>
                  </span>
                </button>

                <div className="p-6 flex flex-col justify-between gap-4">
                  <div>
                    <p className="font-[var(--font-mono)] text-[11px] tracking-[0.08em] uppercase text-[var(--emerald)] font-semibold m-0">
                      {cert.issuer} · {cert.date}
                    </p>
                    <h3 className="display-h3 text-[var(--ink)] mt-2 m-0">{cert.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.58] text-[var(--sub)] m-0">
                      {cert.description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-3">
                    <span className="font-[var(--font-mono)] text-[11.5px] text-[var(--ink)] bg-[var(--plaster)] px-2.5 py-1 rounded-[4px] border border-[var(--rule)] tabular-num">
                      ID: {cert.credentialId}
                    </span>
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-editorial text-[var(--ink)] hover:text-[var(--emerald)] text-[14.5px]"
                    >
                      <span>Verify credential</span>
                      <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <CertificateModal certification={selectedCert} onClose={handleCloseCert} />
    </section>
  );
}
