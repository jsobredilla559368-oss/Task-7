import { ASSURANCES } from '../data/portfolio';

const LEDGER_CODES = ['01 · DEGREE', '02 · VERIFIED', '03 · SHIPPED', '04 · TIMEZONE'] as const;

export function AssuranceStrip() {
  return (
    <aside
      aria-label="Verified credentials and availability summary"
      className="surface-dark bg-[var(--ink)] text-[var(--plaster)] border-t border-b border-white/15 py-7 sm:py-8"
    >
      <div className="wrap">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0 m-0 p-0 list-none">
          {ASSURANCES.map((item, index) => (
            <li
              key={item.title}
              className={`${
                index > 0 ? 'lg:border-l lg:border-white/20 lg:pl-7' : ''
              } ${index < ASSURANCES.length - 1 ? 'lg:pr-6' : ''}`}
            >
              <span className="block font-[var(--font-mono)] text-[11px] tracking-[0.1em] uppercase text-[var(--citron)] tabular-num">
                {LEDGER_CODES[index]}
              </span>
              <p className="font-[var(--font-display)] font-bold text-[clamp(19px,1.5vw,23px)] leading-[1.2] tracking-[-0.015em] text-[var(--plaster)] mt-1.5 m-0">
                {item.title}
              </p>
              <p className="text-[14px] leading-[1.42] text-[var(--dark-muted)] mt-1 m-0">
                {item.sub}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
