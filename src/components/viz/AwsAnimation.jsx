import React from 'react';
import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationLanes, AnimationNote } from './AnimationShell';
import { HelpCircle } from 'lucide-react';

const STEPS = [
  { label: 'User Request', badge: 'Browser', note: 'A user requests a web app. DNS resolves the domain to a CloudFront edge or ALB address.' },
  { label: 'Edge / Frontend', badge: 'CloudFront', note: 'AWS CDN caches static assets close to the user for speed. Dynamic requests are forwarded to the origin.' },
  { label: 'Load Balancer', badge: 'ALB', note: 'The Application Load Balancer distributes traffic across healthy targets in multiple Availability Zones.' },
  { label: 'Compute Layer', badge: 'EC2 / ECS / Lambda', note: 'Traffic reaches compute: EC2 instances, ECS containers, or Lambda functions. Autoscaling adds/removes capacity.' },
  { label: 'Storage & Data', badge: 'S3 / RDS / DynamoDB', note: 'S3 stores objects; RDS provides SQL; DynamoDB provides NoSQL.' },
  { label: 'Security Boundary', badge: 'IAM / WAF / GuardDuty', note: 'IAM controls access; WAF filters web attacks; GuardDuty and Inspector alert on threats and vulnerabilities.' },
  { label: 'Monitoring', badge: 'CloudWatch / X-Ray / CloudTrail', note: 'Metrics, traces, and audit logs stream to CloudWatch and X-Ray for debugging and compliance review.' },
];

const LANES = ['Browser', 'Edge', 'ALB', 'Compute', 'Data'];

export default function AwsAnimation() {
  const tr = useVizT();
  const shell = useAnimationShell(STEPS, 2400);
  const { step, current } = shell;

  return (
    <div>
      <AnimationLanes lanes={LANES} steps={STEPS} step={step} />

      <AnimationNote label={current.label} note={current.note} badge={current.badge} />

      <AnimationTransport shell={shell} accent="bg-orange-400" />

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-ink-3">
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1"><HelpCircle size={10}/> {tr('Edge → ALB → compute')}</span>
        <span className="inline-flex items-center gap-1 rounded border border-black/10 bg-black/[0.06] px-2 py-1">{tr('IAM + WAF + GuardDuty')}</span>
      </div>
      <AnimationSections steps={STEPS} />
    </div>
  );
}
