import { useEffect, useState } from 'react';

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

export function seg(progress: number, start: number, end: number): number {
  if (end === start) return progress >= end ? 1 : 0;
  return clamp((progress - start) / (end - start));
}

export function easeInOutCubic(t: number): number {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutCubic(t: number): number {
  const x = clamp(t);
  return 1 - Math.pow(1 - x, 3);
}

/**
 * Exponential frame-rate-independent smoothing from cinematic-scroll/craft.md + Mossline.
 * Follows scroll smoothly without hijacking native wheel physics.
 */
export function smoothFollow(current: number, target: number, dtMs: number, factor = 0.86): number {
  const next = current + (target - current) * (1 - Math.pow(factor, Math.min(64, dtMs) / 16.7));
  return Math.abs(target - next) < 0.00025 ? target : next;
}

export interface TimelineStop {
  scroll: number;
  story: number;
}

/**
 * Plateau-and-travel timeline mapping: flat while visitors read, brisk between beats.
 * Reverses deterministically when scrolling upward.
 */
export function mapPlateauTimeline(sp: number, stops: readonly TimelineStop[]): number {
  if (stops.length === 0) return sp;
  if (sp <= stops[0].scroll) return stops[0].story;
  const last = stops[stops.length - 1];
  if (sp >= last.scroll) return last.story;

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (sp >= a.scroll && sp <= b.scroll) {
      const local = seg(sp, a.scroll, b.scroll);
      return a.story + (b.story - a.story) * easeInOutCubic(local);
    }
  }
  return last.story;
}

export interface WordBlurTransform {
  opacity: number;
  translateY: number;
  blur: number;
}

/**
 * Reversible word-by-word optical blur choreography (adapted from Mossline).
 */
export function wordRevealTransform(
  inProgress: number,
  outProgress: number,
  wordIndex: number,
  wordCount: number,
): WordBlurTransform {
  const stagger = wordCount > 1 ? (wordIndex / (wordCount - 1)) * 0.34 : 0;
  const k = clamp((inProgress - stagger) / 0.66);
  const easedIn = easeOutCubic(k);
  const easedOut = easeInOutCubic(outProgress);
  return {
    opacity: easedIn * (1 - easedOut),
    translateY: (1 - easedIn) * 28 - easedOut * 44,
    blur: (1 - easedIn) * 10 + easedOut * 12,
  };
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}
