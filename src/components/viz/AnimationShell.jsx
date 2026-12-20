import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useVizT } from './vizI18n';

// Shared shell for the Visual Lab step animations (redesign slice 3,
// 42U benchmark). The 17 animations used to copy-paste this state,
// autoplay timer, note card and transport row, and the copies drifted:
// no Prev/Next, Play at the last step was a dead end, and the lane
// animations repeated the current step's badge in every lane. The
// visuals stay per-animation; everything around them lives here once.
//
// Manual navigation (Prev/Next/dots) pauses autoplay so the learner
// can read; Play at the last step restarts instead of doing nothing.

export function useAnimationShell(steps, interval = 2400, deps = []) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = steps.length;
  const atStart = step <= 0;
  const atEnd = step >= total - 1;

  useEffect(() => {
    if (!playing || step >= total - 1) return undefined;
    const t = setTimeout(() => setStep((s) => Math.min(s + 1, total - 1)), interval);
    return () => clearTimeout(t);
    // deps lets scenario animations restart the timer when the scenario
    // changes, exactly as their copy-pasted effects did.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, playing, total, interval, ...deps]);

  const goTo = useCallback((i) => {
    setStep(Math.max(0, Math.min(i, total - 1)));
    setPlaying(false);
  }, [total]);
  const prev = useCallback(() => goTo(step - 1), [goTo, step]);
  const next = useCallback(() => goTo(step + 1), [goTo, step]);
  const reset = useCallback(() => { setStep(0); setPlaying(false); }, []);
  const toggle = useCallback(() => {
    if (atEnd) { setStep(0); setPlaying(true); return; }
    setPlaying((p) => !p);
  }, [atEnd]);

  return {
    step, setStep, playing, setPlaying, total, atStart, atEnd,
    current: steps[step], goTo, prev, next, reset, toggle,
  };
}

// The step readout under the stage: label (+ badge chip when the step
// carries one, so steps beyond the lane count still name their layer),
// note, and any extra explanation as children. aria-live announces
// step changes without stealing focus.
export function AnimationNote({ label, note, badge, children }) {
  const tr = useVizT();
  return (
    <div className="mt-4 rounded-lg glass-1 px-4 py-3 text-sm" aria-live="polite">
      <p className="flex flex-wrap items-center gap-2 font-semibold text-ink-1">
        {label ? tr(label) : null}
        {badge ? (
          <span className="rounded-full border border-black/10 bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-ink-2">{tr(badge)}</span>
        ) : null}
      </p>
      {note ? <p className="text-ink-3">{tr(note)}</p> : null}
      {children}
    </div>
  );
}

// Prev / Play-Pause / Next / Restart + step dots + counter. Every
// target is at least 44px tall; the row wraps on a phone instead of
// scrolling sideways. `children` renders at the right (e.g. the
// firewall's mode labels).
export function AnimationTransport({ shell, accent = 'bg-blue-400', children }) {
  const tr = useVizT();
  const { step, total, playing, atStart, atEnd } = shell;
  const running = playing && !atEnd;
  const btn = 'inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40';
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <button type="button" onClick={shell.prev} disabled={atStart} aria-label={tr('Previous step')} className={`${btn} border border-black/10 text-ink-2 hover:bg-slate-100`}>
        <ChevronLeft size={16} aria-hidden="true" />
        <span className="hidden sm:inline">{tr('Previous step')}</span>
      </button>
      <button type="button" onClick={shell.toggle} className={`${btn} bg-slate-100 px-4 text-ink-1 hover:bg-slate-200`}>
        {running ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        {running ? tr('Pause') : tr('Play')}
      </button>
      <button type="button" onClick={shell.next} disabled={atEnd} aria-label={tr('Next step')} className={`${btn} border border-black/10 text-ink-2 hover:bg-slate-100`}>
        <span className="hidden sm:inline">{tr('Next step')}</span>
        <ChevronRight size={16} aria-hidden="true" />
      </button>
      <button type="button" onClick={shell.reset} className={`${btn} border border-black/10 text-ink-2 hover:bg-slate-100`}>
        <RotateCcw size={15} aria-hidden="true" /> {tr('Restart')}
      </button>
      <span className="text-[11px] text-ink-3">{tr('Step {n} / {total}', { n: step + 1, total })}</span>
      <div className="ml-auto flex flex-wrap items-center gap-1">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => shell.goTo(i)}
            aria-label={tr('Go to step {n}', { n: i + 1 })}
            aria-current={i === step ? 'step' : undefined}
            className="flex min-h-11 items-center px-1"
          >
            <span className={`block h-1.5 rounded-full transition-all duration-200 ${i === step ? `w-6 ${accent}` : 'w-1.5 bg-slate-200'}`} />
          </button>
        ))}
        {children}
      </div>
    </div>
  );
}

const stepLabel = (s) => s.label || s.phase || s.badge || '';
const stepNote = (s) => s.note || s.explain || '';

// Collapsed brief / exercises / debrief below the transport, derived
// from the animation's own step data (the animations carry no separate
// brief text): the brief lists the steps in order, the exercises turn
// the transport into a predict-and-check loop, and the debrief lands
// on the final step. Collapsed by default, like the simulators.
export function AnimationSections({ steps }) {
  const tr = useVizT();
  if (!steps?.length) return null;
  const last = steps[steps.length - 1];
  const section = 'mt-3 rounded-xl glass-1 px-4 py-1';
  const summary = 'cursor-pointer flex min-h-11 items-center text-base font-bold text-ink-1';
  return (
    <div>
      <details className={section}>
        <summary className={summary}>{tr('Lab brief')}</summary>
        <div className="pb-4 text-sm leading-relaxed text-ink-2">
          <p>{tr('This animation walks through {n} steps, in order:', { n: steps.length })}</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            {steps.map((s, i) => <li key={i}>{tr(stepLabel(s))}</li>)}
          </ol>
        </div>
      </details>
      <details className={section}>
        <summary className={summary}>{tr('Exercises')}</summary>
        <ul className="list-disc space-y-1.5 pb-4 pl-5 text-sm leading-relaxed text-ink-2">
          <li>{tr('Pause on a step and predict what happens next before pressing Next step.')}</li>
          <li>{tr('Step back with Previous step and name what changed between the two steps.')}</li>
        </ul>
      </details>
      <details className={section}>
        <summary className={summary}>{tr('Debrief — what you should have seen')}</summary>
        <div className="pb-4 text-sm leading-relaxed text-ink-2">
          <p className="font-semibold text-ink-1">{tr(stepLabel(last))}</p>
          {stepNote(last) ? <p className="mt-1">{tr(stepNote(last))}</p> : null}
        </div>
      </details>
    </div>
  );
}

// Lane stage for the cloud/database animations. Each lane shows its
// OWN step's badge and label — the copy-pasted version rendered the
// current step's badge in every visible lane, so all five lanes read
// the same thing. Lanes fill as the animation advances; the active
// lane is ringed. Steps past the lane count (security, monitoring)
// keep every lane filled and are named by the note card's badge chip.
export function AnimationLanes({ lanes, steps, step }) {
  const tr = useVizT();
  const visibleCount = Math.min(step + 1, lanes.length);
  const active = Math.min(step, lanes.length - 1);
  return (
    <div className="relative h-64 overflow-hidden rounded-xl border border-black/10 bg-gradient-to-b from-white to-violet-50 sm:h-72">
      <div className="absolute inset-y-0 left-0 right-0 flex items-stretch">
        {lanes.map((lane, idx) => {
          const own = steps[idx];
          return (
            <div key={lane} className="relative h-full w-1/5 border-r border-black/5 last:border-none">
              <div className="absolute inset-x-0 top-2 px-0.5 text-center text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr(lane)}</div>
              {idx < visibleCount && own && (
                <div className={`absolute inset-x-1.5 bottom-3 rounded-lg border px-2 py-2 transition duration-200 ${idx === active ? 'border-black/30 bg-slate-200' : 'border-black/15 bg-white/70'}`}>
                  <p className="text-[11px] font-bold leading-snug text-ink-1">{tr(own.badge)}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-ink-3">{tr(own.label)}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="absolute left-1/2 top-9 -translate-x-1/2 text-[11px] text-ink-3">
        {tr('Step {n} / {total}', { n: step + 1, total: steps.length })}
      </div>
    </div>
  );
}
