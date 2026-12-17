import React, { useRef, useState } from 'react';
import { ShieldCheck, RotateCcw, Eye } from 'lucide-react';
import { Button } from '@/components/ui-glass';
import {
  buildApplyCommands,
  buildDenyAnyCommands,
  buildDenyGuestCommands,
  buildPermitAnyCommands,
  buildRecoverAcl20Commands,
  buildShowAccessListsCommands,
  runCommandSequence,
  withR1Connect,
} from './firewallCommands';
import { useLanguage } from '@/i18n/LanguageContext';
import { translate } from '@/i18n/locales';

// Firewall console for Operation Broken Shield: buttons that issue the
// canonical IOS commands through onExec (one exec call per command, in
// order), plus a live read-back of the current rules from the lab session.
// The console never invents state — `rules` is the session's own
// findings.config, refreshed after every exec/validate.
//
// The "Try deny-any" button is the deliberate wrong move: it rebuilds list 10
// with deny-any ahead of permit-any, so the student watches the trusted PC
// lose the server too. Recovery is "Recover with ACL 20" (a corrected list 20
// re-applied, replacing list 10 on the interface) or "Reset the lab"
// (labsApi.reset via onReset). Re-adding permit-any does NOT recover —
// first-match wins, so a trailing permit-any never fires after a deny-any.
// Every button sequence is prefixed with `connect R1`: the traffic tests
// leave the console on a PC, and IOS commands on a PC console fail.

// findings.config keys (validators) -> human-readable rule lines.
// deny/permit lines are IOS code and stay English; the applied line is
// prose and localizes.
const RULE_LINES = [
  ['acl_denies_guest', 'deny host 192.168.1.20 (GUEST)'],
  ['acl_permits_others', 'permit any'],
  ['acl_applied', 'applied outbound on Gi0/1', 'firewall.appliedOutbound'],
];

export function rulesSummary(config = {}, lang = 'en') {
  return RULE_LINES.filter(([key]) => config[key])
    .map(([, label, labelKey]) => (labelKey ? translate(lang, labelKey) : label));
}

export default function FirewallConsole({
  rules = {},
  onExec,
  onReset,
  onInspectFirewall,
  busy = false,
  disabled = false,
}) {
  const { t, lang } = useLanguage();
  const [running, setRunning] = useState(null);
  // Synchronous guard: React state does not land before the next tap, so a
  // second rapid tap would still see `running` as null and start a second
  // sequence. The ref is set before the first await, so the second tap is
  // dropped. (The live bug: two concurrent sequences interleaved their
  // execs, and the second sequence's `connect R1` reset the shared shell
  // mode mid-flight, so the first sequence's access-list line was rejected
  // with "% Invalid input detected" and the deny rule never landed.)
  const runningRef = useRef(null);
  const [lastOutput, setLastOutput] = useState('');
  const [error, setError] = useState('');

  const run = async (name, commands) => {
    if (!onExec || busy || disabled || runningRef.current) return;
    runningRef.current = name;
    setRunning(name);
    setError('');
    try {
      const results = await runCommandSequence(onExec, withR1Connect(commands));
      setLastOutput(results.map((r) => r.output).filter(Boolean).join('\n'));
    } catch (e) {
      setError(e.message || t('common.commandFailed'));
    } finally {
      runningRef.current = null;
      setRunning(null);
    }
  };

  // While any sequence runs, every console button is disabled: a second tap
  // (on any button, including Reset and Inspect) must wait for the
  // in-flight sequence to finish.
  const consoleBusy = busy || disabled || running !== null;

  const active = rulesSummary(rules, lang);
  const isRunning = (name) => running === name;

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-black/10 bg-white/60 p-3">
        <h3 className="text-small font-semibold text-ink-1">{t('firewall.currentRules')}</h3>
        <p className="mt-0.5 text-caption text-ink-2">{t('firewall.firstMatch')}</p>
        {active.length > 0 ? (
          <ol className="mt-2 space-y-2" aria-label={t('firewall.rulesAria')}>
            {active.map((line, i) => {
              const kind = line.startsWith('deny') ? 'DENY' : line.startsWith('permit') ? 'PERMIT' : 'APPLY';
              const chipLabel = t(`firewall.chip.${kind.toLowerCase()}`);
              const chip = kind === 'DENY'
                ? 'bg-red-500/15 text-red-600'
                : kind === 'PERMIT'
                  ? 'bg-emerald-500/15 text-emerald-600'
                  : 'bg-sky-500/15 text-sky-600';
              const edge = kind === 'DENY' ? 'border-l-red-500' : kind === 'PERMIT' ? 'border-l-emerald-500' : 'border-l-sky-500';
              return (
                <li key={line} className={`flex items-center gap-2 rounded-lg border border-black/10 border-l-4 ${edge} bg-white/70 px-2.5 py-2`}>
                  <span className="text-caption font-bold text-ink-2">{String(i + 1).padStart(2, '0')}</span>
                  <span className={`rounded px-1.5 py-0.5 text-caption font-bold ${chip}`}>{chipLabel}</span>
                  <span className="min-w-0 flex-1 break-words font-mono text-small text-ink-1">{line}</span>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="mt-2 text-small text-ink-2">{t('firewall.noRules')}</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button size="sm" icon={ShieldCheck} onClick={() => run('deny-guest', buildDenyGuestCommands({ rebuild: rules.acl_permits_others && !rules.acl_denies_guest }))} loading={isRunning('deny-guest')} disabled={consoleBusy}>
          {t('firewall.denyGuest')}
        </Button>
        <Button size="sm" variant="secondary" onClick={() => run('permit-any', buildPermitAnyCommands())} loading={isRunning('permit-any')} disabled={consoleBusy}>
          {t('firewall.permitAny')}
        </Button>
        <Button size="sm" variant="secondary" onClick={() => run('apply', buildApplyCommands())} loading={isRunning('apply')} disabled={consoleBusy}>
          {t('firewall.applyOut')}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => run('show', buildShowAccessListsCommands())} loading={isRunning('show')} disabled={consoleBusy}>
          {t('firewall.showLists')}
        </Button>
        {onInspectFirewall && (
          <Button size="sm" variant="ghost" icon={Eye} onClick={onInspectFirewall} disabled={consoleBusy}>
            {t('firewall.inspect')}
          </Button>
        )}
      </div>

      <div className="rounded-xl border border-warning/30 bg-warning/5 p-3">
        <p className="text-small font-semibold text-ink-1">{t('firewall.wrongMoveTitle')}</p>
        <p className="mt-1 text-small text-ink-2">{t('firewall.wrongMoveBody')}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Button size="sm" variant="secondary" onClick={() => run('deny-any', [...buildDenyAnyCommands(), ...buildApplyCommands()])} loading={isRunning('deny-any')} disabled={consoleBusy}>
            {t('firewall.tryDenyAny')}
          </Button>
          <Button size="sm" variant="secondary" onClick={() => run('recover-acl20', buildRecoverAcl20Commands())} loading={isRunning('recover-acl20')} disabled={consoleBusy}>
            {t('firewall.recoverAcl20')}
          </Button>
          {onReset && (
            <Button size="sm" variant="ghost" icon={RotateCcw} onClick={onReset} disabled={consoleBusy}>
              {t('firewall.resetLab')}
            </Button>
          )}
        </div>
      </div>

      {lastOutput && (
        <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-black/10 bg-terminal-bg p-3 font-mono text-[12px] leading-relaxed text-terminal-text">
          {lastOutput}
        </pre>
      )}
      {error && <p className="text-small text-danger">{error}</p>}
    </div>
  );
}
