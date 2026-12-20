import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Cpu, Network, ArrowRightLeft, Radio, Server, Shuffle, Gauge, Cloud, Layers,
  GitBranch, Calculator, TerminalSquare, Globe, Shield, KeyRound, Zap, CloudCog, Database,
  Container, Lock, Route as RouteIcon, ShieldAlert, Search, Boxes, Wrench, Router, Wifi,
  HardDrive, BatteryCharging, ShieldCheck,
} from 'lucide-react';
// 3D scenes are code-split: three.js (~600 KB) only loads when a 3D subject is opened,
// never as part of the initial bundle.
import { EQUIPMENT_BY_SUBJECT } from '@/components/three/equipmentCatalog';
const EquipmentModel = React.lazy(() => import('@/components/three/EquipmentModel'));
const Motherboard3D = React.lazy(() => import('@/components/three/Motherboard3D'));
const Vpc3D = React.lazy(() => import('@/components/three/Vpc3D'));
import Osi3D from '@/components/three/Osi3D';
import PatchPanelSimulator from '@/components/viz/PatchPanelSimulator';
import TcpAnimation from '@/components/viz/TcpAnimation';
import SwitchFoundations from '@/components/viz/SwitchFoundations';
import SwitchSimulator from '@/components/viz/SwitchSimulator';
import UdpAnimation from '@/components/viz/UdpAnimation';
import LoadBalancerAnimation from '@/components/viz/LoadBalancerAnimation';
import NasSimulator from '@/components/viz/NasSimulator';
import RackServerSimulator from '@/components/viz/RackServerSimulator';
import ServerRackSimulator from '@/components/viz/ServerRackSimulator';
import UpsSimulator from '@/components/viz/UpsSimulator';
import CloudSimulator from '@/components/viz/CloudSimulator';
import { RouterFoundations, AccessPointFoundations, FirewallFoundations } from '@/components/viz/NetworkFoundations';
import RouterSimulator from '@/components/viz/RouterSimulator';
import NgfwSimulator from '@/components/viz/NgfwSimulator';
import AccessPointSimulator from '@/components/viz/AccessPointSimulator';
import GitWorkflowSimulator from '@/components/viz/GitWorkflowSimulator';
import AutoScalingAnimation from '@/components/viz/AutoScalingAnimation';
import CICDAnimation from '@/components/viz/CICDAnimation';
import SubnetCalculator from '@/components/tools/SubnetCalculator';
import TerminalSimulator from '@/components/tools/TerminalSimulator';
import DnsAnimation from '@/components/viz/DnsAnimation';
import FirewallAnimation from '@/components/viz/FirewallAnimation';
import EncryptionAnimation from '@/components/viz/EncryptionAnimation';
import NumberSystemConverter from '@/components/tools/NumberSystemConverter';
import AwsAnimation from '@/components/viz/AwsAnimation';
import AzureAnimation from '@/components/viz/AzureAnimation';
import GcpAnimation from '@/components/viz/GcpAnimation';
import DatabaseAnimation from '@/components/viz/DatabaseAnimation';
import TroubleshootingAnimation from '@/components/viz/TroubleshootingAnimation';
import GitFlowAnimation from '@/components/viz/GitFlowAnimation';
import LinuxTerminalLab from '@/components/tools/LinuxTerminalLab';
import PythonAutomationLab from '@/components/tools/PythonAutomationLab';
import SqlLab from '@/components/tools/SqlLab';
import KubernetesAnimation from '@/components/viz/KubernetesAnimation';
import TlsAnimation from '@/components/viz/TlsAnimation';
import RoutingAnimation from '@/components/viz/RoutingAnimation';
import SecurityIncidentAnimation from '@/components/viz/SecurityIncidentAnimation';
import ErrorBoundary from '@/components/ErrorBoundary';
import FlowDiagram from '@/components/lab/FlowDiagram';
import PacketJourney from '@/components/lab/PacketJourney';
import PacketBuilder from '@/components/lab/PacketBuilder';
import { getProtocolJourney } from '@/data/protocolJourneys';
import RoutingScenario from '@/components/viz/RoutingScenario';
import LabGallery, { KINDS } from '@/components/lab/LabGallery';
import LabGuide from '@/components/lab/LabGuide';
import VisualExercise from '@/components/lab/VisualExercise';
import { VISUAL_EXERCISES } from '@/components/lab/visualExercises';
import { LAB_FLOWS } from '@/data/labFlows';
import { ROUTING_SCENARIOS } from '@/data/routingScenarios';
import { getModulesForLab, NOTES, LAB_LABELS } from '@/data/labLinks';
import { isLabFree } from '@/lib/subscription';
import { FreeLabBadge } from '@/components/labs/FreeLabBadge';
import Seo from '@/components/Seo';
import { useLanguage } from '@/i18n/LanguageContext';
import { useVizT } from '@/components/viz/vizI18n';

// Ordered categories for the gallery.
const CATEGORIES = ['Hardware', 'Networking', 'Routing', 'Cloud & Scale', 'Security', 'Data & Systems', 'DevOps'];

// The curated core, shown in the gallery. Every entry is genuinely visual or interactive.
export const SUBJECTS = [
  // Hardware
  { id: 'motherboard', category: 'Hardware', kind: '3d', icon: Cpu, label: '3D Motherboard', blurb: 'Inspect the CPU socket, seat a memory module and verify the power-on self-test.' },
  { id: 'switch', category: 'Hardware', kind: 'blueprint', icon: Network, label: 'Network Switch Blueprint', blurb: 'Drive a live 48-port switch on one screen — watch the CAM table learn, survive a broadcast storm, elect an STP root.' },
  { id: 'server-rack', category: 'Hardware', kind: 'blueprint', icon: Server, label: 'Server Rack Blueprint', blurb: 'Trace each device to its power feed and bring the 42U rack back online.' },
  { id: 'rack-server', category: 'Hardware', kind: 'blueprint', icon: Server, label: 'Rack Server Blueprint', blurb: 'Drive a live 2U rack server on one screen — hot-swap a drive, fail a PSU, manage it out-of-band while the OS is down.' },
  { id: 'ups', category: 'Hardware', kind: 'blueprint', icon: BatteryCharging, label: 'UPS Blueprint', blurb: 'Drive a live UPS on one screen — load it up, watch the runtime shrink, hand off to the generator before the battery dies.' },
  { id: 'patch-panel', category: 'Hardware', kind: 'blueprint', icon: Network, label: 'Patch Panel Blueprint', blurb: 'Drive a live 48-port patch panel on one screen — terminate T568A/B, catch the mixed-standard crossover, check your run lengths.' },
  // Networking
  { id: 'osi', category: 'Networking', kind: 'blueprint', icon: Layers, label: 'OSI Model Blueprint', blurb: 'All seven layers — functions, protocols, encapsulation, and the PDU at each layer.' },
  { id: 'router', category: 'Networking', kind: 'blueprint', icon: Router, label: 'Enterprise Router Blueprint', blurb: 'Drive a live router on one screen — build the routing table, fail over to a floating static, watch NAT translate.' },
  { id: 'access-point', category: 'Networking', kind: 'blueprint', icon: Wifi, label: 'Wireless Access Point Blueprint', blurb: 'Drive a live wireless access point on one screen — pick a clean channel, roam clients between APs, lock it down with WPA3.' },
  { id: 'tcp', category: 'Networking', kind: 'anim', icon: ArrowRightLeft, label: 'TCP Handshake', blurb: 'Watch the 3-way handshake, sequence numbers, ACKs, and teardown.' },
  { id: 'udp', category: 'Networking', kind: 'anim', icon: Radio, label: 'UDP Datagrams', blurb: 'See fire-and-forget delivery — fast, connectionless, and lossy.' },
  { id: 'dns', category: 'Networking', kind: 'anim', icon: Globe, label: 'DNS Resolution', blurb: 'Follow a name through root, TLD, and authoritative servers.' },
  { id: 'proto-page-load', category: 'Networking', kind: 'flow', icon: Globe, label: 'Load a Web Page — Packet Journey', blurb: 'Follow one page load packet by packet: DNS, TCP handshake, HTTP GET, 200 OK — decoded byte by byte.' },
  { id: 'proto-dns', category: 'Networking', kind: 'flow', icon: Search, label: 'DNS Deep Dive', blurb: 'Walk the DNS hierarchy — root, TLD, authoritative — and learn the record types.' },
  { id: 'proto-tcp', category: 'Networking', kind: 'flow', icon: ArrowRightLeft, label: 'TCP Deep Dive', blurb: 'Handshake, data and ACKs, a lost segment retransmitted, and the four-packet goodbye.' },
  { id: 'proto-tls', category: 'Networking', kind: 'flow', icon: Lock, label: 'HTTPS / TLS Journey', blurb: 'From a plain TCP connection to an encrypted one: ClientHello, certificate, and encrypted data.' },
  { id: 'packet-builder', category: 'Networking', kind: 'tool', icon: Wrench, label: 'Packet Builder', blurb: 'Set real header fields and watch the actual bytes appear — DNS, TCP, and IPv4, with real checksums.' },
  { id: 'routing', category: 'Networking', kind: 'anim', icon: RouteIcon, label: 'Routing & NAT', blurb: 'Trace route lookup, forwarding, NAT, and VPN behavior.' },
  { id: 'subnet', category: 'Networking', kind: 'tool', icon: Calculator, label: 'Subnet Calculator', blurb: 'Enter an IP and CIDR to see network, broadcast, and host range.' },
  // Routing
  { id: 'rt-ospf-neighbor', category: 'Routing', kind: 'anim', icon: Network, label: 'OSPF Neighbor Formation', blurb: 'Watch R1 and R2 progress through the OSPF states to a full adjacency.' },
  { id: 'rt-bgp-path', category: 'Routing', kind: 'anim', icon: Globe, label: 'BGP Path Selection', blurb: 'See two paths advertised and why BGP prefers the shorter AS_PATH.' },
  { id: 'rt-link-failure', category: 'Routing', kind: 'anim', icon: Zap, label: 'Link Failure & Reconvergence', blurb: 'A link fails; watch the network recompute paths and reroute.' },
  // Cloud & Scale
  { id: 'vpc', category: 'Cloud & Scale', kind: '3d', icon: Cloud, label: 'Virtual Network', blurb: 'Fly through a VPC: subnets, gateways, load balancer, and instances.' },
  { id: 'cloud', category: 'Cloud & Scale', kind: 'blueprint', icon: Cloud, label: 'Cloud Architecture Blueprint', blurb: 'Drive a live cloud on one screen — scale out under traffic, fail over across availability zones, watch the bill move.' },
  { id: 'load-balancer', category: 'Cloud & Scale', kind: 'anim', icon: Shuffle, label: 'Load Balancer', blurb: 'Drive a live balancer on one screen — six strategies, a live flow diagram, and a server pool you can kill and revive.' },
  { id: 'auto-scaling', category: 'Cloud & Scale', kind: 'anim', icon: Gauge, label: 'Auto-Scaling', blurb: 'Watch instances scale out and back in with demand.' },
  { id: 'kubernetes', category: 'Cloud & Scale', kind: 'anim', icon: Container, label: 'Kubernetes', blurb: 'Deploy → pods → service → health → autoscale → config.' },
  { id: 'cicd', category: 'Cloud & Scale', kind: 'anim', icon: GitBranch, label: 'CI/CD Pipeline', blurb: 'Follow code from commit through build, test, and deploy.' },
  { id: 'aws', category: 'Cloud & Scale', kind: 'anim', icon: CloudCog, label: 'AWS Architecture', blurb: 'Trace a request across edge, load balancer, compute, and data.' },
  // Security
  { id: 'tls', category: 'Security', kind: 'anim', icon: Lock, label: 'TLS Handshake', blurb: 'Certificate validation, key exchange, and encrypted records.' },
  { id: 'encryption', category: 'Security', kind: 'anim', icon: KeyRound, label: 'Encryption', blurb: 'Watch plaintext become ciphertext, and back again.' },
  { id: 'firewall', category: 'Security', kind: 'anim', icon: Shield, label: 'Firewall Rules', blurb: 'See packets allowed or dropped as rule order is evaluated.' },
  { id: 'firewall-3d', category: 'Security', kind: 'blueprint', icon: ShieldCheck, label: 'Next-Gen Firewall Blueprint', blurb: 'Drive a live next-gen firewall on one screen — order the rules, watch stateful sessions open and close, let the IPS block the exploit.' },
  { id: 'security-incident', category: 'Security', kind: 'anim', icon: ShieldAlert, label: 'Security Incident', blurb: 'Trace a breach from phishing through detection and response.' },
  // Data & Systems
  { id: 'database', category: 'Data & Systems', kind: 'anim', icon: Database, label: 'Database Internals', blurb: 'Query → index → transaction → replication → sharding.' },
  { id: 'nas', category: 'Data & Systems', kind: 'blueprint', icon: HardDrive, label: 'NAS Storage Blueprint', blurb: 'Drive a live 8-bay NAS on one screen — switch RAID levels, hot-swap a disk, watch a rebuild survive or lose the array.' },
  { id: 'system-architecture', category: 'Data & Systems', kind: 'flow', icon: Boxes, label: 'System Architecture', blurb: 'A resilient request path with caching, failover, and observability.' },
  { id: 'cloud-migration', category: 'Data & Systems', kind: 'flow', icon: CloudCog, label: 'Cloud Migration', blurb: 'Assess, lift-and-shift, refactor, then optimize.' },
  { id: 'capacity-planning', category: 'Data & Systems', kind: 'flow', icon: Gauge, label: 'Capacity Planning', blurb: 'From workload inputs to a validated, cost-aware plan.' },
  // DevOps
  { id: 'git-flow', category: 'DevOps', kind: 'anim', icon: GitBranch, label: 'Git Flow', blurb: 'Follow a change from commit through branch, PR, merge, and release.' },
  { id: 'git-workflow', category: 'DevOps', kind: 'blueprint', icon: GitBranch, label: 'Git Workflow Blueprint', blurb: 'Drive a live Git repo on one screen — init, stage, commit, branch, merge, stash, pull and push across the four areas.' },
  { id: 'troubleshooting', category: 'DevOps', kind: 'anim', icon: Search, label: 'Troubleshooting', blurb: 'Structured incident handling: reproduce, isolate, mitigate, fix.' },
  { id: 'terminal', category: 'DevOps', kind: 'tool', icon: TerminalSquare, label: 'CLI Terminal', blurb: 'Practice Bash and PowerShell in a safe, simulated shell.' },
];

const SUBJECT_BY_ID = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));

// Dropped-from-gallery subjects still resolve (older lessons deep-link to them): text-only ones
// redirect to their animated equivalent; the rest just render via the registry below.
const ALIASES = {
  'network-troubleshooting': 'troubleshooting',
  'incident-response': 'security-incident',
};

// Every renderable subject id -> how to render it. Superset of the gallery, so deep-links survive
// curation. Flow subjects are data-driven via FlowDiagram.
export const RENDERERS = {
  motherboard: Motherboard3D, switch: () => <><SwitchFoundations /><details className="mt-5"><summary className="cursor-pointer p-3 font-semibold">Advanced switching</summary><SwitchSimulator /></details></>, 'server-rack': () => <ServerRackSimulator />,
  'rack-server': () => <RackServerSimulator />, ups: () => <UpsSimulator />,
  router: () => <><RouterFoundations /><RouterSimulator /></>, 'access-point': () => <><AccessPointFoundations /><AccessPointSimulator /></>,
  cloud: () => <CloudSimulator />, 'firewall-3d': () => <><FirewallFoundations /><NgfwSimulator /></>, nas: () => <NasSimulator />, 'patch-panel': () => <PatchPanelSimulator />,
  'git-workflow': () => <GitWorkflowSimulator />,
  vpc: Vpc3D, 'lb-3d': () => <LoadBalancerAnimation />, osi: Osi3D,
  tcp: () => <TcpAnimation />, udp: () => <UdpAnimation />, dns: () => <DnsAnimation />,
  routing: () => <RoutingAnimation />, 'load-balancer': () => <LoadBalancerAnimation />,
  'auto-scaling': () => <AutoScalingAnimation />, cicd: () => <CICDAnimation />, kubernetes: () => <KubernetesAnimation />,
  aws: () => <AwsAnimation />, azure: () => <AzureAnimation />, gcp: () => <GcpAnimation />,
  tls: () => <TlsAnimation />, encryption: () => <EncryptionAnimation />, firewall: () => <FirewallAnimation />,
  'security-incident': () => <SecurityIncidentAnimation />, database: () => <DatabaseAnimation />,
  troubleshooting: () => <TroubleshootingAnimation />, 'git-flow': () => <GitFlowAnimation />,
  subnet: () => <SubnetCalculator />, terminal: () => <TerminalSimulator />, 'number-system': () => <NumberSystemConverter />,
  'linux-lab': () => <LinuxTerminalLab />, 'python-lab': () => <PythonAutomationLab />, 'sql-lab': () => <SqlLab />,
  'system-architecture': () => <FlowDiagram {...LAB_FLOWS['system-architecture']} />,
  'cloud-migration': () => <FlowDiagram {...LAB_FLOWS['cloud-migration']} />,
  'capacity-planning': () => <FlowDiagram {...LAB_FLOWS['capacity-planning']} />,
  'proto-page-load': () => <PacketJourney journey={getProtocolJourney('proto-page-load')} />,
  'proto-dns': () => <PacketJourney journey={getProtocolJourney('proto-dns')} />,
  'proto-tcp': () => <PacketJourney journey={getProtocolJourney('proto-tcp')} />,
  'proto-tls': () => <PacketJourney journey={getProtocolJourney('proto-tls')} />,
  'packet-builder': () => <PacketBuilder />,
  'rt-ospf-neighbor': () => <RoutingScenario scenario={ROUTING_SCENARIOS['rt-ospf-neighbor']} />,
  'rt-bgp-path': () => <RoutingScenario scenario={ROUTING_SCENARIOS['rt-bgp-path']} />,
  'rt-link-failure': () => <RoutingScenario scenario={ROUTING_SCENARIOS['rt-link-failure']} />,
};

const resolveId = (id) => (RENDERERS[ALIASES[id]] ? ALIASES[id] : id);

// Subjects whose renderer is an interactive simulator (the load balancer +
// the 10 equipment subjects), not a static blueprint sheet, animation or
// tool. The gallery filter + card tag read this set, so a subject shows
// under "Interactive" and carries the Simulator tag. The six subjects whose
// simulator PRs are still open are already listed here, so they light up
// automatically when those PRs merge, with no further edits. kind stays
// 'blueprint' for these subjects: the stage still renders them full-width
// and the *3D fallbacks still apply.
export const SIMULATOR_IDS = new Set([
  'load-balancer', 'switch', 'nas', 'rack-server', 'server-rack', 'ups',
  'patch-panel', 'router', 'access-point', 'cloud', 'firewall-3d', 'git-workflow',
]);
export const isSimulator = (id) => SIMULATOR_IDS.has(resolveId(id));

// A simulator's shown title reads "... Simulator", not "... Blueprint":
// the stored label keeps the Blueprint wording (kind stays 'blueprint'),
// so the display title is derived here from SIMULATOR_IDS. The gallery
// card and the stage heading both read this helper, and the six subjects
// whose simulator PRs are still open are already in the set — their
// titles flip with it, matching the Simulator tag they already carry;
// their simulators arrive with their PRs. Subjects with no trailing
// " Blueprint" (e.g. the load balancer) are unchanged.
export const displayLabel = (subject, tOr) => {
  if (!subject) return '';
  const english = !isSimulator(subject.id)
    ? (subject.label ?? '')
    : (subject.label || '').replace(/ Blueprint$/, ' Simulator');
  // Localized subject title (visual.subject.<id>.label); the stored
  // English label stays the fallback for non-gallery deep-link ids.
  return tOr ? tOr(`visual.subject.${subject.id}.label`, english) : english;
};

// Visual Lab scenario -> the Interactive Lab(s) where you build/configure it ("See → Build").
const BUILD_IN_LAB = {
  'rt-ospf-neighbor': ['net-ospf-001'],
  'rt-bgp-path': ['net-bgp-001'],
  'rt-link-failure': ['net-ospf-tshoot-001'],
  'proto-dns': ['net-dns-connectivity-001'],
  'packet-builder': ['net-subnetting-001'],
  'python-lab': ['py-basics-001', 'py-netauto-001', 'py-automation-001'],
};

const isWorkbench = (id) => id === 'motherboard' || id === 'server-rack' || id === 'switch' || id === 'rack-server' || id === 'cloud' || id === 'load-balancer' || id === 'git-workflow' || id === 'vpc';
const is3D = (id) => (SUBJECT_BY_ID[id]?.kind || '') === '3d';

// Stage shell visibility (Visual Labs redesign slice 1, P0): the
// visualization is the default view for EVERY subject and the companion
// practice exercise is the secondary tab. Before this, the stage defaulted
// to Practice, and subjects with an equipment-face exercise (ups,
// patch-panel, router, access-point, firewall-3d, nas) plus osi got no
// view tabs at all — their simulators were unreachable from the shell.
// Subjects without a companion exercise (motherboard, server-rack, switch,
// rack-server — their drills live inside the visualization) always show
// the visualization and get no tabs.
export function stageVisibility(id, view = 'inspect') {
  const hasExercise = Boolean(VISUAL_EXERCISES[id]);
  const activeView = hasExercise && view === 'practice' ? 'practice' : 'inspect';
  return {
    hasExercise,
    showViewTabs: hasExercise,
    view: activeView,
    showVisualization: activeView === 'inspect',
    showExercise: hasExercise && activeView === 'practice',
  };
}

// Metadata for the stage header for any id, including non-featured deep-links.
function metaFor(id) {
  if (SUBJECT_BY_ID[id]) return SUBJECT_BY_ID[id];
  return { id, label: LAB_LABELS[id] || id, kind: id.endsWith('-lab') || id === 'number-system' ? 'tool' : 'anim', icon: Boxes, blurb: '' };
}

// The way back to the subject list is the "← Visual Lab" link at the top of
// the page (and the browser Back button); the stage has no back button of its own.
// Exported for the shell reachability test (LabStage.test.jsx).
export function Stage({ id }) {
  const { t, tOr, lang } = useLanguage();
  const tr = useVizT();
  const meta = metaFor(id);
  const k = SIMULATOR_IDS.has(id) ? KINDS.simulator : (KINDS[meta.kind] || KINDS.anim);
  const Icon = meta.icon;
  const refs = getModulesForLab(id);
  const Renderer = RENDERERS[id];
  const exercise = VISUAL_EXERCISES[id];
  // Visualization first: Inspect is the default, Practice is secondary.
  const [view, setView] = useState('inspect');
  const shell = stageVisibility(id, view);

  return (
    <div>
      {/* Compact stage header: one title row (the page-level Visual Lab
          header only renders on the gallery, never above a subject), and
          the blurb is desktop-only so the object itself is first on a
          phone instead of below a paragraph. */}
      <div className="mb-3 flex items-center gap-3">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-gradient-to-br ${k.grad}`}>
          {Icon ? <Icon size={20} className={k.icon} aria-hidden="true" /> : null}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold leading-tight text-ink-1 sm:text-xl">{tr(displayLabel(meta, lang === 'en' ? undefined : tOr))}</h2>
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${k.pill}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${k.dot}`} /> {t(k.label)}
            </span>
          </div>
          {meta.blurb && <p className="mt-0.5 hidden text-small text-ink-2 sm:block">{lang === 'en' ? meta.blurb : tOr(`visual.subject.${meta.id}.blurb`, meta.blurb)}</p>}
        </div>
      </div>

      {shell.showViewTabs && <div className="mb-3 flex gap-2" role="group" aria-label={tr('Lab view')}>
        <button type="button" className="glass-btn min-h-[44px] flex-1 rounded-control px-4 py-2 text-sm aria-pressed:ring-2 sm:flex-none" aria-pressed={shell.view === 'inspect'} onClick={() => setView('inspect')}>{tr('Inspect')}</button>
        <button type="button" className="glass-btn min-h-[44px] flex-1 rounded-control px-4 py-2 text-sm aria-pressed:ring-2 sm:flex-none" aria-pressed={shell.view === 'practice'} onClick={() => setView('practice')}>{tr('Practice')}</button>
      </div>}
      {/* The exercise stays mounted (hidden in Inspect) so an in-progress
          attempt survives a trip to the visualization and back. */}
      {id === 'osi' && !shell.showVisualization && <Osi3D />}
      {exercise && <div hidden={!shell.showExercise}><VisualExercise key={id} id={id} exercise={exercise} /></div>}

      {/* The visualization renders on a white stage that matches the page. Only the
          terminals keep their Solarized dark surface; everything else is light. */}
      {shell.showVisualization && <div className="rounded-2xl border border-black/10 bg-white p-3 text-ink-1 shadow-[0_18px_50px_-18px_rgba(76,29,149,0.35)] sm:p-6">
        {EQUIPMENT_BY_SUBJECT[id] && ['load-balancer', 'lb-3d'].includes(id) && (
          <div className="mb-4">
            <ErrorBoundary key={id + '-equipment'} label={t('visual.vizLabel')}>
              <React.Suspense fallback={<p role="status">{t('visual.loading3d')}</p>}>
                <EquipmentModel key={id} device={EQUIPMENT_BY_SUBJECT[id]} />
              </React.Suspense>
            </ErrorBoundary>
          </div>
        )}
        <ErrorBoundary key={id} label={t('visual.vizLabel')}>
          {is3D(id) ? (
            <div className={isWorkbench(id) ? 'w-full' : 'h-[440px] w-full sm:h-[560px]'}>
              <React.Suspense fallback={(
                <div className="flex h-full flex-col items-center justify-center gap-3 text-ink-3" role="status" aria-label={t('visual.loading3d')}>
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink-3 border-t-ink-1" />
                  <p className="text-sm">{t('visual.loading3d')}</p>
                </div>
              )}>
                {Renderer ? <Renderer /> : null}
              </React.Suspense>
            </div>
          ) : SUBJECT_BY_ID[id]?.kind === 'blueprint' ? (
            // A blueprint sheet keeps its own aspect ratio (no fixed-height stage).
            <React.Suspense fallback={null}>{Renderer ? <Renderer /> : null}</React.Suspense>
          ) : (
            // The load balancer simulator is a three-column one-screen
            // layout (controls left, diagram middle, servers right); it
            // needs the full stage width, not the narrow reader column.
            <div className={`mx-auto ${id === 'load-balancer' ? 'max-w-none' : 'max-w-3xl'}`}>{Renderer ? <Renderer /> : null}</div>
          )}
        </ErrorBoundary>
      </div>}

      {/* Depth below the object, never above it. */}
      {!isWorkbench(id) && !exercise && <div className="mt-4"><LabGuide meta={meta} /></div>}
      {NOTES[id] && (
        <div className="mt-4 rounded-xl border border-black/10 bg-black/[0.06] px-4 py-2.5 text-caption text-ink-2">
          {tr(NOTES[id])}
        </div>
      )}

      {BUILD_IN_LAB[id]?.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl glass-1 p-4">
          <p className="text-small text-ink-2">{t('visual.buildText')}</p>
          <div className="flex flex-wrap gap-2">
            {BUILD_IN_LAB[id].map((labId) => (
              // Terminal-first: hand the lab context to the launcher (?start=) which shows
              // "To begin, type: lab start <name>". The learner types it — we never auto-launch.
              <Link key={labId} to={`/labs?start=${labId}`} className="inline-flex min-h-[44px] flex-wrap items-center gap-2 glass-btn rounded-control px-4 py-2 text-small font-semibold">
                {t('visual.build')} <ArrowRight size={16} aria-hidden="true" />
                {isLabFree(labId) && <FreeLabBadge />}
              </Link>
            ))}
          </div>
        </div>
      )}

      {refs.length > 0 && (
        <div className="mt-6 rounded-xl glass-1 p-4">
          <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{t('visual.related')}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {refs.map((r) => (
              <Link key={r.moduleId + r.concept} to={`/module/${r.moduleId}`} className="flex min-h-[44px] items-center gap-2 rounded-lg border border-black/10 bg-black/[0.06] px-3 py-1.5 text-caption transition hover:border-black/25 hover:bg-black/[0.12]">
                <span className="font-semibold text-ink-1">{tr(r.moduleTitle)}</span>
                <span className="text-ink-2">· {tr(r.concept)}</span>
                <span className="text-blue-400">→</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Lab() {
  const { t } = useLanguage();
  const [active, setActive] = useState(() => {
    // Deep-link (?item=…) only exists in a browser; the server renders
    // the subject list.
    if (typeof window === 'undefined') return null;
    const item = new URLSearchParams(window.location.search).get('item');
    return item && RENDERERS[resolveId(item)] ? resolveId(item) : null;
  });
  const topRef = useRef(null);
  // Gallery search/filter live here, not in LabGallery: opening a subject
  // unmounts the gallery, and returning must restore it as left (slice 3).
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [galleryQuery, setGalleryQuery] = useState('');
  const galleryScrollRef = useRef(null);

  // Keep the URL in sync so a subject can be shared/deep-linked. Opening a
  // subject from the list pushes a history entry, so the browser Back button
  // returns to the subject list (not out of the Visual Lab).
  useEffect(() => {
    const url = new URL(window.location.href);
    const current = url.searchParams.get('item');
    if (active && current !== active) {
      url.searchParams.set('item', active);
      window.history.pushState({ labItem: active }, '', url);
    } else if (!active && current) {
      url.searchParams.delete('item');
      window.history.replaceState(null, '', url);
    }
    if (active) {
      if (topRef.current) topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (galleryScrollRef.current != null) {
      // Back from a subject: land where the learner left the gallery,
      // not at the top of 43 subjects.
      window.scrollTo({ top: galleryScrollRef.current });
      galleryScrollRef.current = null;
    }
  }, [active]);

  useEffect(() => {
    const onPop = () => {
      const item = new URLSearchParams(window.location.search).get('item');
      setActive(item && RENDERERS[resolveId(item)] ? resolveId(item) : null);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const open = useCallback((id) => {
    galleryScrollRef.current = window.scrollY;
    setActive(resolveId(id));
  }, []);
  // Return to the subject list. If we pushed this subject's history entry,
  // step back through it so Back/Forward stay consistent.
  const back = useCallback(() => {
    if (window.history.state && window.history.state.labItem) window.history.back();
    else setActive(null);
  }, []);

  return (
    <div className="min-h-screen text-ink-1">
      <Seo
        title={t('lab.visualSeoTitle')}
        description={t('lab.visualSeoDesc')}
        path="/lab"
      />
      {/* Opening a subject scrolls this container into view; without the
          scroll margin it lands under the sticky mobile header (68px) and
          hides the "← Visual Lab" back link until the learner scrolls
          (seen live 2026-11-19). scroll-mt-28 matches LessonView's sections. */}
      <div ref={topRef} className={`relative mx-auto max-w-6xl scroll-mt-28 ${active ? 'px-4 py-4 sm:px-8 sm:py-6' : 'px-5 py-8 sm:px-8 sm:py-10'}`}>
        {active ? (
          <button type="button" onClick={back} className="-ml-1 mb-1 inline-flex min-h-[44px] items-center gap-1.5 px-1 text-sm text-ink-2 transition hover:text-ink-1">
            <ArrowLeft size={15} /> {t('visual.title')}
          </button>
        ) : (
          <Link to="/practice" className="-ml-1 mb-4 inline-flex min-h-[44px] items-center gap-1.5 px-1 text-sm text-ink-2 transition hover:text-ink-1">
            <ArrowLeft size={15} /> {t('visual.practice')}
          </Link>
        )}

        {/* Compact header: the Visual Lab title/intro belongs to the
            gallery only — a subject stage carries its own single title
            row, never a double header above the object. */}
        {!active && <header className="mb-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t('visual.title')}</h1>
              <p className="mt-2 max-w-xl text-body leading-relaxed text-ink-2">
                {t('visual.intro')}
              </p>
            </div>
            <Link to="/challenge" className="inline-flex min-h-[44px] items-center gap-2 glass-btn rounded-control px-4 py-2 text-small font-semibold">
              <Zap size={16} /> {t('visual.challenge')}
            </Link>
          </div>
        </header>}

        {active ? <Stage key={active} id={active} /> : <LabGallery subjects={SUBJECTS} categories={CATEGORIES} onSelect={open} isSimulator={isSimulator} displayLabel={displayLabel} filter={galleryFilter} onFilterChange={setGalleryFilter} query={galleryQuery} onQueryChange={setGalleryQuery} />}

      </div>
    </div>
  );
}
