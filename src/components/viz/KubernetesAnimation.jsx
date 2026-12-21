import React from 'react';
import { HelpCircle, AlertTriangle } from 'lucide-react';
import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationNote } from './AnimationShell';

const STEPS = [
  {
    label: 'Git Push → CI Lint/Build',
    badge: 'Pipeline',
    note: 'Developer pushes code. CI pipeline runs lint, unit tests, and builds the container image.',
    log: ['➜ git push origin main', 'remote: CI build #4821 started', '➜ pipeline run --image web-app', 'lint .............. PASS', 'test .............. 124 passed', 'build ............. ok | 1.2s'],
    statusColor: 'text-emerald-600',
    statusLabel: 'build.succeeded',
    metric: { cpu: '124m/500m', mem: '210Mi/1Gi', restarts: 0 },
  },
  {
    label: 'Image pushed to registry',
    badge: 'Registry',
    note: 'Image is tagged and pushed to the registry. Deployment references new immutable tag.',
    log: ['➜ ko build --tag v2.4.1-3-gabc1234', 'Pushed registry.internal/web-app:v2.4.1-3', 'Digest: sha256:9e7c3...defa2', 'Policy: image signed + SBOM attached'],
    statusColor: 'text-sky-600',
    statusLabel: 'image.pushed',
    metric: { cpu: '98m/500m', mem: '186Mi/1Gi', restarts: 0 },
  },
  {
    label: 'Rollout: old → new ReplicaSets',
    badge: 'ReplicaSet',
    note: 'New ReplicaSet is created. Pods are rolled with maxSurge/maxUnavailable, progress monitored per pod.',
    log: ['➜ kubectl rollout status deploy/web-app -w', 'deployment.apps/web-app rolling out', 'ReplicaSet web-app-5d8b9 scaled up to 1', 'ReplicaSet web-app-7d4f scaled up to 2', 'ReplicaSet web-app-7d4f scaled up to 3'],
    statusColor: 'text-amber-600',
    statusLabel: 'RollingUpdate',
    metric: { cpu: '243m/500m', mem: '410Mi/1Gi', restarts: 1 },
  },
  {
    label: 'Service routing + readiness',
    badge: 'Service',
    note: 'Service endpoints include only ready pods. Readiness probe passes; traffic is shifted gradually.',
    log: ['➜ kubectl get endpoints web-app', 'NAME       ENDPOINTS            PORTS', 'web-app    #####                name=port', '➜ kubectl describe pod web-app-7d4f', 'readiness probe succeeded on tcp socket 8080', 'Endpoints now 1/1 healthy'],
    statusColor: 'text-emerald-600',
    statusLabel: 'Serving traffic',
    metric: { cpu: '243m/500m', mem: '410Mi/1Gi', restarts: 1 },
  },
  {
    label: 'Health failure + rollout pause',
    badge: 'Failure',
    note: 'New pod crashes repeatedly. Liveness probe restarts pod; after threshold the rollout is paused and traffic stays on old pods.',
    log: ['➜ kubectl get pods -w', 'NAME                READY   STATUS         RESTARTS   AGE', 'web-app-5d8b9      1/1     Running        0          5m', 'web-app-7d4f       0/1     CrashLoopBackOff  3         90s', 'Rollout paused: 3 restarts exceeded threshold', 'Endpoints preserved on ReplicaSet web-app-5d8b9'],
    statusColor: 'text-red-600',
    statusLabel: 'paused: CrashLoopBackOff',
    metric: { cpu: '170m/500m', mem: '290Mi/1Gi', restarts: 3 },
  },
  {
    label: 'Autoscaler + rollout undo',
    badge: 'HPA',
    note: 'HPA sees elevated latency anomaly and proposes +1 replica, but ops performs kubectl rollout undo to last stable.',
    log: ['➜ kubectl get hpa web-app', 'NAME       REF              MIN   MAX   REPLICAS', 'web-app    Deployment/web-app 3    6     5', '➜ kubectl rollout undo deploy/web-app', 'deployment.apps/web-app rolled back', 'All pods Ready — healthy state restored.'],
    statusColor: 'text-indigo-600',
    statusLabel: 'healthy',
    metric: { cpu: '387m/500m', mem: '520Mi/1Gi', restarts: 0 },
  },
];

const LANES = ['Build', 'Registry', 'Rollout', 'Service', 'Health', 'Ops'].map((label, i) => ({ label, x: 6 + i * 17.5, y: 50 }));

export default function KubernetesAnimation() {
  const tr = useVizT();
  const shell = useAnimationShell(STEPS, 2600);
  const { step, current } = shell;
  const visibleCount = Math.min(step + 1, LANES.length);

  return (
    <div>
      <div className="relative h-64 overflow-hidden rounded-xl border border-black/10 bg-gradient-to-b from-white to-violet-50 sm:h-72">
        <div className="absolute inset-x-0 top-3 flex justify-center">
          <span className="rounded-full border border-black/10 bg-black/[0.08] px-3 py-1 text-xs font-semibold text-ink-2">{tr(current.badge)}</span>
        </div>

        <div className="absolute inset-y-0 left-0 right-0">
          {LANES.map((lane, idx) => (
            <div key={lane.label} className="relative h-full border-r border-black/5 last:border-none" style={{ width: `${100/LANES.length}%` }}>
              <div className="absolute inset-x-0 top-2 text-center text-[9px] font-semibold uppercase tracking-wider text-ink-3">{tr(lane.label)}</div>
              {idx < visibleCount && <div className="absolute right-1.5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />}
            </div>
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-2 flex items-center justify-between px-3 text-[10px] text-ink-3">
          <span className={`inline-flex items-center gap-1 rounded-md border border-black/10 bg-black/[0.06] px-1.5 py-0.5 ${current.statusColor}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {tr(current.statusLabel)}
          </span>
          <span>{tr('Step {n} / {total}', { n: step + 1, total: STEPS.length })}</span>
        </div>
      </div>

      <AnimationNote label={current.label} note={current.note} badge={current.badge} />

      <AnimationTransport shell={shell} accent="bg-indigo-400" />

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ink-3">
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><HelpCircle size={10}/> {tr('Deploy ↔ Service ↔ Probe')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><AlertTriangle size={10}/> CrashLoopBackOff + HPA</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1">kubectl rollout undo</span>
      </div>
      <AnimationSections steps={STEPS} />
    </div>
  );
}
