import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, EnvelopeSimple } from '@phosphor-icons/react';
import { PROFILE, type InquiryTopic } from '../data/portfolio';

interface InquirySectionProps {
  selectedTopic: InquiryTopic;
  prefillNote: string;
  focusTrigger: number;
}

interface FormErrors {
  name?: string;
  email?: string;
  details?: string;
}

const TOPICS: InquiryTopic[] = [
  'Freelance website build',
  'Full-time developer role',
  'Full-stack web application',
  'UI redesign or consultation',
];

export function InquirySection({
  selectedTopic,
  prefillNote,
  focusTrigger,
}: InquirySectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<InquiryTopic>(selectedTopic);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [previewReady, setPreviewReady] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [emailCopyStatus, setEmailCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const detailsInputRef = useRef<HTMLTextAreaElement>(null);

  const [emailUser, emailDomain] = PROFILE.email.split('@');

  useEffect(() => {
    setTopic(selectedTopic);
    setPreviewReady(false);
  }, [selectedTopic]);

  useEffect(() => {
    if (!prefillNote) return;
    setDetails((prev) => (prev.includes(prefillNote) ? prev : prefillNote));
    setPreviewReady(false);
  }, [prefillNote]);

  useEffect(() => {
    if (focusTrigger === 0) return;
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 420);
    return () => window.clearTimeout(timer);
  }, [focusTrigger]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Enter your name so I know who to reply to.';
    if (!email.trim()) {
      next.email = 'Enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address (for example, name@domain.com).';
    }
    if (details.trim().length < 10) {
      next.details =
        'Add a short summary of your project, timeline, or role (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameInputRef.current?.focus();
      else if (nextErrors.email) emailInputRef.current?.focus();
      else if (nextErrors.details) detailsInputRef.current?.focus();
      return;
    }

    setCopyStatus('idle');
    setPreviewReady(true);
  };

  const composedSubject = `${topic} from ${name.trim()}`;
  const composedBody = [
    `Hi Isaac,`,
    ``,
    `Inquiry type: ${topic}`,
    `Name: ${name.trim()}`,
    `Reply email: ${email.trim()}`,
    ``,
    `Details:`,
    details.trim(),
  ].join('\n');

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    composedSubject,
  )}&body=${encodeURIComponent(composedBody)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(`${composedSubject}\n\n${composedBody}`);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2800);
    } catch {
      setCopyStatus('error');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopyStatus('copied');
      window.setTimeout(() => setEmailCopyStatus('idle'), 2600);
    } catch {
      setEmailCopyStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="surface-dark bg-[var(--ink)] text-[var(--plaster)] border-t-4 border-[var(--citron)] block-space"
    >
      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left: Direct contact details */}
        <div>
          <h2 className="display-h2 text-[var(--plaster)] m-0">Let&apos;s build it.</h2>
          <p className="mt-4 text-[17px] leading-[1.58] text-[var(--dark-muted)] max-w-[44ch] m-0">
            Tell me what you need built or share a role you are hiring for. I will review your
            details and reply with clear next steps.
          </p>

          <div className="mt-8 pt-6 border-t border-white/18">
            <p className="font-[var(--font-mono)] text-[11.5px] uppercase tracking-[0.1em] text-[var(--citron)] m-0">
              Direct email
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-2 inline-block font-[var(--font-display)] font-bold text-[clamp(18px,2.2vw,30px)] leading-[1.25] tracking-[-0.02em] text-[var(--plaster)] hover:text-[var(--citron)] transition-colors break-words"
            >
              {emailUser}
              <wbr />@{emailDomain}
            </a>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] border border-white/40 text-[14.5px] font-bold text-[var(--plaster)] hover:border-[var(--citron)] hover:text-[var(--citron)] transition-colors"
              >
                {emailCopyStatus === 'copied' ? (
                  <>
                    <Check size={17} weight="bold" aria-hidden="true" className="text-[var(--citron)]" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={17} weight="bold" aria-hidden="true" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[var(--plaster)] hover:text-[var(--citron)] text-[15.5px]"
              >
                <span>View resume</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
            {emailCopyStatus === 'error' && (
              <p className="mt-2 text-[14px] text-[var(--citron)] m-0" role="status">
                Clipboard access was blocked. Copy the email address directly above.
              </p>
            )}
          </div>
        </div>

        {/* Right: Cool Gallery Plaster 2-Step Inquiry Composer */}
        <div className="rounded-[8px] bg-[var(--plaster)] text-[var(--ink)] p-6 sm:p-9 border border-white/15">
          {!previewReady ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-5">
                <div>
                  <label htmlFor="inq-name" className="block text-[15px] font-bold text-[var(--ink)] mb-1.5">
                    Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="inq-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'inq-name-err' : undefined}
                    className={`w-full min-h-[48px] px-3.5 rounded-[5px] bg-white text-[16px] text-[var(--ink)] ${
                      errors.name
                        ? 'border-2 border-[var(--error-ink)]'
                        : 'border border-[var(--border-input)]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="inq-name-err"
                      role="alert"
                      className="mt-1.5 text-[13.5px] font-bold text-[var(--error-ink)] m-0"
                    >
                      ! {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-email" className="block text-[15px] font-bold text-[var(--ink)] mb-1.5">
                    Email
                  </label>
                  <input
                    ref={emailInputRef}
                    id="inq-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'inq-email-err' : undefined}
                    className={`w-full min-h-[48px] px-3.5 rounded-[5px] bg-white text-[16px] text-[var(--ink)] ${
                      errors.email
                        ? 'border-2 border-[var(--error-ink)]'
                        : 'border border-[var(--border-input)]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="inq-email-err"
                      role="alert"
                      className="mt-1.5 text-[13.5px] font-bold text-[var(--error-ink)] m-0"
                    >
                      ! {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-topic" className="block text-[15px] font-bold text-[var(--ink)] mb-1.5">
                    Inquiry type
                  </label>
                  <select
                    id="inq-topic"
                    value={topic}
                    onChange={(event) => setTopic(event.target.value as InquiryTopic)}
                    className="w-full min-h-[48px] px-3.5 rounded-[5px] bg-white text-[16px] text-[var(--ink)] border border-[var(--border-input)]"
                  >
                    {TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-details" className="block text-[15px] font-bold text-[var(--ink)] mb-1.5">
                    Project or role details
                  </label>
                  <textarea
                    ref={detailsInputRef}
                    id="inq-details"
                    rows={4}
                    placeholder="Share your website goals, target timeline, or the role you are hiring for..."
                    value={details}
                    onChange={(event) => {
                      setDetails(event.target.value);
                      if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                    }}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'inq-details-err' : undefined}
                    className={`w-full p-3.5 rounded-[5px] bg-white text-[16px] text-[var(--ink)] resize-y ${
                      errors.details
                        ? 'border-2 border-[var(--error-ink)]'
                        : 'border border-[var(--border-input)]'
                    }`}
                  />
                  {errors.details && (
                    <p
                      id="inq-details-err"
                      role="alert"
                      className="mt-1.5 text-[13.5px] font-bold text-[var(--error-ink)] m-0"
                    >
                      ! {errors.details}
                    </p>
                  )}
                </div>

                <button type="submit" className="btn-citron w-full min-h-[54px] text-[16.5px]">
                  Review my inquiry
                </button>

                <p className="text-[13px] leading-[1.45] text-[var(--sub)] m-0">
                  Preview your formatted brief before sending. Nothing is stored on a third-party
                  server.
                </p>
              </div>
            </form>
          ) : (
            <div aria-live="polite">
              <h3 className="display-h3 text-[var(--ink)] m-0">Your inquiry is ready.</h3>
              <p className="mt-2 text-[15px] text-[var(--sub)] m-0">
                Open your email app with everything prefilled, or copy the brief to paste anywhere.
              </p>

              <pre className="mt-5 p-4 rounded-[6px] bg-[var(--ash)] border border-[var(--border-card)] text-[14px] leading-[1.55] font-[var(--font-sans)] whitespace-pre-wrap break-words text-[var(--ink)] m-0">
                {composedBody}
              </pre>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <a href={mailtoHref} className="btn-citron flex-1">
                  <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
                  <span>Open in email app</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[6px] border-[1.5px] border-[var(--ink)] text-[15px] font-bold text-[var(--ink)] bg-transparent hover:bg-[var(--ash)] transition-colors"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check size={17} weight="bold" aria-hidden="true" />
                      <span>Brief copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={17} weight="bold" aria-hidden="true" />
                      <span>Copy brief</span>
                    </>
                  )}
                </button>
              </div>

              {copyStatus === 'error' && (
                <p className="mt-2.5 text-[13.5px] font-bold text-[var(--error-ink)] m-0" role="status">
                  Clipboard permission was blocked. Select and copy the text box above directly.
                </p>
              )}

              <button
                type="button"
                onClick={() => setPreviewReady(false)}
                className="mt-4 link-editorial text-[var(--ink)] hover:text-[var(--emerald)] text-[14.5px]"
              >
                Edit details
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
