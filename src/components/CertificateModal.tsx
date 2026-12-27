import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from '@phosphor-icons/react';
import type { Certification } from '../data/portfolio';

interface CertificateModalProps {
  certification: Certification | null;
  onClose: () => void;
}

export function CertificateModal({ certification, onClose }: CertificateModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certification) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [certification, onClose]);

  if (!certification) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-[#08110E]/92 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-[860px] rounded-[8px] border-[1.5px] border-[var(--ink)] bg-[var(--plaster)] text-[var(--ink)] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.5)]"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[var(--rule)]">
          <div>
            <h3 id="cert-modal-title" className="display-h3 text-[var(--ink)] m-0">
              {certification.title}
            </h3>
            <p className="font-[var(--font-mono)] text-[11.5px] text-[var(--sub)] mt-1 m-0">
              {certification.issuer} · {certification.date} · ID {certification.credentialId}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ash)] transition-colors shrink-0"
          >
            <X size={20} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:p-6 bg-[var(--ink)] flex items-center justify-center max-h-[70vh] overflow-auto">
          <img
            src={certification.image}
            width={certification.width}
            height={certification.height}
            alt={`${certification.title} certificate awarded by ${certification.issuer}`}
            className="max-h-[64vh] w-auto object-contain rounded-[4px] bg-white"
          />
        </div>

        <div className="px-5 py-4 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-3">
          <span className="text-[14px] text-[var(--sub)]">
            Press Escape or click outside to close.
          </span>
          <a
            href={certification.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-citron"
          >
            <span>Verify at Certiport</span>
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
