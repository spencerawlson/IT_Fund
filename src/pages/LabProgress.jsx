import React, { useEffect, useMemo, useState } from 'react';
import { FlaskConical, Timer, Trophy, RotateCcw, Play } from 'lucide-react';
import { Button, Card } from '@/components/ui-glass';
import { labsApi } from '@/api/labs';
import { missionsApi } from '@/api/missions';
import { MISSIONS, MISSION_ONLY_LABS, labForMission, localizedCallsign } from '@/data/missions';
import { getLabProgress, aggregateServerHistory, mergeProgress, formatDuration } from '@/lib/labProgress';
import { useAuth } from '@/lib/AuthContext';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { FreeLabBadge } from '@/components/labs/FreeLabBadge';
import { isLabFree } from '@/lib/subscription';
import { unlockVoiceAudio } from '@/api/voice';
import { useLanguage } from '@/i18n/LanguageContext';

/** Callsign for a mission id, via the mission -> lab map (missions.js). */
function missionCallsign(missionId, lang) {
  const mission = MISSIONS[labForMission(missionId)];
  if (mission) return localizedCallsign(mission.callsign, lang);
  return localizedCallsign(missionId, lang)
    || missionId.replace(/[-_]+/g, ' ').toUpperCase();
}

function missionDate(attempt, locale) {
  const raw = attempt.completed_at || attempt.started_at;
  if (!raw) return '';
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(locale);
}

// Interactive-lab progress: every lab, whether you've completed it, how many
// times, and how fast (best + last). Signed-in learners get server history
// merged over this browser's local record (see src/lib/labProgress.js);
// guests see this browser's history only.
export default function LabProgress() {
  const { lang, t, tOr, locale } = useLanguage();
  useDocumentTitle(t('lab.progressDocumentTitle'));
  const { isAuthenticated } = useAuth();
  const [labs, setLabs] = useState(null);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(() => getLabProgress());
  const [synced, setSynced] = useState(false);
  const [missions, setMissions] = useState(null);
  const [missionsError, setMissionsError] = useState('');
  const [missionsLocked, setMissionsLocked] = useState(false);

  useEffect(() => {
    let live = true;
    labsApi.listDefinitions(lang)
      .then(({ labs: defs }) => {
        if (!live) return;
        // Mission-only labs never appear here: no row, no Start button,
        // and they don't count toward "labs completed" — they live in the
        // Missions section below, reached through the mission.
        setLabs(defs.filter((l) => !MISSION_ONLY_LABS[l.id]));
        const local = getLabProgress();
        if (!isAuthenticated) {
          setProgress(local);
          return;
        }
        // Signed in: server history is the source of truth per lab; local-only
        // labs (finished while signed out) are preserved underneath it.
        labsApi.history()
          .then(({ history }) => {
            if (live) {
              setProgress(mergeProgress(local, aggregateServerHistory(history)));
              setSynced(true);
            }
          })
          .catch(() => { if (live) setProgress(local); }); // offline: local history still shows
      })
      .catch((e) => { if (live) setError(e.message); });
    return () => { live = false; };
  }, [isAuthenticated, lang]);

  useEffect(() => {
    if (!isAuthenticated) {
      setMissions([]);
      return;
    }
    let live = true;
    missionsApi.history()
      .then((data) => { if (live) setMissions(data?.history || []); })
      .catch((e) => {
        if (!live) return;
        // 401/402: this learner just isn't entitled to missions (signed out
        // mid-session, or free tier) — a soft nudge, not a red error banner.
        if (e.status === 401 || e.status === 402) setMissionsLocked(true);
        else setMissionsError(e.message);
      });
    return () => { live = false; };
  }, [isAuthenticated]);

  const rows = useMemo(() => {
    if (!labs) return [];
    return labs.map((l) => ({ def: l, p: progress[l.id] || null }))
      .sort((a, b) => Number(!!b.p) - Number(!!a.p) || a.def.title.localeCompare(b.def.title));
  }, [labs, progress]);

  const doneCount = rows.filter((r) => r.p).length;
  const totalRuns = rows.reduce((n, r) => n + (r.p?.completions || 0), 0);

  return (
    <div className="min-h-[100dvh] text-ink-1">
      <header className="sticky top-safe z-30 px-3 pt-3 sm:px-6 sm:pt-5">
        <div className="glass-1 nav-solid mx-auto flex max-w-5xl items-center gap-3 rounded-card px-3 py-2 sm:px-4">
          <FlaskConical size={18} className="shrink-0 text-ink-2" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate text-body font-semibold">{t('lab.progressTitle')}</span>
          <Button size="sm" variant="secondary" to="/labs">{t('lab.labs')}</Button>
          <Button size="sm" variant="ghost" to="/practice">{t('mission.exit')}</Button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-3 py-6 sm:px-6">
        {error && <p className="text-body text-danger">{t('lab.loadFailed', { error })}</p>}
        {!labs && !error && <p className="text-ink-2">{t('common.loading')}</p>}
        {labs && (
          <>
            <div className="mb-6 grid grid-cols-3 gap-2 sm:gap-3">
              <Card level={2} className="text-center">
                <p className="text-heading text-ink-1">{doneCount}<span className="text-ink-3">/{labs.length}</span></p>
                <p className="mt-1 text-caption text-ink-2">{t('lab.statCompleted')}</p>
              </Card>
              <Card level={2} className="text-center">
                <p className="text-heading text-ink-1">{totalRuns}</p>
                <p className="mt-1 text-caption text-ink-2">{t('lab.statRuns')}</p>
              </Card>
              <Card level={2} className="text-center">
                <p className="text-heading text-ink-1">{rows.filter((r) => (r.p?.completions || 0) > 1).length}</p>
                <p className="mt-1 text-caption text-ink-2">{t('lab.statRepeated')}</p>
              </Card>
            </div>
            <div className="space-y-3">
              {rows.map(({ def, p }) => (
                <Card key={def.id} level={2} className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="min-w-0 flex-1 truncate text-body font-semibold text-ink-1">{def.title}</p>
                      {isLabFree(def.id) && <FreeLabBadge />}
                    </div>
                    <p className="mt-0.5 text-caption text-ink-3">
                      {tOr(`console.track.${def.category}`, def.category)} · {tOr(`common.level.${def.difficulty}`, def.difficulty)} · ~{t('common.minutes', { n: def.estimated_minutes })}
                    </p>
                    {p ? (
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-ink-2">
                        <span className="inline-flex items-center gap-1.5 text-success">
                          <Trophy size={14} aria-hidden="true" /> {t('lab.timesCompleted', { n: p.completions })}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Timer size={14} aria-hidden="true" /> {t('lab.best', { duration: formatDuration(p.bestSeconds) })}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <RotateCcw size={14} aria-hidden="true" /> {t('lab.last', { duration: formatDuration(p.lastSeconds) })}
                        </span>
                        {p.attested && (
                          <span className="inline-flex items-center gap-1.5 text-ink-3" title={t('lab.selfReportedTitle')}>
                            {t('lab.selfReported')}
                          </span>
                        )}
                      </p>
                    ) : (
                      <p className="mt-1.5 text-small text-ink-3">{t('lab.notAttempted')}</p>
                    )}
                  </div>
                  <Button size="sm" variant={p ? 'secondary' : 'primary'} to={`/labs/${def.id}`} icon={Play}>
                    {p ? t('lab.runAgain') : t('lab.start')}
                  </Button>
                </Card>
              ))}
            </div>
            <p className="mt-6 text-caption text-ink-3">
              {synced ? t('lab.syncedNote') : t('lab.localNote')}
            </p>
            <section aria-labelledby="missions-title" className="mt-10">
              <h2 id="missions-title" className="text-heading text-ink-1">{t('lab.missions')}</h2>
              {missionsLocked && (
                <p className="mt-3 flex flex-wrap items-center gap-3 text-body text-ink-2">
                  {t('lab.missionsPremium')}
                  {isAuthenticated ? (
                    <Button size="sm" variant="ghost" to="/signin">{t('lab.subscribe')}</Button>
                  ) : (
                    <Button size="sm" variant="ghost" to="/pricing">{t('lab.seePlans')}</Button>
                  )}
                </p>
              )}
              {missionsError && <p className="mt-3 text-body text-danger">{t('lab.missionsLoadFailed', { error: missionsError })}</p>}
              {!missions && !missionsError && !missionsLocked && <p className="mt-3 text-ink-2">{t('common.loading')}</p>}
              {missions && missions.length === 0 && !missionsError && (
                <p className="mt-3 text-body text-ink-2">{t('lab.noMissions')}</p>
              )}
              {missions && missions.length > 0 && (
                <div className="mt-4 space-y-3">
                  {missions.map((attempt) => (
                    <Card key={attempt.id ?? `${attempt.mission_id}-${attempt.started_at}`} level={2} className="flex flex-wrap items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-body font-semibold text-ink-1">{missionCallsign(attempt.mission_id, lang)}</p>
                        <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-ink-2">
                          <span>{tOr(`lab.status.${String(attempt.status || '').toLowerCase().replace(/[-_ ]+(.)/g, (_, c) => c.toUpperCase())}`, attempt.status)}</span>
                          {attempt.score !== undefined && attempt.score !== null && <span>{t('common.score', { score: attempt.score })}</span>}
                          {attempt.xp_awarded !== undefined && attempt.xp_awarded !== null && <span>{attempt.xp_awarded} XP</span>}
                          {missionDate(attempt, locale) && <span>{missionDate(attempt, locale)}</span>}
                        </p>
                      </div>
                      <Button size="sm" variant="secondary" to={`/missions/${attempt.mission_id}`} icon={Play} onClick={() => unlockVoiceAudio()}>
                        {t('lab.replay')}
                      </Button>
                    </Card>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
