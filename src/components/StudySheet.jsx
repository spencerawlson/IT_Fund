import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Lightbulb, Target } from 'lucide-react';
import CategoryBadge from './CategoryBadge';
import RichText from './academy/RichText';
import TutorAssist from './academy/tutor/TutorAssist';
import StudyMascot from './StudyMascot';
import { getModuleNote } from '@/lib/content';
import UpgradePrompt from '@/components/UpgradePrompt';

/** Full study notes for one concept, with prev/next through the module. */
export default function StudySheet({ concepts, index, moduleId, moduleTitle, color, onClose, onNavigate }) {
  const concept = concepts[index];
  // The full note lives behind the entitled content API: importing getNote()
  // would bundle every premium note (moduleNotes/index.js closes over the
  // whole map). Until the note lands, show the concept's short detail — the
  // same fallback the old getNote() used — so the sheet opens instantly and
  // upgrades in place. Any failure keeps the fallback.
  const [note, setNote] = useState(() => ({ body: concept.detail || '' }));
  useEffect(() => {
    let live = true;
    setNote({ body: concept.detail || '' });
    // No detail = locked library payload (non-subscriber): the summary
    // above stays public, the body is replaced by the upgrade prompt.
    if (!concept.detail) return () => { live = false; };
    getModuleNote(concept.id, concept.detail).then((full) => { if (live) setNote(full); });
    return () => { live = false; };
  }, [concept.id, concept.term, concept.detail]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && index < concepts.length - 1) onNavigate(index + 1);
      else if (e.key === 'ArrowLeft' && index > 0) onNavigate(index - 1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, concepts.length, onClose, onNavigate]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <article
        role="dialog"
        aria-modal="true"
        aria-label={concept.term}
        onClick={(e) => e.stopPropagation()}
        className="glass-3 animate-rise flex max-h-[92dvh] w-full max-w-2xl flex-col rounded-t-3xl sm:rounded-card"
      >
        <header className="flex items-start justify-between gap-3 border-b border-black/10 px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <p className="text-caption font-bold uppercase tracking-[0.14em] text-ink-2">
              {moduleTitle} · {index + 1} / {concepts.length}
            </p>
            <h2 className="mt-1 text-xl font-bold leading-snug text-ink-1 sm:text-2xl">{concept.term}</h2>
            <div className="mt-2">
              <CategoryBadge category={concept.category} />
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 text-ink-2 transition hover:bg-black/[0.04] hover:text-ink-1">
            <X size={20} />
          </button>
        </header>

        <div key={concept.id} className="animate-rise flex-1 overflow-y-auto px-5 py-5 sm:px-7">
          <p className="text-base font-semibold leading-relaxed text-ink-1">{concept.summary}</p>
          {!concept.detail && (
            <div className="mt-4">
              <UpgradePrompt what={concept.term} />
            </div>
          )}
          <div className="mt-4 space-y-3 text-body leading-relaxed text-ink-2">
            {note.body.split(/\n\s*\n/).map((para, i) => (
              <p key={i}>
                <RichText text={para} />
              </p>
            ))}
          </div>
          {note.example && (
            <div className="mt-5 rounded-control border p-4" style={{ borderColor: `${color}55`, background: `${color}14` }}>
              <p className="mb-1 flex items-center gap-1.5 text-caption font-bold uppercase tracking-[0.14em]" style={{ color }}>
                <Target size={13} /> Real-world example
              </p>
              <p className="text-sm leading-relaxed text-ink-1">
                <RichText text={note.example} />
              </p>
            </div>
          )}
          {note.tip && (
            <div className="mt-3 rounded-control border border-violet-700/20 bg-violet-50 p-4">
              <p className="mb-1 flex items-center gap-1.5 text-caption font-bold uppercase tracking-[0.14em] text-action-hover">
                <Lightbulb size={13} /> Exam tip
              </p>
              <p className="text-sm leading-relaxed text-ink-1">
                <RichText text={note.tip} />
              </p>
            </div>
          )}
          <StudyMascot
            key={`mascot-${concept.id}`}
            conceptId={concept.id}
            moduleId={moduleId}
            color={color}
          />
          <TutorAssist
            key={concept.id}
            actions={[{ mode: 'simplify', label: 'Explain simply' }, { mode: 'example', label: 'Another example' }]}
            context={{ track: moduleTitle, topic: concept.term, question: concept.term, answer: concept.summary, explanation: (note.body || '').slice(0, 780) }}
            className="mt-5"
          />
        </div>

        <footer className="flex gap-2 border-t border-black/10 px-5 py-3 pb-safe sm:px-7">
          <button
            type="button"
            onClick={() => onNavigate(index - 1)}
            disabled={index === 0}
            className="inline-flex items-center gap-1 rounded-control border border-black/15 bg-black/[0.03] px-4 py-3 text-sm font-semibold text-ink-2 transition hover:bg-black/[0.04] disabled:opacity-35"
          >
            <ChevronLeft size={16} /> Previous
          </button>
          <button
            type="button"
            onClick={() => (index < concepts.length - 1 ? onNavigate(index + 1) : onClose())}
            className="glass-btn inline-flex flex-1 items-center justify-center gap-1 rounded-control py-3 text-sm font-bold"
            style={{ '--tint': color }}
          >
            {index < concepts.length - 1 ? (
              <>
                Next: <span className="max-w-[45vw] truncate">{concepts[index + 1].term}</span> <ChevronRight size={16} />
              </>
            ) : (
              'Done'
            )}
          </button>
        </footer>
      </article>
    </div>
  );
}
