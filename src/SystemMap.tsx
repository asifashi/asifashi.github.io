import { useState } from 'react'
import { StackScene } from './StackScene'
import {
  ArrowUpRight, Building2, ChartNoAxesCombined, Gift, Layers, MapPinned, MonitorSmartphone,
  RefreshCw, ShoppingBag, Store, Users, Warehouse,
} from 'lucide-react'
import { appsList, Details, fullStackProjects } from './Work'

// Positions in the 600 x 520 design space. Each trace and button share an anchor.
const erpMap = [
  { id: 'pos', title: 'POS Sales Apps', lines: ['Vue 3 · ZATCA'], Icon: MonitorSmartphone, x: 138, y: 74, tone: 'amber' },
  { id: 'sync', title: 'Dual Sync App', lines: ['ERPNext mirror'], Icon: RefreshCw, x: 462, y: 74, tone: 'aqua' },
  { id: 'hub', title: 'erppluss', lines: ['Multi-tenant SaaS'], Icon: Building2, x: 86, y: 260, tone: 'aqua' },
  { id: 'market', title: 'Marketplaces', lines: ['Amazon · noon', 'Trendyol · Salla'], Icon: ShoppingBag, x: 514, y: 260, tone: 'amber' },
  { id: 'hr', title: 'HR Apps', lines: ['GOSI · WPS · ZKTeco'], Icon: Users, x: 138, y: 446, tone: 'amber' },
  { id: 'wh', title: 'Warehouse Hub', lines: ['3PL client portal'], Icon: Warehouse, x: 462, y: 446, tone: 'aqua' },
] as const

const productMap = [
  { id: 'msa', title: 'MyShortAddress', lines: ['Address lookup'], Icon: MapPinned, x: 138, y: 74, tone: 'amber' },
  { id: 'fly', title: 'Sales CRM', lines: ['Leads & campaigns'], Icon: ChartNoAxesCombined, x: 462, y: 74, tone: 'aqua' },
  { id: 'erp', title: 'erppluss', lines: ['Cloud ERP'], Icon: Layers, x: 86, y: 260, tone: 'aqua' },
  { id: 'market', title: 'Marketplaces', lines: ['Amazon · noon', 'Trendyol · Salla'], Icon: ShoppingBag, x: 514, y: 260, tone: 'amber' },
  { id: 'sb', title: 'SmartBest', lines: ['Electronics store'], Icon: Store, x: 138, y: 446, tone: 'amber' },
  { id: 'souk', title: '24souk', lines: ['Perfume & gifts'], Icon: Gift, x: 462, y: 446, tone: 'aqua' },
] as const

type Connections = typeof erpMap | typeof productMap
type AppKey = Connections[number]['id']

function Traces({ connections, active }: { connections: Connections; active: AppKey | null }) {
  return <svg className="map-traces" viewBox="0 0 600 520" preserveAspectRatio="none" fill="none" aria-hidden="true">
    {connections.map(({ id, x, y, tone }, i) => {
      const d = `M300 260 Q${(x + 300) / 2 + (x < 300 ? -14 : 14)} ${(y + 260) / 2} ${x} ${y}`
      return <g key={id} className={tone + (active === id ? ' connected' : '')}>
        <path d={d} className="rail"/>
        <path d={d} className="dash"/>
        <path d={d} className="signal" pathLength={100} style={{animationDelay: -i * .71 + 's'}}/>
      </g>
    })}
  </svg>
}

export function SystemMap({ full }: { full: boolean }) {
  const connections = full ? productMap : erpMap
  const projects = full ? fullStackProjects : appsList
  const label = full ? 'Explore three SaaS products, marketplace integrations and two online stores.' : 'ERPNext on Frappe. Explore six connected applications.'
  const [active, setActive] = useState<AppKey | null>(null)
  const [opened, setOpened] = useState<AppKey | null>(null)
  const project = opened ? projects.find(app => app.id === opened) : undefined

  return <>
    <div className="system-map" role="group" aria-label={label}>
      <div className="orbit">
        {!full && <>
          <div className="orbit-grid" aria-hidden="true"/>
          <div className="rings" aria-hidden="true"><i/><i/><i/></div>
        </>}
        <Traces connections={connections} active={active}/>
        {full ? <StackScene /> : <a className="map-core" href="#architecture" aria-label="Explore the ERPNext on Frappe architecture">
          <img src="/visuals/stack-small.webp" width="640" height="640" alt="" fetchPriority="high" draggable={false}/>
          <strong>ERPNext</strong>
          <span>on Frappe</span>
        </a>}
        {connections.map(({id, title, lines, Icon, x, y, tone}) =>
          <button type="button" data-app={id} key={id} className={'map-app ' + tone + (y === 260 ? ' side' : '')} aria-haspopup="dialog"
            style={{left: x / 6 + '%', top: y / 5.2 + '%'}}
            onPointerEnter={() => setActive(id)} onPointerLeave={() => setActive(null)}
            onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setActive(id) }}
            onBlur={() => setActive(null)}
            onClick={() => setOpened(id)}>
            <span className="app-icon"><Icon strokeWidth={1.7} aria-hidden="true"/></span>
            <span className="app-label">
              <strong>{title}</strong>
              {lines.map(line => <span key={line}>{line}</span>)}
            </span>
            <ArrowUpRight className="app-arrow" size={13} aria-hidden="true"/>
          </button>)}
      </div>
    </div>
    {project && <Details key={project.id} project={project} dismiss={() => setOpened(null)}/>}
  </>
}
