import React from 'react';
import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationLanes, AnimationNote } from './AnimationShell';
import { HelpCircle } from 'lucide-react';

const STEPS = [
  { label: 'User Request', badge: 'Browser', note: 'A user requests an app on Google Cloud. Google Cloud DNS resolves the domain to a global load balancer.' },
  { label: 'Global Load Balancer', badge: 'GLB', note: 'Global load balancer routes the user to the closest healthy region using latency-based or anycast routing.' },
  { label: 'Regional Ingress', badge: 'Cloud Load Balancing', note: 'Regional HTTP(S) load balancing terminates TLS and forwards traffic to the internal service mesh or GKE.' },
  { label: 'Compute & Data', badge: 'Cloud SQL / Spanner / Firestore', note: 'GCE VMs, GKE pods, or Cloud Run serve requests. Data services provide SQL/NoSQL/Document stores.' },
  { label: 'IAM & Observability', badge: 'Cloud Monitoring / Trace / Logging', note: 'Cloud Monitoring collects metrics. Cloud Trace visualizes latency. Cloud Logging stores structured logs.' },
];

const LANES = ['DNS', 'Global LB', 'Regional', 'Compute', 'Data'];

export default function GcpAnimation() {
  const tr = useVizT();
  const shell = useAnimationShell(STEPS, 2400);
  const { step, current } = shell;

  return (
    <div>
      <AnimationLanes lanes={LANES} steps={STEPS} step={step} />

      <AnimationNote label={current.label} note={current.note} badge={current.badge} />

      <AnimationTransport shell={shell} accent="bg-blue-400" />

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ink-3">
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><HelpCircle size={10}/> {tr('Global → regional → compute/data')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1">{tr('IAM + KMS + Security Command Center')}</span>
      </div>
      <AnimationSections steps={STEPS} />
    </div>
  );
}
