import React from 'react';
import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationLanes, AnimationNote } from './AnimationShell';
import { HelpCircle } from 'lucide-react';

const STEPS = [
  { label: 'User Request', badge: 'Browser', note: 'A user requests an app hosted on Azure. DNS resolves via Azure DNS to the frontend.' },
  { label: 'Front Door / CDN', badge: 'Front Door', note: 'Azure Front Door delivers content from the nearest edge POP and applies WAF rules for common attacks.' },
  { label: 'Gateway', badge: 'App Gateway / Load Balancer', note: 'Traffic enters through Application Gateway or Load Balancer into the virtual network.' },
  { label: 'Compute', badge: 'VM / AKS / App Service', note: 'Requests reach compute: Azure VMs, AKS containers, or App Service web apps. Scale sets adjust instance count.' },
  { label: 'Data & Storage', badge: 'SQL / Cosmos / Blob', note: 'Azure SQL manages relational data; Cosmos DB handles multi-model NoSQL; Blob storage hosts files and backups.' },
  { label: 'Identity & Security', badge: 'Entra ID / RBAC / Policy', note: 'Entra ID authenticates users. RBAC restricts actions. Azure Policy enforces baselines across subscriptions.' },
  { label: 'Observability', badge: 'Monitor / Sentinel / Log Analytics', note: 'Metrics go to Monitor; advanced threat detection uses Sentinel; logs stream to Log Analytics workspaces.' },
];

const LANES = ['DNS', 'FrontDoor', 'Gateway', 'Compute', 'Data'];

export default function AzureAnimation() {
  const tr = useVizT();
  const shell = useAnimationShell(STEPS, 2400);
  const { step, current } = shell;

  return (
    <div>
      <AnimationLanes lanes={LANES} steps={STEPS} step={step} />

      <AnimationNote label={current.label} note={current.note} badge={current.badge} />

      <AnimationTransport shell={shell} accent="bg-sky-400" />

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ink-3">
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><HelpCircle size={10}/> {tr('Front Door → gateway → compute')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1">{tr('Entra ID + RBAC + Policy')}</span>
      </div>
      <AnimationSections steps={STEPS} />
    </div>
  );
}
