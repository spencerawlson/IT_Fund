import React, { useEffect, useMemo, useState } from 'react';
import { FlaskConical, Timer, Trophy, RotateCcw, Play } from 'lucide-react';
import { Button, Card } from '@/components/ui-glass';
import { labsApi } from '@/api/labs';
import { missionsApi } from '@/api/missions';
import { MISSIONS, MISSION_ONLY_LABS, labForMission } from '@/data/missions';
import { getLabProgress, aggregateServerHistory, mergeProgress, formatDuration } from '@/lib/labProgress';
import { useAuth } from '@/lib/AuthContext';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import { FreeLabBadge } from '@/components/labs/FreeLabBadge';
import { isLabFree } from '@/lib/subscription';
import { unlockVoiceAudio } from '@/api/voice';
import { useLanguage } from '@/i18n/LanguageContext';

/** Callsign for a mission id, via the mission -> lab map (missions.js). */
function missionCallsign(missionId) {
  const mission = MISSIONS[labForMission(missionId)];
  if (mission) return mission.callsign;
  return missionId.replace(/[-_]+/g, ' ').toUpperCase();
}

function missionDate(attempt) {
  const raw = attempt.completed_at || attempt.started_at;
  if (!raw) return '';
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString();
}

// Interactive-lab progress: every lab, whether you've completed it, how many
// times, and how fast (best + last). Signed-in learners get server history
// merged over this browser's local record (see src/lib/labProgress.js);
// guests see this browser's history only.
export default function LabProgress() {
  useDocumentTitle('Lab progress · Road to CISSP');
  const { lang } = useLanguage();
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
          <span className="min-w-0 flex-1 truncate text-body font-semibold">Lab progress</span>
          <Button size="sm" variant="secondary" to="/labs">Labs</Button>
          <Button size="sm" variant="ghost" to="/practice">Exit</Button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-3 py-6 sm:px-6">
        {error && <p className="text-body text-danger">Could not load labs: {error}</p>}
        {!labs && !error && <p className="text-ink-2">Loading…</p>}
        {labs && (
          <>
            <div className="mb-6 grid grid-cols-3 gap-2 sm:gap-3">
              <Card level={2} className="text-center">
                <p className="text-heading text-ink-1">{doneCount}<span className="text-ink-3">/{labs.length}</span></p>
                <p className="mt-1 text-caption text-ink-2">labs completed</p>
              </Card>
              <Card level={2} className="text-center">
                <p className="text-heading text-ink-1">{totalRuns}</p>
                <p className="mt-1 text-caption text-ink-2">total runs</p>
              </Card>
              <Card level={2} className="text-center">
                <p className="text-heading text-ink-1">{rows.filter((r) => (r.p?.completions || 0) > 1).length}</p>
                <p className="mt-1 text-caption text-ink-2">repeated</p>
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
                      {def.category} · {def.difficulty} · ~{def.estimated_minutes} min
                    </p>
                    {p ? (
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-ink-2">
                        <span className="inline-flex items-center gap-1.5 text-success">
                          <Trophy size={14} aria-hidden="true" /> {p.completions}× completed
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Timer size={14} aria-hidden="true" /> best {formatDuration(p.bestSeconds)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <RotateCcw size={14} aria-hidden="true" /> last {formatDuration(p.lastSeconds)}
                        </span>
                        {p.attested && (
                          <span className="inline-flex items-center gap-1.5 text-ink-3" title="Completed by self-report ('I did this'), not server-verified — it shows as done but earned no XP.">
                            Self-reported
                          </span>
                        )}
                      </p>
                    ) : (
                      <p className="mt-1.5 text-small text-ink-3">Not attempted yet</p>
                    )}
                  </div>
                  <Button size="sm" variant={p ? 'secondary' : 'primary'} to={`/labs/${def.id}`} icon={Play}>
                    {p ? 'Run again' : 'Start'}
                  </Button>
                </Card>
              ))}
            </div>
            <p className="mt-6 text-caption text-ink-3">
              {synced
                ? 'Synced to your account — your times follow you across devices.'
                : 'Times are measured from lab start to completion, in this browser. Sign in to sync them.'}
            </p>
            <section aria-labelledby="missions-title" className="mt-10">
              <h2 id="missions-title" className="text-heading text-ink-1">Missions</h2>
              {missionsLocked && (
                <p className="mt-3 flex flex-wrap items-center gap-3 text-body text-ink-2">
                  Missions unlock with Premium.
                  {isAuthenticated ? (
                    <Button size="sm" variant="ghost" to="/signin">Subscribe</Button>
                  ) : (
                    <Button size="sm" variant="ghost" to="/pricing">See plans</Button>
                  )}
                </p>
              )}
              {missionsError && <p className="mt-3 text-body text-danger">Could not load missions: {missionsError}</p>}
              {!missions && !missionsError && !missionsLocked && <p className="mt-3 text-ink-2">Loading…</p>}
              {missions && missions.length === 0 && !missionsError && (
                <p className="mt-3 text-body text-ink-2">No missions completed yet — finish a lesson to unlock one.</p>
              )}
              {missions && missions.length > 0 && (
                <div className="mt-4 space-y-3">
                  {missions.map((attempt) => (
                    <Card key={attempt.id ?? `${attempt.mission_id}-${attempt.started_at}`} level={2} className="flex flex-wrap items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-body font-semibold text-ink-1">{missionCallsign(attempt.mission_id)}</p>
                        <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-ink-2">
                          <span>{attempt.status}</span>
                          {attempt.score !== undefined && attempt.score !== null && <span>Score {attempt.score}</span>}
                          {attempt.xp_awarded !== undefined && attempt.xp_awarded !== null && <span>{attempt.xp_awarded} XP</span>}
                          {missionDate(attempt) && <span>{missionDate(attempt)}</span>}
                        </p>
                      </div>
                      <Button size="sm" variant="secondary" to={`/missions/${attempt.mission_id}`} icon={Play} onClick={() => unlockVoiceAudio()}>
                        Replay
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
