import React from 'react';
import { Activity, ArrowDown, ArrowRight, Cable, CheckCircle2, Database, GitBranch, Monitor, Network, Server, Terminal } from 'lucide-react';
import './exerciseDiagram.css';
import { useVizT } from '../viz/vizI18n';

const systems = {
  tcp: ['Client', 'TCP peer'], 'proto-tcp': ['Client', 'TCP peer'], udp: ['Sender', 'Receiver'],
  dns: ['Resolver', 'DNS server'], 'proto-dns': ['Resolver', 'DNS server'],
  'proto-page-load': ['Browser', 'Web server'], tls: ['Client', 'TLS endpoint'], 'proto-tls': ['Browser', 'TLS endpoint'],
  'packet-builder': ['Source', 'Destination'], osi: ['Sending stack', 'Receiving stack'],
  firewall: ['Ingress', 'Policy engine'], routing: ['LAN', 'Router', 'Upstream'],
  'rt-ospf-neighbor': ['Router R1', 'Transit link', 'Router R2'],
  'rt-bgp-path': ['Local AS', 'Border router', 'Peer AS'], 'rt-link-failure': ['Ingress', 'Transit', 'Egress'],
  aws: ['Edge', 'Compute', 'Data tier'], cloud: ['Edge', 'Compute', 'Data tier'],
  vpc: ['Gateway', 'Subnet', 'Instance'], kubernetes: ['Service', 'Selector', 'Pods'],
  'auto-scaling': ['Workload', 'Scaling policy', 'Instance pool'],
  'load-balancer': ['Client', 'Balancer', 'Backend pool'],
  'system-architecture': ['Client', 'Application', 'Storage'],
  'cloud-migration': ['Source', 'Migration', 'Target'],
};
const pipelines = {
  database: 'Database engine', cicd: 'Delivery pipeline', 'git-flow': 'Repository history',
  'capacity-planning': 'Capacity model', encryption: 'Data transformation',
  'security-incident': 'Incident response', troubleshooting: 'Diagnostic workflow',
};

export default function ExerciseDiagram({ id, exercise, values = [], complete }) {
  const tr = useVizT();
  const system = systems[id];
  const terminal = id === 'terminal' || id === 'subnet';
  const title = terminal ? (id === 'terminal' ? 'Shell configuration' : 'Address worksheet')
    : system ? (system.length === 2 ? 'Protocol trace' : 'Network topology') : pipelines[id] || 'Exercise configuration';
  const rows = exercise.controls.map((control, i) => ({
    label: control.label, value: control.options[values[i]], position: values[i], count: control.options.length,
  }));
  const Icon = terminal ? Terminal : system ? Network : id === 'database' ? Database : GitBranch;
  return <figure className="exercise-diagram">
    <figcaption><Icon size={18} aria-hidden="true"/>{tr(title)}{complete && <span><CheckCircle2 size={14}/>{tr('Verified')}</span>}</figcaption>
    {system && <div className="exercise-nodes">{system.map((name, i) => {
      const Device = i === 0 ? Monitor : i === system.length - 1 ? Server : Cable;
      return <React.Fragment key={name}>{i > 0 && <ArrowRight size={16} aria-hidden="true"/>}
        <div><Device aria-hidden="true"/><strong>{tr(name)}</strong></div></React.Fragment>;
    })}</div>}
    <dl className={terminal ? 'exercise-console' : 'exercise-stages'}>
      {rows.map((row, i) => <div key={row.label}>
        <dt>{terminal ? <b aria-hidden="true">›</b> : <Activity size={13} aria-hidden="true"/>}{tr(row.label)}</dt>
        <dd>{row.value != null ? tr(row.value) : tr('Awaiting selection')}</dd>
        {!terminal && <div className="exercise-choices" aria-hidden="true">{Array.from({length: row.count}, (_, option) =>
          <i key={option} className={option === row.position ? 'selected' : ''}/>)}</div>}
        {!system && !terminal && i < rows.length - 1 && <ArrowDown className="exercise-next" size={14} aria-hidden="true"/>}
      </div>)}
    </dl>
  </figure>;
}
