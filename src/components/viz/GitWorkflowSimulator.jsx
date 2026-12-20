import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, GitBranch } from 'lucide-react';
import {
  SEED_FILES,
  COMMANDS,
  COMMAND_IDS,
  ZONES,
  createState,
  runCommand,
  editFile,
  teammatePush,
  stashPop,
  resolveConflict,
  abortMerge,
  fileStatus,
  fileZone,
  counts,
  commitById,
} from '@/lib/gitWorkflow';
import { useVizT } from './vizI18n';

const MAX_LOG_LINES = 80;

const STATUS_META = {
  untracked: { label: 'untracked', cls: 'bg-slate-200/70 text-slate-700' },
  modified: { label: 'modified', cls: 'bg-amber-100 text-amber-800' },
  staged: { label: 'staged', cls: 'bg-violet-100 text-violet-800' },
  'staged+modified': { label: 'staged + modified', cls: 'bg-violet-100 text-violet-800' },
  clean: { label: 'clean', cls: 'bg-emerald-100 text-emerald-800' },
  conflicted: { label: 'conflict', cls: 'bg-red-100 text-red-800' },
};

const CHECK_YOURSELF = [
  {
    q: 'You edited two files, but `git commit` says "nothing to commit". Why?',
    a: 'Nothing is staged. A commit records only the staging area, never the working tree directly — run `git add` first (or check `git status`, which shows exactly what is staged and what is not).',
  },
  {
    q: '`git push` is rejected with "(fetch first)". What happened, and what do you do?',
    a: 'Origin has commits you do not have — a teammate pushed first. Pull (fetch + merge) to bring their work in, resolve anything that conflicts, then push again. Never force-push shared history: it rewrites commits other people already have.',
  },
  {
    q: '`git pull` says "There is no tracking information for the current branch." What does that mean?',
    a: 'The branch has no upstream — push and pull do not know which remote branch to talk to. Push once with `git push -u origin main` and the branch tracks origin/main from then on.',
  },
  {
    q: 'What is the difference between `git stash` and `git commit`?',
    a: 'Stash shelves uncommitted changes without recording any history — the tree goes clean and nothing is saved as a commit. A commit records a snapshot in history. `git stash pop` brings the shelved changes back and drops the stash entry.',
  },
  {
    q: 'When does `git merge` fast-forward, and when does it create a merge commit?',
    a: 'Fast-forward when the current branch has not moved since the branch point: Git just moves the pointer forward, no new commit. A merge commit appears when both sides diverged — a 3-way merge off the common ancestor, with two parents tying the histories together.',
  },
];

export default function GitWorkflowSimulator() {
  const tr = useVizT();
  const [sim, setSim] = useState(() => createState());
  const [log, setLog] = useState(() => [
    { id: 0, text: 'Git Workflow Simulator — a repo in a folder, three files, one remote.' },
    { id: 1, text: 'Run `git init` to create the repository, then follow the guided story.' },
  ]);
  const [selected, setSelected] = useState([]);
  const [mode, setMode] = useState('guided');
  const [step, setStep] = useState(0);
  const [commitMsg, setCommitMsg] = useState('Initial commit');
  const [editName, setEditName] = useState('cart.js');
  const [revealed, setRevealed] = useState({});
  const [selectedCommit, setSelectedCommit] = useState('');
  const logId = useRef(2);
  const termRef = useRef(null);

  useEffect(() => {
    const el = termRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log]);

  const appendLog = (lines) => {
    setLog((prev) => {
      const next = [...prev, ...lines.map((text) => ({ id: logId.current, text }))];
      logId.current += lines.length;
      return next.slice(-MAX_LOG_LINES);
    });
  };

  const stagedNames = SEED_FILES.filter((n) => ['staged', 'staged+modified'].includes(fileStatus(sim, n)));
  const defaultMsg = sim.commits.length === 0 ? 'Initial commit' : `Update ${stagedNames.join(', ') || 'files'}`;

  const run = (cmdId) => {
    const idx = COMMAND_IDS.indexOf(cmdId);
    if (mode === 'guided' && idx > step) {
      appendLog([`(${COMMANDS[idx].label} comes later — finish step ${step + 1} first, or switch to Free play.)`]);
      return;
    }
    const opts = {};
    if (cmdId === 'add') opts.files = selected;
    if (cmdId === 'commit') opts.message = commitMsg;
    const result = runCommand(sim, cmdId, opts);
    const echo = cmdId === 'add'
      ? `git add ${selected.length > 0 ? selected.join(' ') : '.'}`
      : cmdId === 'commit'
        ? `git commit -m "${(commitMsg || '').trim() || defaultMsg}"`
        : `git ${cmdId}`;
    appendLog([`$ ${echo}`, ...result.output]);
    setSim(result.state);
    if (cmdId === 'add') setSelected([]);
    if (cmdId === 'commit' && result.ok) setCommitMsg('');
    if (mode === 'guided' && idx === step) setStep((s) => Math.min(s + 1, COMMAND_IDS.length));
  };

  const doEdit = () => {
    const result = editFile(sim, editName);
    appendLog(result.output);
    setSim(result.state);
  };

  const doTeammate = () => {
    const result = teammatePush(sim);
    appendLog(result.output);
    setSim(result.state);
  };

  const doPop = () => {
    const result = stashPop(sim);
    appendLog(result.output);
    setSim(result.state);
  };

  const doResolve = (name, choice) => {
    const result = resolveConflict(sim, name, choice);
    appendLog(result.output);
    setSim(result.state);
  };

  const doAbort = () => {
    const result = abortMerge(sim);
    appendLog(result.output);
    setSim(result.state);
  };

  const reset = () => {
    setSim(createState());
    setSelected([]);
    setStep(0);
    setCommitMsg('Initial commit');
    setLog([{ id: logId.current, text: 'Reset — fresh folder, three new files, no repo yet.' }]);
    logId.current += 1;
  };

  const toggleSelect = (name) => {
    setSelected((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  };

  const toggleReveal = (key) => setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));

  const c = counts(sim);
  const tip = sim.branches[sim.branch]?.tip ?? null;
  const headCommit = tip ? commitById(sim, tip) : null;
  const nextCmd = step < COMMAND_IDS.length ? COMMANDS[step] : null;
  const history = [...sim.commits].reverse().slice(0, 5);

  // Generated commit/stash messages and terminal lines come from the engine
  // with values baked in; re-template them here so they follow the chosen
  // language. Commands, file names, branch names and ids stay verbatim, and
  // a message the learner typed is shown exactly as typed.
  const translateCommitMessage = (message) => {
    let m = /^Update (.+)$/.exec(message);
    if (m) return m[1] === 'files' ? tr('Update files') : tr('Update {files}', { files: m[1] });
    m = /^Merge branch '(.+)' into (\S+)$/.exec(message);
    if (m) return tr("Merge branch '{source}' into {branch}", { source: m[1], branch: m[2] });
    return tr(message);
  };

  const translateStashMessage = (message) => {
    let m = /^WIP on (\S+): no commits yet$/.exec(message);
    if (m) return tr('WIP on {branch}: no commits yet', { branch: m[1] });
    m = /^WIP on (\S+): (\S+) (.+)$/.exec(message);
    if (m) return tr('WIP on {branch}: {tip} {message}', { branch: m[1], tip: m[2], message: translateCommitMessage(m[3]) });
    return tr(message);
  };

  const translateLogLine = (text) => {
    let m;
    if ((m = /^\$ git commit -m "(.*)"$/.exec(text))) return `$ git commit -m "${translateCommitMessage(m[1])}"`;
    if (text.startsWith('$ ')) return text;
    if ((m = /^\((git \w+) comes later — finish step (\d+) first, or switch to Free play\.\)$/.exec(text))) return tr('({command} comes later — finish step {step} first, or switch to Free play.)', { command: m[1], step: m[2] });
    if ((m = /^On branch (\S+)$/.exec(text))) return tr('On branch {branch}', { branch: m[1] });
    if ((m = /^Your branch is up to date with 'origin\/(\S+)'\.$/.exec(text))) return tr("Your branch is up to date with 'origin/{branch}'.", { branch: m[1] });
    if ((m = /^Your branch is ahead of 'origin\/(\S+)' by (\d+) commits?\.$/.exec(text))) return tr(m[2] === '1' ? "Your branch is ahead of 'origin/{branch}' by {n} commit." : "Your branch is ahead of 'origin/{branch}' by {n} commits.", { branch: m[1], n: m[2] });
    if ((m = /^Your branch is behind 'origin\/(\S+)' by (\d+) commits?, and can be fast-forwarded\.$/.exec(text))) return tr(m[2] === '1' ? "Your branch is behind 'origin/{branch}' by {n} commit, and can be fast-forwarded." : "Your branch is behind 'origin/{branch}' by {n} commits, and can be fast-forwarded.", { branch: m[1], n: m[2] });
    if ((m = /^Your branch and 'origin\/(\S+)' have diverged, and have (\d+) and (\d+) different commits? each, respectively\.$/.exec(text))) return tr(m[2] === '1' && m[3] === '1' ? "Your branch and 'origin/{branch}' have diverged, and have {ahead} and {behind} different commit each, respectively." : "Your branch and 'origin/{branch}' have diverged, and have {ahead} and {behind} different commits each, respectively.", { branch: m[1], ahead: m[2], behind: m[3] });
    if ((m = /^Your branch is based on 'origin\/(\S+)', but the upstream is gone\.$/.exec(text))) return tr("Your branch is based on 'origin/{branch}', but the upstream is gone.", { branch: m[1] });
    if ((m = /^\tnew file:   (.+)$/.exec(text))) return tr('\tnew file:   {name}', { name: m[1] });
    if ((m = /^\tmodified:   (.+)$/.exec(text))) return tr('\tmodified:   {name}', { name: m[1] });
    if ((m = /^Nothing to merge — (\S+) has no commits yet\.$/.exec(text))) return tr('Nothing to merge — {source} has no commits yet.', { source: m[1] });
    if ((m = /^Updating (.+)\.\.(\S+)$/.exec(text))) return tr('Updating {from}..{to}', { from: tr(m[1]), to: m[2] });
    if ((m = /^(\S+) now points at (\S+) — no merge commit needed\.$/.exec(text))) return tr('{branch} now points at {tip} — no merge commit needed.', { branch: m[1], tip: m[2] });
    if ((m = /^Auto-merging (.+)$/.exec(text))) return tr('Auto-merging {files}', { files: m[1] });
    if ((m = /^CONFLICT \(content\): Merge conflict in (.+)$/.exec(text))) return tr('CONFLICT (content): Merge conflict in {files}', { files: m[1] });
    if ((m = /^ (c\d+) (.+)$/.exec(text))) return ` ${m[1]} ${translateCommitMessage(m[2])}`;
    if ((m = /^Staged: (.+)$/.exec(text))) return tr('Staged: {files}', { files: m[1] });
    if ((m = /^\[(\S+)( \(root-commit\))? (c\d+)\] (.+)$/.exec(text))) return tr(m[2] ? '[{branch} (root-commit) {id}] {message}' : '[{branch} {id}] {message}', { branch: m[1], id: m[3], message: translateCommitMessage(m[4]) });
    if ((m = /^ (\d+) files? changed — a snapshot, not a diff\.$/.exec(text))) return tr(m[1] === '1' ? ' {n} file changed — a snapshot, not a diff.' : ' {n} files changed — a snapshot, not a diff.', { n: m[1] });
    if ((m = /^fatal: A branch named '(.+)' already exists\.$/.exec(text))) return tr("fatal: A branch named '{branch}' already exists.", { branch: m[1] });
    if ((m = /^Created branch '(.+)' at (\S+)\.$/.exec(text))) return tr("Created branch '{branch}' at {tip}.", { branch: m[1], tip: m[2] });
    if ((m = /^Created branch '(.+)' \(no commits yet\)\.$/.exec(text))) return tr("Created branch '{branch}' (no commits yet).", { branch: m[1] });
    if ((m = /^error: pathspec '(.+)' did not match any file\(s\) known to git$/.exec(text))) return tr("error: pathspec '{branch}' did not match any file(s) known to git", { branch: m[1] });
    if ((m = /^Switched to branch '(.+)'$/.exec(text))) return tr("Switched to branch '{branch}'", { branch: m[1] });
    if ((m = /^HEAD is now on (\S+) \(no commits yet\)\.$/.exec(text))) return tr('HEAD is now on {branch} (no commits yet).', { branch: m[1] });
    if ((m = /^HEAD is now on (\S+) \((\S+) (.+)\)\.$/.exec(text))) return tr('HEAD is now on {branch} ({tip} {message}).', { branch: m[1], tip: m[2], message: translateCommitMessage(m[3]) });
    if ((m = /^error: no branch '(.+)' to merge — create it with `git branch` first\.$/.exec(text))) return tr("error: no branch '{source}' to merge — create it with `git branch` first.", { source: m[1] });
    if ((m = /^Saved working directory and index state (.+)$/.exec(text))) return tr('Saved working directory and index state {message}', { message: translateStashMessage(m[1]) });
    if ((m = /^Untracked files left in place \((.+)\) — stash does not take them by default\.$/.exec(text))) return tr('Untracked files left in place ({files}) — stash does not take them by default.', { files: m[1] });
    if ((m = /^Branch '(.+)' set up to track remote branch '(.+)' from 'origin'\.$/.exec(text))) return tr("Branch '{branch}' set up to track remote branch '{remote}' from 'origin'.", { branch: m[1], remote: m[2] });
    if ((m = /^ \* \[new branch\]      (\S+) -> (\S+)$/.exec(text))) return tr(' * [new branch]      {branch} -> {remote}', { branch: m[1], remote: m[2] });
    if ((m = /^ ! \[rejected\]        (\S+) -> (\S+) \(fetch first\)$/.exec(text))) return tr(' ! [rejected]        {branch} -> {remote} (fetch first)', { branch: m[1], remote: m[2] });
    if ((m = /^error: failed to push some refs to '(.+)'$/.exec(text))) return tr("error: failed to push some refs to '{url}'", { url: m[1] });
    if ((m = /^Unknown command: (.+)$/.exec(text))) return tr('Unknown command: {command}', { command: m[1] });
    if ((m = /^No such file: (.+)$/.exec(text))) return tr('No such file: {name}', { name: m[1] });
    if ((m = /^✎ (\S+) edited in the working tree \(v(\d+)\) — now ([\w+]+)\.$/.exec(text))) return tr('✎ {name} edited in the working tree (v{version}) — now {status}.', { name: m[1], version: m[2], status: tr(m[3]) });
    if ((m = /^\(Teammate pushed (\S+) 'polish checkout styles' to origin\/main\.\)$/.exec(text))) return tr("(Teammate pushed {id} '{message}' to origin/main.)", { id: m[1], message: tr('polish checkout styles') });
    if ((m = /^Changes restored from (\S+): (.+)$/.exec(text))) return tr('Changes restored from {id}: {files}', { id: m[1], files: m[2] });
    if ((m = /^Dropped (\S+) \((.+)\)$/.exec(text))) return tr('Dropped {id} ({message})', { id: m[1], message: translateStashMessage(m[2]) });
    if ((m = /^(\S+) is not conflicted\.$/.exec(text))) return tr('{name} is not conflicted.', { name: m[1] });
    if ((m = /^Resolved (\S+) — kept the current-branch version\.$/.exec(text))) return tr('Resolved {name} — kept the current-branch version.', { name: m[1] });
    if ((m = /^Resolved (\S+) — kept the (.+) version\.$/.exec(text))) return tr('Resolved {name} — kept the {source} version.', { name: m[1], source: m[2] });
    if ((m = /^All conflicts resolved — merge commit (\S+) created\.$/.exec(text))) return tr('All conflicts resolved — merge commit {id} created.', { id: m[1] });
    return tr(text);
  };

  const graphCommits = sim.commits;
  const graphPos = new Map(graphCommits.map((commit, i) => [commit.id, {
    x: 36 + i * 72,
    y: commit.author === 'teammate' ? 74 : 34,
  }]));
  const graphWidth = Math.max(320, 72 + graphCommits.length * 72);
  const selectedCommitObj = selectedCommit ? commitById(sim, selectedCommit) : null;

  const metric = (label, value, tone) => (
    <div className="rounded-xl border border-black/10 glass-1 px-2 py-1.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-3">{tr(label)}</p>
      <p className={`mt-0.5 text-base font-bold tabular-nums ${tone || 'text-ink-1'}`}>{value}</p>
    </div>
  );

  const fileChip = (name) => {
    const status = fileStatus(sim, name);
    const meta = STATUS_META[status];
    const version = sim.files[name].working;
    const selectable = status !== 'clean' && fileZone(sim, name) === 'working';
    const isSelected = selected.includes(name);
    const chip = (
      <>
        <span className="font-mono text-[12px] font-bold text-ink-1">{name}</span>
        <span className="text-[11px] tabular-nums text-ink-3">v{version}</span>
        <span className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${meta.cls}`}>{tr(meta.label)}</span>
      </>
    );
    const cls = `flex flex-wrap items-center gap-x-1.5 gap-y-0.5 rounded-lg border px-2 py-1.5 text-left ${isSelected ? 'border-violet-500 bg-violet-500/10 ring-1 ring-violet-500' : 'border-black/10 bg-white'}`;
    return selectable ? (
      <button key={name} type="button" onClick={() => toggleSelect(name)} aria-pressed={isSelected} title={tr('Click to select for git add')} className={cls}>
        {chip}
      </button>
    ) : (
      <div key={name} className={cls}>{chip}</div>
    );
  };

  // One screen on desktop: the ten commands on the left, counters + the
  // four-zone diagram in the middle, the terminal + stash on the right.
  // On narrow screens the rails stack in reading order.
  return (
    <div>
      <div className="min-h-11 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4">
          {/* Middle: counters, conflict banner, four zones, branches */}
          <div className="min-w-0">
            {sim.conflict && (
              <div className="mb-3 rounded-xl border border-red-500/40 bg-red-500/5 p-3" role="alert">
                <p className="flex items-start gap-2 text-[13px] leading-snug text-red-700">
                  <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                  <span>
                    <strong>{tr('Merge conflict in {files}.', { files: sim.conflict.files.join(', ') })}</strong> {tr('Both sides changed the same lines — pick which version to keep for each file. Real Git makes you edit the <<<<<<< markers out, then')} <code>git add</code> {tr('+ commit.')}
                  </span>
                </p>
                <div className="mt-2 space-y-1.5">
                  {sim.conflict.files.map((name) => (
                    <div key={name} className="flex flex-wrap items-center gap-2 text-[13px]">
                      <span className="font-mono font-bold text-ink-1">{name}</span>
                      <button type="button" onClick={() => doResolve(name, 'ours')} className="min-h-11 rounded-lg border border-black/10 bg-white px-2 py-1 font-semibold text-ink-1">
                        {tr('Keep {branch}', { branch: sim.branch })}
                      </button>
                      <button type="button" onClick={() => doResolve(name, 'theirs')} className="min-h-11 rounded-lg border border-black/10 bg-white px-2 py-1 font-semibold text-ink-1">
                        {tr('Keep {branch}', { branch: sim.conflict.source })}
                      </button>
                    </div>
                  ))}
                </div>
                <button type="button" onClick={doAbort} className="min-h-11 mt-2 rounded-lg border border-black/10 px-2 py-1 text-[12px] font-semibold text-ink-1">
                  {tr('Abort merge')}
                </button>
              </div>
            )}

            <div className="grid grid-cols-4 gap-2">
              {metric('modified', c.modified, c.modified > 0 ? 'text-amber-700' : 'text-ink-1')}
              {metric('staged', c.staged, c.staged > 0 ? 'text-violet-700' : 'text-ink-1')}
              {metric('ahead', c.ahead, c.ahead > 0 ? 'text-amber-700' : 'text-ink-1')}
              {metric('behind', c.behind, c.behind > 0 ? 'text-red-700' : 'text-ink-1')}
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {metric('branch', sim.branch)}
              {metric('HEAD', headCommit ? headCommit.id : '—')}
              {metric('stash', c.stashed)}
            </div>

            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Working tree → staging → local repo → remote origin')}</p>
              <p className="mt-0.5 text-[11px] text-ink-3">{tr('Click a file in the working tree to select it for git add.')}</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {ZONES.map((zone) => {
                  const files = SEED_FILES.filter((name) => fileZone(sim, name) === zone.id);
                  return (
                    <div key={zone.id} className="min-w-0 rounded-xl border border-black/10 bg-white p-2.5">
                      <p className="text-[12px] font-bold text-ink-1">{tr(zone.label)}</p>
                      <p className="text-[11px] leading-snug text-ink-3">{tr(zone.blurb)}</p>
                      <div className="mt-2 space-y-1.5">
                        {files.length === 0 ? (
                          <p className="text-[12px] italic text-ink-3">{tr('— empty —')}</p>
                        ) : (
                          files.map((name) => fileChip(name))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2 text-xs leading-snug text-ink-2">
                {sim.initialized
                  ? tr('On branch {branch} — HEAD is {head}.', { branch: sim.branch, head: headCommit ? `${headCommit.id} “${translateCommitMessage(headCommit.message)}”` : tr('nothing committed yet') })
                  : tr('No repo yet — run git init. The files exist on disk, but Git does not track them.')}
              </p>
            </div>

            <div className="mt-3 rounded-xl border border-black/10 glass-1 p-3">
              <div className="flex items-baseline justify-between">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Branches & history')}</p>
                <p className="flex items-center gap-1 text-[11px] text-ink-3"><GitBranch size={12} /> origin/main {sim.remoteTip || '—'}</p>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {Object.entries(sim.branches).map(([name, branch]) => (
                  <span key={name} className={`rounded-full border px-2 py-0.5 font-mono text-[12px] font-semibold ${sim.branch === name ? 'border-violet-500 bg-violet-500/10 text-violet-800' : 'border-black/10 bg-white text-ink-2'}`}>
                    {name} {branch.tip || '—'}{sim.branch === name ? ' ← HEAD' : ''}
                  </span>
                ))}
              </div>
              {graphCommits.length > 0 && (
                <svg viewBox={`0 0 ${graphWidth} 104`} className="mt-2 w-full" role="img" aria-label={tr('Commit graph: every commit, its parents, and where each branch points')}>
                  {graphCommits.flatMap((commit) => commit.parents.map((parentId) => {
                    const from = graphPos.get(parentId); const to = graphPos.get(commit.id);
                    if (!from || !to) return null;
                    return <path key={`${parentId}-${commit.id}`} d={`M ${from.x} ${from.y} C ${from.x + 30} ${from.y}, ${to.x - 30} ${to.y}, ${to.x} ${to.y}`} fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />;
                  }))}
                  {graphCommits.map((commit) => {
                    const pos = graphPos.get(commit.id);
                    const tips = Object.entries(sim.branches).filter(([, b]) => b.tip === commit.id).map(([name]) => name);
                    if (sim.remoteTip === commit.id) tips.push('origin/main');
                    return (
                      <g key={commit.id} onClick={() => setSelectedCommit(commit.id)} style={{ cursor: 'pointer' }} role="button" aria-label={tr('Select commit {id}', { id: commit.id })}>
                        <circle cx={pos.x} cy={pos.y} r="22" fill="transparent" />
                        <circle cx={pos.x} cy={pos.y} r="11" fill={selectedCommit === commit.id ? '#7C3AED' : commit.author === 'teammate' ? '#F59E0B' : '#FFFFFF'} stroke="#7C3AED" strokeWidth="2" />
                        <text x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={selectedCommit === commit.id ? '#FFFFFF' : '#111827'}>{commit.id}</text>
                        {tips.length > 0 && <text x={pos.x} y={pos.y - 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="#5B21B6">{tips.join(' · ')}{sim.branch && tips.includes(sim.branch) ? ' ← HEAD' : ''}</text>}
                      </g>
                    );
                  })}
                </svg>
              )}
              {history.length === 0 ? (
                <p className="mt-2 text-[13px] text-ink-3">{tr('No commits yet. Stage the files and commit to start the history.')}</p>
              ) : (
                <ul className="mt-2 space-y-1">
                  {history.map((commit) => (
                    <li key={commit.id}>
                    <button type="button" onClick={() => setSelectedCommit(commit.id)} aria-pressed={selectedCommit === commit.id} className={`min-h-11 flex w-full flex-wrap items-baseline gap-2 rounded-lg px-2 py-1 text-left text-[13px] ${selectedCommit === commit.id ? 'bg-violet-500/10 ring-1 ring-violet-500' : ''}`}>
                      <span className="font-mono font-bold text-ink-1">{commit.id}</span>
                      <span className="text-ink-2">{translateCommitMessage(commit.message)}</span>
                      {commit.parents.length > 1 && <span className="rounded-full bg-slate-200/70 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700">{tr('merge')}</span>}
                      {commit.author === 'teammate' && <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">{tr('teammate')}</span>}
                    </button>
                  </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

                <div className="flex min-w-0 flex-col gap-4">
          <aside aria-label={tr('Git mission')} className="rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-3">{tr('Git mission')}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-ink-1">{tr('Move one change through all four areas')}</h3>
            <p className="mt-1 text-[13px] leading-snug text-ink-2">{tr('Edit, stage, commit, branch, merge, stash, pull and push. Tap a commit in the graph — or pick it below — to inspect its parents.')}</p>
            <p className="mt-2 rounded-lg border-l-4 border-amber-500 bg-amber-500/5 px-2.5 py-2 text-[13px] font-semibold leading-snug text-ink-1" role="status" aria-live="polite">
              {sim.conflict ? tr('Merge conflict in {files} — resolve it on the stage, or abort.', { files: sim.conflict.files.join(', ') }) : tr('Branch {branch} · HEAD {head} · {modified} modified · {staged} staged · {ahead} ahead · {behind} behind.', { branch: sim.branch, head: headCommit ? headCommit.id : '—', modified: c.modified, staged: c.staged, ahead: c.ahead, behind: c.behind })}
            </p>
            <label className="mt-2 block">
              <span className="text-[13px] font-semibold text-ink-1">{tr('Selected commit')}</span>
              <select value={selectedCommit} onChange={(e) => setSelectedCommit(e.target.value)} aria-label={tr('Selected commit')} disabled={graphCommits.length === 0} className="mt-0.5 min-h-11 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] font-semibold text-ink-1 disabled:opacity-40">
                <option value="">{graphCommits.length === 0 ? tr('No commits yet') : tr('Pick a commit')}</option>
                {graphCommits.map((commit) => <option key={commit.id} value={commit.id}>{commit.id} — {translateCommitMessage(commit.message)}</option>)}
              </select>
            </label>
            {selectedCommitObj && (
              <p className="mt-1.5 text-[12px] leading-snug text-ink-2">{tr('{id} · parents: {parents} · author: {author}', { id: selectedCommitObj.id, parents: selectedCommitObj.parents.join(', ') || tr('none (root commit)'), author: tr(selectedCommitObj.author) })}</p>
            )}
            {sim.conflict ? (
              <button type="button" onClick={doAbort} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Abort the merge')}</button>
            ) : mode === 'guided' && nextCmd ? (
              <button type="button" onClick={() => run(nextCmd.id)} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Run next step: {command}', { command: nextCmd.label })}</button>
            ) : (
              <button type="button" onClick={reset} className="glass-btn mt-2 min-h-11 w-full rounded-lg px-2 py-2 text-[13px] font-semibold">{tr('Start a fresh repo')}</button>
            )}
          </aside>

<div className="flex min-w-0 flex-col gap-4">
          {/* Left rail: mode, guided step, the ten commands, edit, reset */}
          <div className="rounded-xl glass-1 p-3">
            <div className="flex overflow-hidden rounded-lg border border-black/10" role="group" aria-label={tr('Simulator mode')}>
              {[
                { id: 'guided', label: 'Guided story' },
                { id: 'free', label: 'Free play' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  aria-pressed={mode === m.id}
                  className={`min-h-11 flex-1 px-2 py-1.5 text-[13px] font-semibold ${mode === m.id ? 'glass-btn rounded-none' : 'glass-1 text-ink-2'}`}
                >
                  {tr(m.label)}
                </button>
              ))}
            </div>
            {mode === 'guided' && (
              <p className="mt-2 text-xs leading-snug text-ink-2">
                {nextCmd ? (
                  <>
                    <strong className="text-ink-1">{tr('Step {step} of 10 — {command}.', { step: step + 1, command: nextCmd.label })}</strong> {tr(nextCmd.hint)}
                  </>
                ) : (
                  <>
                    <strong className="text-ink-1">{tr('Story complete.')}</strong> {tr('All ten commands run — switch to Free play and try the exercises below.')}
                  </>
                )}
              </p>
            )}
            {mode === 'free' && (
              <p className="mt-2 text-xs leading-snug text-ink-2">
                {tr('Free play — run the commands in any order. Try the exercises below.')}
              </p>
            )}

            <div className="mt-3 space-y-1.5">
              {COMMANDS.map((cmd, idx) => {
                const locked = mode === 'guided' && idx > step;
                const done = mode === 'guided' && idx < step;
                const isNext = mode === 'guided' && idx === step;
                return (
                  <button
                    key={cmd.id}
                    type="button"
                    onClick={() => run(cmd.id)}
                    disabled={locked}
                    aria-label={cmd.label}
                    title={locked ? tr('Finish the earlier steps first, or switch to Free play.') : tr(cmd.blurb)}
                    className={`min-h-11 w-full rounded-lg px-2 py-1.5 text-left transition ${isNext ? 'glass-btn' : 'border border-black/10 glass-1 text-ink-1'} ${locked ? 'cursor-not-allowed opacity-40' : ''}`}
                  >
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[13px] font-bold">{cmd.label}</span>
                      {done && <span className="text-[11px] font-bold text-emerald-700">{tr('✓ done')}</span>}
                      {isNext && <span className="text-[11px] font-bold">{tr('← next')}</span>}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-ink-2">{tr(cmd.blurb)}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 border-t border-black/10 pt-3">
              <label className="block">
                <span className="text-[13px] font-semibold text-ink-1">{tr('Commit message')}</span>
                <input
                  type="text"
                  value={commitMsg === 'Initial commit' ? tr('Initial commit') : commitMsg}
                  onChange={(e) => setCommitMsg(e.target.value)}
                  placeholder={translateCommitMessage(defaultMsg)}
                  aria-label={tr('Commit message')}
                  className="mt-0.5 w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-[13px] text-ink-1"
                />
              </label>
              <p className="mt-1 text-[11px] leading-snug text-ink-3">{tr('Used by git commit. Empty means the default: “{message}”.', { message: translateCommitMessage(defaultMsg) })}</p>
            </div>

            <div className="mt-3 border-t border-black/10 pt-3">
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Edit a file')}</p>
              <div className="mt-2 flex gap-1.5">
                <label className="sr-only" htmlFor="git-edit-file">{tr('File to edit')}</label>
                <select
                  id="git-edit-file"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  aria-label={tr('File to edit')}
                  className="min-w-0 flex-1 rounded-lg border border-black/10 bg-white px-2 py-1.5 font-mono text-[13px] font-semibold text-ink-1"
                >
                  {SEED_FILES.map((name) => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
                <button type="button" onClick={doEdit} className="min-h-11 glass-btn shrink-0 rounded-lg px-3 py-1.5 text-[13px] font-semibold">
                  {tr('Edit file')}
                </button>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-ink-3">{tr('Edits the working tree — the change only reaches a commit through add + commit.')}</p>
            </div>

            <button type="button" onClick={reset} className="min-h-11 mt-3 w-full rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold text-ink-1">
              {tr('Reset — fresh folder')}
            </button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          {/* Right rail: terminal, stash, remote */}
          <div className="flex flex-col lg:flex-1">
            <p className="mb-1 text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Terminal — every command, echoed')}</p>
            <pre ref={termRef} className="max-h-80 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-[#002B36] p-3 font-mono text-[11px] leading-relaxed text-[#859900] lg:min-h-80 lg:max-h-none lg:flex-1 lg:basis-0">
              {log.map((entry) => translateLogLine(entry.text)).join('\n')}
            </pre>
          </div>

          <div className="rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Stash')}</p>
            {sim.stash.length === 0 ? (
              <p className="mt-1.5 text-[13px] text-ink-3">{tr('Nothing stashed. Stash shelves tracked changes without committing them.')}</p>
            ) : (
              <ul className="mt-1.5 space-y-1.5">
                {sim.stash.map((entry) => (
                  <li key={entry.id} className="text-[13px] leading-snug text-ink-2">
                    <span className="font-mono font-bold text-ink-1">{entry.id}</span> — {translateStashMessage(entry.message)}
                    <span className="block text-[12px] text-ink-3">{tr('holds: {files}', { files: Object.keys(entry.files).join(', ') })}</span>
                  </li>
                ))}
              </ul>
            )}
            <button type="button" onClick={doPop} disabled={sim.stash.length === 0} className="min-h-11 mt-2 w-full rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold text-ink-1 disabled:cursor-not-allowed disabled:opacity-40">
              git stash pop
            </button>
            <p className="mt-1 text-[11px] leading-snug text-ink-3">{tr('Reapplies the newest entry and drops it from the list.')}</p>
          </div>

          <div className="rounded-xl border border-black/10 glass-1 p-3">
            <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Remote — origin')}</p>
            <p className="mt-1.5 text-[13px] leading-snug text-ink-2">
              {sim.remoteTip
                ? `${tr('origin/main is at {tip}.', { tip: sim.remoteTip })} ${c.behind > 0 ? tr(c.behind === 1 ? '{n} commit behind you.' : '{n} commits behind you.', { n: c.behind }) : tr('You are up to date with origin.')}`
                : tr('Origin is empty — nothing has been pushed yet.')}
            </p>
            <button
              type="button"
              onClick={doTeammate}
              disabled={!sim.remoteTip}
              title={sim.remoteTip ? tr('A teammate pushes a commit to origin/main.') : tr('Push once so origin has history to build on.')}
              className="min-h-11 mt-2 w-full rounded-lg border border-black/10 glass-1 px-2 py-1.5 text-[13px] font-semibold text-ink-1 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {tr('Teammate pushes to origin')}
            </button>
            <p className="mt-1 text-[11px] leading-snug text-ink-3">{tr('A teammate lands a commit on origin/main — try pushing after that.')}</p>
          </div>
        </div>
        </div>
      </div>

      {/* Below the fold: the lab itself — brief, exercises, debrief. */}
      <div className="mt-8 space-y-6">
        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Lab brief — the Git workflow')}</summary>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">
            {tr('Three files, ten commands, four places a change can live. Drive the repo above: edit files, stage exactly what the next commit should hold, branch for a feature, merge it back, shelve work with the stash, and keep origin in sync — including the day a teammate pushes first.')}
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Objectives')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li>{tr('Follow a change through the four areas: working tree → staging area → local repo → remote origin.')}</li>
                <li>{tr('Stage exactly what the next commit should hold — and nothing else.')}</li>
                <li>{tr('Branch, switch, and merge — and tell a fast-forward from a merge commit.')}</li>
                <li>{tr('Shelve work with stash and bring it back with pop.')}</li>
                <li>{tr('Push, pull, and the rejected push: what to do when origin moves first.')}</li>
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{tr('Exam lens')}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
                <li><strong className="text-ink-1">{tr('Three areas')}</strong> {tr('— working directory, staging area (index), repository (.git).')}</li>
                <li><strong className="text-ink-1">{tr('Commit = snapshot')}</strong> {tr('— staged files + message + parent; Git stores snapshots, not diffs.')}</li>
                <li><strong className="text-ink-1">{tr('Branch + HEAD')}</strong> {tr('— a branch is a lightweight pointer; HEAD points at the current branch.')}</li>
                <li><strong className="text-ink-1">{tr('Pull = fetch + merge')}</strong> {tr('— fetch downloads without merging; pull merges it in.')}</li>
                <li><strong className="text-ink-1">{tr('Push rejected')}</strong> {tr('— the remote has work you lack; pull first, never force-push shared history.')}</li>
              </ul>
            </div>
          </div>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Exercises — in order')}</summary>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-2">
            <li>
              <strong className="text-ink-1">{tr('Run the guided story.')}</strong> {tr('In Guided story mode, run the ten commands in order and read every terminal line. Watch each file travel Working Tree → Staging → Local Repo → Remote Origin.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Stage only cart.js.')}</strong> {tr('Reset, init, then click cart.js in the Working Tree to select it and run git add.')} <code>git status</code> {tr('shows only cart.js staged — commit records just that file, and app.js and style.css stay untracked.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Push and watch ahead / behind.')}</strong> {tr('After the first commit, push — it sets the upstream, Ahead drops to 0, and the files move to the Remote zone. Commit again and watch Ahead climb back to 1.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Stash, switch, pop.')}</strong> {tr('Edit style.css, stash it (the tree goes clean), switch to feature and back, then pop the stash — the change comes back.')}
            </li>
            <li>
              <strong className="text-ink-1">{tr('Push rejected.')}</strong> {tr('Push once, then click “Teammate pushes to origin”, edit app.js, add, commit, and push — rejected. Pull (fetch + merge), then push again: it goes through.')}
            </li>
          </ol>
        </details>

        <details className="rounded-xl glass-1 p-4">
          <summary className="cursor-pointer text-base font-bold text-ink-1">{tr('Debrief — what you should have seen')}</summary>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-2">
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('A file lives in exactly one zone at a time: edit it and it falls back to the Working Tree; add moves it to Staging; commit moves it to the Local Repo; push moves it to Remote.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Commit records only what is staged — editing after add leaves the file both staged and modified.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Merging an untouched main fast-forwards (the pointer just moves); merging after both sides moved creates a merge commit with two parents.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Stash takes tracked changes only — untracked files stay in the working tree.')}</li>
            <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" /> {tr('Push is rejected while origin is ahead of you; pull merges their work in first, then push succeeds.')}</li>
          </ul>
          <h4 className="mt-4 text-sm font-bold text-ink-1">{tr('Check yourself')}</h4>
          <div className="mt-2 space-y-2">
            {CHECK_YOURSELF.map((item, i) => (
              <div key={item.q} className="rounded-lg border border-black/10 p-3">
                <p className="text-sm font-semibold text-ink-1">{tr(item.q)}</p>
                {revealed[i] ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{tr(item.a)}</p>
                ) : (
                  <button type="button" onClick={() => toggleReveal(i)} className="min-h-11 mt-1.5 rounded-lg border border-black/10 px-2 py-1 text-xs font-semibold text-ink-1">
                    {tr('Reveal answer')}
                  </button>
                )}
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
