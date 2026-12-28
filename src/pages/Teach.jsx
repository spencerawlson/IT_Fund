import React, { useCallback, useEffect, useState } from 'react';
import { Button, Card, CardHeader, PageContainer, PageHeader } from '@/components/ui-glass';
import Seo from '@/components/Seo';
import { useAuth } from '@/lib/AuthContext';
import { useLanguage } from '@/i18n/LanguageContext';
import { toCsv } from '@/lib/classCsv';
import { ProviderButtons, useAuthProviders } from './SignIn';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

async function call(path = '', options = {}) {
  const res = await fetch(`${API_BASE}/school/teaching${path}`, { credentials: 'include', ...options });
  if (!res.ok) throw new Error(`teaching request failed (${res.status})`);
  return res.json();
}

function downloadCsv(name, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/** One class (backend/school.py): its link, its students, CSV, remove. */
export function TeacherClass({ item, onRemove, busy }) {
  const { t, lang, locale } = useLanguage();
  const day = (iso) => (iso ? new Date(iso).toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' }) : '');
  const exams = (s) => s.exams.map((e) => t('teach.examScore', { exam: e.exam, best: e.best, attempts: e.attempts })).join(' · ');
  const link = `${window.location.origin}/join/${item.join_code}`;
  const columns = ['name', 'email', 'lastActive', 'lessons', 'labs', 'exams'].map((k) => t(`teach.col.${k}`));
  const row = (s) => [s.display_name || '', s.email || '', day(s.last_active), s.lessons_passed, s.labs_completed, exams(s)];
  return (
    <Card level={2} padding="lg" className="mt-4">
      <CardHeader
        title={item.class_name}
        description={`${item.school_name} · ${t('teach.seats', { used: item.students.length, seats: item.seats })} · ${t('teach.until', { date: day(item.ends_at) })}`}
      />
      <label className="mt-4 block text-small font-semibold text-ink-1">
        {t('teach.link')}
        <input readOnly value={link} onFocus={(e) => e.target.select()} className="mt-1 h-11 w-full rounded-control border border-black/10 bg-white px-3 text-body font-normal text-ink-1" />
      </label>
      {item.students.length === 0 ? <p className="mt-4 text-body text-ink-2">{t('teach.empty')}</p> : (
        <>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-small text-ink-1">
              <thead>
                <tr className="border-b border-black/10">
                  {columns.map((c, i) => i !== 1 && <th key={c} scope="col" className="py-2 pr-4 align-bottom font-semibold">{c}</th>)}
                  <th scope="col"><span className="sr-only">{t('teach.remove')}</span></th>
                </tr>
              </thead>
              <tbody>
                {item.students.map((s) => (
                  <tr key={s.id} className="border-b border-black/5">
                    {/* The email sits under the name, so the table fits a laptop with Remove in view. */}
                    {row(s).map((value, i, all) => i !== 1 && (
                      <td key={columns[i]} className="py-2 pr-4">
                        {value === '' ? '—' : value}
                        {i === 0 && <span className="block break-all text-ink-2">{all[1]}</span>}
                      </td>
                    ))}
                    <td className="py-2">
                      <Button variant="ghost" size="sm" disabled={busy} aria-label={t('teach.removeName', { name: s.display_name || s.email || '' })} onClick={() => onRemove(item, s)}>
                        {t('teach.remove')}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button variant="secondary" size="sm" className="mt-4" onClick={() => downloadCsv(item.class_name, toCsv([columns, ...item.students.map(row)], lang))}>
            {t('teach.csv')}
          </Button>
        </>
      )}
      <p className="mt-4 text-small text-ink-3">{t('teach.note')}</p>
    </Card>
  );
}

export default function Teach() {
  const { t } = useLanguage();
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const providers = useAuthProviders();
  const [classes, setClasses] = useState(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => call().then(
    (data) => { setClasses(data.classes); setError(false); },
    () => setError(true),
  ), []);
  useEffect(() => { if (isAuthenticated) load(); }, [isAuthenticated, load]);

  const remove = async (item, s) => {
    if (!window.confirm(t('teach.removeConfirm', { name: s.display_name || s.email || '' }))) return;
    setBusy(true);
    try {
      await call(`/${item.id}/remove/${s.id}`, { method: 'POST' });
      await load();
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  let body;
  if (isLoadingAuth) body = <p className="text-body text-ink-2">{t('common.loading')}</p>;
  else if (!isAuthenticated) {
    body = (
      <Card level={2} padding="lg" className="max-w-reading">
        <p className="mb-4 text-body text-ink-1">{t('teach.signIn')}</p>
        <ProviderButtons providers={providers} next="/teach" />
      </Card>
    );
  } else if (!classes) body = error ? null : <p className="text-body text-ink-2">{t('common.loading')}</p>;
  else if (classes.length === 0) body = <p className="max-w-reading text-body text-ink-1">{t('teach.none')}</p>;
  else body = classes.map((c) => <TeacherClass key={c.id} item={c} onRemove={remove} busy={busy} />);

  return (
    <PageContainer>
      <Seo title={`${t('teach.title')} · Road to CISSP`} description={t('teach.title')} path="/teach" robots="noindex" />
      <PageHeader title={t('teach.title')} />
      {error && <p role="alert" className="mb-4 text-body text-danger">{t('join.failed')}</p>}
      {body}
    </PageContainer>
  );
}
