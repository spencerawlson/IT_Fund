import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Card, PageContainer, PageHeader } from '@/components/ui-glass';
import Seo from '@/components/Seo';
import { useAuth } from '@/lib/AuthContext';
import { useLanguage } from '@/i18n/LanguageContext';
import { ProviderButtons, useAuthProviders } from './SignIn';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';
const ERRORS = { 404: 'join.invalid', 409: 'join.full', 410: 'join.ended' };

async function call(path, options = {}) {
  // Errors carry a translation key; no response (offline) reads as a failure too.
  const res = await fetch(`${API_BASE}/school${path}`, { credentials: 'include', ...options }).catch(() => null);
  if (!res?.ok) throw new Error(ERRORS[res?.status] || 'join.failed');
  return res.json();
}

/** The student side of a school class (backend/school.py): what the teacher
    will see, consent, join — and leave, once joined. */
export function JoinClassView({ info, error, busy, signIn, onJoin, onLeave }) {
  const { t, locale } = useLanguage();
  const [consent, setConsent] = useState(false);
  if (!info) {
    return error
      ? <p role="alert" className="text-body text-danger">{t(error)}</p>
      : <p className="text-body text-ink-2">{t('common.loading')}</p>;
  }
  const date = new Date(info.ends_at).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
  const closed = info.ended ? 'join.ended' : info.full && !info.joined ? 'join.full' : null;
  return (
    <>
      <PageHeader title={info.class_name} description={info.school_name} />
      <Card level={2} padding="lg" className="max-w-reading">
        {closed ? <p className="text-body text-ink-1">{t(closed)}</p> : (
          <p className="text-body text-ink-1">{t(info.joined ? 'join.joined' : 'join.access', { date })}</p>
        )}
        {(info.joined || !closed) && (
          <>
            <h2 className="mt-5 text-small font-semibold text-ink-1">{t('join.teacherSees')}</h2>
            <p className="mt-1 text-small text-ink-2">{t('join.teacherSeesBody')}</p>
            <p className="mt-2 text-small text-ink-2">
              <Link to="/privacy" className="font-semibold text-ink-1 underline">{t('privacy.title')}</Link>
            </p>
          </>
        )}
        {info.joined && (
          <div className="mt-5 flex flex-wrap gap-3">
            {!info.ended && <Button to="/app">{t('join.start')}</Button>}
            <Button variant="ghost" onClick={onLeave} disabled={busy}>{t('join.leave')}</Button>
          </div>
        )}
        {!info.joined && !closed && (signIn ? (
          <div className="mt-5">
            <p className="mb-3 text-small text-ink-2">{t('join.signInFirst')}</p>
            {signIn}
          </div>
        ) : (
          <form className="mt-5" onSubmit={(e) => { e.preventDefault(); onJoin(); }}>
            <label className="flex items-start gap-3 text-small text-ink-1">
              <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0" />
              {t('join.consent')}
            </label>
            <Button type="submit" className="mt-4" disabled={busy || !consent}>{t('join.join')}</Button>
          </form>
        ))}
        {error && <p role="alert" className="mt-4 text-small text-danger">{t(error)}</p>}
      </Card>
    </>
  );
}

export default function JoinClass() {
  const { code } = useParams();
  const { t } = useLanguage();
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const providers = useAuthProviders();
  const [info, setInfo] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const path = `/${encodeURIComponent(code)}`;

  useEffect(() => {
    if (isLoadingAuth) return undefined;
    let live = true;
    call(`/join${path}`).then(
      (data) => { if (live) setInfo(data); },
      (e) => { if (live) setError(e.message); },
    );
    return () => { live = false; };
  }, [path, isAuthenticated, isLoadingAuth]);

  const act = async (action, body, next) => {
    setBusy(true);
    setError(null);
    try {
      await call(`/${action}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      // Full page load: access changed, so every cached "locked" answer is stale.
      window.location.assign(next);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  return (
    <PageContainer>
      <Seo title={`${t('join.title')} · Road to CISSP`} description={t('join.title')} path="/join" robots="noindex" />
      <JoinClassView
        info={info}
        error={error}
        busy={busy}
        signIn={isAuthenticated ? null : <ProviderButtons providers={providers} next={`/join/${code}`} />}
        onJoin={() => act('join', { consent: true }, '/app')}
        onLeave={() => { if (window.confirm(t('join.leaveConfirm'))) act('leave', {}, `/join/${code}`); }}
      />
    </PageContainer>
  );
}
