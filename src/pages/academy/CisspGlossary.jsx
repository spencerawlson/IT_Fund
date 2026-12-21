import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Search } from 'lucide-react';
import { Button, Card } from '@/components/ui-glass';
import { CISSP_DOMAINS } from '@/data/academy';
import { searchGlossary } from '@/data/cisspGlossary';
import { cn } from '@/lib/utils';
import Seo from '@/components/Seo';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { useLanguage } from '@/i18n/LanguageContext';

// CISSP glossary: searchable, domain-filterable definitions for the key
// terms of all 8 domains, in EN / fr-FR / ES (src/data/cisspGlossary.js).
// Extends the English-only acronym tooltips with a page a learner can
// browse without the book. Exam acronyms stay in English in every
// language, like commands and code.
export default function CisspGlossary() {
  const { t, tOr, lang } = useLanguage();
  useDocumentTitle(t('glossary.documentTitle'));
  const [query, setQuery] = useState('');
  const [domain, setDomain] = useState(0);
  const domainById = Object.fromEntries(CISSP_DOMAINS.map((d) => [d.id, d]));
  const results = useMemo(
    () => searchGlossary({ query, lang, domain }),
    [query, lang, domain],
  );

  return (
    <main className="min-h-screen text-ink-1">
      <Seo title={t('glossary.seoTitle')} description={t('glossary.seoDesc')} path="/academy/cissp/glossary" />
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-8 sm:py-10">
        <Button to="/academy/roadmap" variant="ghost" size="sm" icon={ArrowLeft} className="-ml-3 mb-6">
          {t('glossary.backRoadmap')}
        </Button>
        <div className="flex items-center gap-2 text-small font-semibold text-ink-2">
          <BookOpen size={16} aria-hidden="true" />
          {t('glossary.eyebrow')}
        </div>
        <h1 className="mt-1 text-title text-ink-1">{t('glossary.heading')}</h1>
        <p className="mt-2 text-body text-ink-2">{t('glossary.intro')}</p>

        <div className="mt-6">
          <label htmlFor="glossary-search" className="text-small font-semibold text-ink-1">
            {t('glossary.searchLabel')}
          </label>
          <div className="relative mt-2">
            <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3" aria-hidden="true" />
            <input
              id="glossary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('glossary.searchPlaceholder')}
              className="w-full rounded-control border border-black/15 bg-white py-3 pl-10 pr-4 text-body text-ink-1 outline-none focus:border-black/40"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t('glossary.allDomains')}>
          <button
            type="button"
            onClick={() => setDomain(0)}
            aria-pressed={domain === 0}
            className={cn(
              'rounded-full border px-3 py-1.5 text-small font-semibold transition-colors',
              domain === 0 ? 'border-ink-1 bg-ink-1 text-white' : 'border-black/15 text-ink-2 hover:border-black/40 hover:text-ink-1',
            )}
          >
            {t('glossary.allDomains')}
          </button>
          {CISSP_DOMAINS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDomain(domain === d.id ? 0 : d.id)}
              aria-pressed={domain === d.id}
              className={cn(
                'rounded-full border px-3 py-1.5 text-small font-semibold transition-colors',
                domain === d.id ? 'border-ink-1 bg-ink-1 text-white' : 'border-black/15 text-ink-2 hover:border-black/40 hover:text-ink-1',
              )}
            >
              <span className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: d.color }} aria-hidden="true" />
              {d.id}. {tOr(`exam.domain.cissp.${d.id}`, d.title)}
            </button>
          ))}
        </div>

        <p className="mt-6 text-small tabular-nums text-ink-2" aria-live="polite">
          {t('glossary.resultsCount', { count: results.length })}
        </p>

        {results.length === 0 ? (
          <Card level={1} padding="md" className="mt-3">
            <p className="text-body text-ink-1">{t('glossary.noResults')}</p>
          </Card>
        ) : (
          <ul className="mt-3 space-y-3">
            {results.map((entry) => (
              <li key={entry.id}>
                <Card level={1} padding="md">
                  <p
                    className="text-caption font-semibold uppercase tracking-wider"
                    style={{ color: domainById[entry.domain]?.color }}
                  >
                    {t('exam.domainLabel', {
                      id: entry.domain,
                      title: tOr(`exam.domain.cissp.${entry.domain}`, domainById[entry.domain]?.title || ''),
                    })}
                  </p>
                  <h2 className="mt-1 text-body font-semibold text-ink-1">{entry.term[lang] || entry.term.en}</h2>
                  <p className="mt-1 text-small leading-relaxed text-ink-2">
                    {entry.definition[lang] || entry.definition.en}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-8 text-small">
          <Link
            to="/academy/cissp/diagnostic"
            className="font-semibold text-ink-1 underline decoration-black/30 underline-offset-4 hover:decoration-black/60"
          >
            {t('glossary.toDiagnostic')}
          </Link>
        </p>
      </div>
    </main>
  );
}
