import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import ReactMarkdown from 'react-markdown';
import { Sparkles, Square } from 'lucide-react';
import { fetchTutorStatus, streamTutor } from '@/api/tutor';
import { useLanguage } from '@/i18n/LanguageContext';

/**
 * True only when the backend reports a configured tutor; any failure hides AI buttons.
 * While off, it re-checks every 20s (and on focus) so starting the backend later just works.
 */
export function useTutorEnabled() {
  const { data } = useQuery({
    queryKey: ['tutor-status'],
    queryFn: fetchTutorStatus,
    staleTime: 60 * 1000,
    retry: false,
    refetchOnWindowFocus: true,
    refetchInterval: (query) => (query.state.data?.enabled ? false : 20 * 1000),
  });
  return data?.enabled === true;
}

/** Streams one tutor answer at a time; a new ask() cancels the previous stream. */
export function useTutor() {
  const { lang, t } = useLanguage();
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const abortRef = useRef(null);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  }, []);

  // Cancel any in-flight answer AND clear what it already produced, so
  // the panel goes back to having no answer at all (the lesson panel's
  // Stop-while-generating uses this: a half-made answer must not be left
  // around to play).
  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setText('');
    setError('');
    setLoading(false);
  }, []);

  const ask = useCallback(async (body) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setText('');
    setError('');
    setLoading(true);
    try {
      const full = await streamTutor({ lang, ...body }, { signal: controller.signal, onToken: (_t, sofar) => setText(sofar) });
      return full;
    } catch (e) {
      if (e.name !== 'AbortError') setError(e.message || t('tutor.couldNotAnswer'));
      return '';
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setLoading(false);
      }
    }
  }, [lang, t]);

  useEffect(() => () => abortRef.current?.abort(), []);
  return { text, loading, error, ask, stop, reset };
}

// react-markdown escapes raw HTML (skipHtml), so model output can never inject markup.
const MD = {
  p: (props) => <p className="mb-2 last:mb-0" {...props} />,
  ul: (props) => <ul className="mb-2 list-disc space-y-1 pl-5 last:mb-0" {...props} />,
  ol: (props) => <ol className="mb-2 list-decimal space-y-1 pl-5 last:mb-0" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink-1" {...props} />,
  code: (props) => <code className="rounded border border-violet-700/10 bg-violet-100 px-1.5 py-0.5 font-mono text-[0.9em] text-violet-900" {...props} />,
  a: ({ children }) => <span className="underline">{children}</span>,
};

export function TutorText({ text }) {
  return (
    <ReactMarkdown skipHtml components={MD}>
      {text}
    </ReactMarkdown>
  );
}

export function Thinking() {
  const { t } = useLanguage();
  return (
    <span className="inline-flex items-center gap-1" aria-label={t('tutor.thinkingAria')}>
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-action" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </span>
  );
}

export const pillClass =
  'inline-flex items-center justify-center gap-1.5 rounded-control border border-black/10 bg-white px-4 py-2.5 text-sm font-semibold text-ink-2 shadow-sm transition hover:border-violet-700/20 hover:bg-violet-50 disabled:opacity-50';

/**
 * Tutor buttons plus the streamed answer. `actions` = [{ mode, label }]; `context` is sent
 * with every request. Renders nothing when the tutor isn't available.
 */
export default function TutorAssist({ actions, context, className = '', answerClassName = '' }) {
  const { lang, t } = useLanguage();
  const enabled = useTutorEnabled();
  const { text, loading, error, ask, stop } = useTutor();
  const [active, setActive] = useState(null);

  if (!enabled) return null;

  const run = (mode) => {
    setActive(mode);
    ask({ ...context, lang, mode });
  };

  return (
    <div className={className}>
      <div className="flex flex-wrap gap-2">
        {actions.map((a) => (
          <button
            key={a.mode}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              run(a.mode);
            }}
            disabled={loading && active === a.mode}
            className={`${pillClass} ${active === a.mode ? 'border-action/40 bg-action/10 text-action-hover' : ''}`}
          >
            <Sparkles size={15} className="text-action" /> {a.label}
          </button>
        ))}
        {loading && (
          <button type="button" onClick={stop} className={pillClass} aria-label={t('tutor.stopTutor')}>
            <Square size={13} className="fill-current" /> {t('common.stop')}
          </button>
        )}
      </div>
      {active && (
        <div className={`animate-rise mt-3 rounded-control border border-violet-700/20 bg-violet-50 p-3.5 text-sm leading-relaxed text-ink-1 ${answerClassName}`} aria-live="polite">
          <p className="mb-1.5 flex items-center gap-1.5 text-caption font-bold uppercase tracking-[0.14em] text-action-hover">
            <Sparkles size={12} /> {t('tutor.aiTutor')}
          </p>
          {error ? <p className="text-danger">{error}</p> : text ? <TutorText text={text} /> : <Thinking />}
        </div>
      )}
    </div>
  );
}
