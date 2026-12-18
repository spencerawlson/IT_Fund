import React from 'react';
import { Check, Lock } from 'lucide-react';
import { Card } from '@/components/ui-glass';
import { useLanguage } from '@/i18n/LanguageContext';

// 2D evidence/decision board for lab-optional missions (CISSP Phase 2:
// Access After the Transfer, Restore Before You Sign Off). The learner
// inspects every evidence card first; decisions unlock only then — the
// server enforces the same gate (make_decision returns missing_evidence),
// this component just makes the state visible and thumb-friendly: one
// column on a phone, two on wider screens, no horizontal scroll.
//
// Board content (evidence, prompts, options) is mission content served by
// the entitled API in English first; the chrome around it localizes via
// the catalogue, and an explicit note says the mission itself is in
// English with FR/ES to follow — never labelled as translated.
export default function DecisionBoard({
  board,
  evidenceInspected = [],
  decisions = {},
  objectives = [],
  onInspectEvidence,
  onMakeDecision,
  busy = false,
  language = 'en',
  translationsPending = [],
}) {
  const { t, lang } = useLanguage();
  if (!board) return null;
  const evidence = board.evidence || [];
  const decisionList = board.decisions || [];
  const allInspected = evidence.every((e) => evidenceInspected.includes(e.id));
  const decisionsObjective = objectives.find((o) => o.id === 'decisions');

  return (
    <div className="flex min-w-0 flex-col gap-4">
      {lang !== language && translationsPending.includes(lang) && (
        <p className="rounded-control border border-black/10 bg-white/70 px-3 py-2 text-small text-ink-2" role="note">
          {t('mission.englishFirstNote')}
        </p>
      )}

      <Card level={2}>
        <h2 className="text-heading text-ink-1">{t('mission.boardEvidenceTitle')}</h2>
        <p className="mt-1 text-small text-ink-2">{t('mission.boardEvidenceBody')}</p>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {evidence.map((card) => {
            const inspected = evidenceInspected.includes(card.id);
            return (
              <li key={card.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => onInspectEvidence?.(card.id)}
                  disabled={busy}
                  aria-pressed={inspected}
                  className={`flex h-full w-full flex-col gap-1 rounded-card border p-3 text-left transition disabled:opacity-60 ${
                    inspected
                      ? 'border-success/40 bg-success/10'
                      : 'border-black/10 bg-white/80 hover:border-black/25'
                  }`}
                >
                  <span className="flex items-center gap-2 text-body font-semibold text-ink-1">
                    {inspected && <Check size={16} className="shrink-0 text-success" aria-hidden="true" />}
                    <span className="min-w-0">{card.title}</span>
                  </span>
                  <span className="text-small leading-relaxed text-ink-2">{card.body}</span>
                  <span className="mt-auto pt-1 text-caption font-semibold text-ink-2">
                    {inspected ? t('mission.boardInspected') : t('mission.boardInspect')}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card level={2}>
        <h2 className="text-heading text-ink-1">{t('mission.boardDecisionsTitle')}</h2>
        {!allInspected && (
          <p className="mt-1 flex items-center gap-2 text-small text-ink-2">
            <Lock size={14} aria-hidden="true" /> {t('mission.boardDecisionsLocked')}
          </p>
        )}
        {decisionsObjective?.message && (
          <p className={`mt-1 text-small ${decisionsObjective.passed ? 'text-success' : 'text-ink-2'}`} aria-live="polite">
            {decisionsObjective.message}
          </p>
        )}
        <div className="mt-4 flex flex-col gap-5">
          {decisionList.map((decision) => (
            <fieldset key={decision.id} className="min-w-0" disabled={!allInspected || busy}>
              <legend className="text-body font-semibold text-ink-1">{decision.prompt}</legend>
              <div className="mt-2 flex flex-col gap-2">
                {decision.options.map((option) => {
                  const selected = decisions[decision.id] === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onMakeDecision?.(decision.id, option.id)}
                      aria-pressed={selected}
                      className={`min-h-[44px] w-full rounded-control border px-3 py-2 text-left text-body transition disabled:opacity-50 ${
                        selected
                          ? 'border-violet-500 bg-violet-500/10 font-semibold text-ink-1'
                          : 'border-black/10 bg-white/80 text-ink-1 hover:border-black/25'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      </Card>

      <Card level={2}>
        <h2 className="text-heading text-ink-1">{t('mission.boardObjectivesTitle')}</h2>
        <ol className="mt-3 space-y-2">
          {objectives.map((o) => (
            <li key={o.id} className="flex gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                  o.passed ? 'border-success/40 bg-success/15 text-success' : 'border-black/15 text-ink-2'
                }`}
              >
                {o.passed ? <Check size={14} aria-hidden="true" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-body text-ink-1">{o.label}</span>
                {o.message && !o.passed && <span className="block text-small text-ink-2">{o.message}</span>}
              </span>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
