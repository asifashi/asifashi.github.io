import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, LayoutGrid, List, X } from 'lucide-react'
import { apps, beyond, modules } from './data'
import { products2, stores, commerce, websites } from './data2'
import { ProjectArt } from './ProjectArt'
import { Heading, Notes, Tags } from './Common'

type Project = {
  id: string; name: string; intro: string; tags: string[]; points: string[]
  shot?: string; phone?: string; url?: string
}

const intros: Record<string, string> = {
  pos: 'From barcode scan to a ZATCA-compliant receipt, with split payments and BNPL.',
  sync: 'Event-driven sync from one ERPNext system to a mirror system, with retries and no duplicates.',
  market: 'Orders from Amazon, noon, Trendyol, and Salla flow straight into billing and packing.',
  hub: 'An Arabic and English cloud ERP with isolated sites and an AI assistant.',
  msa: 'Saudi address lookup for 800+ business accounts, with a web app and a bulk API.',
  fly: 'A bilingual CRM that brings calls, follow-ups, and campaigns together for sales teams.',
  erp: 'A cloud ERP for Saudi businesses with automated onboarding and a dedicated site for each customer.',
  salla: 'A storefront prize wheel that issues real coupons through the Salla API.',
}
export const appsList: Project[] = apps.map(a => ({
  ...a, intro: intros[a.id] ?? a.line, tags: a.id === 'market' ? ['Python', 'REST APIs', 'Webhooks'] :
    a.id === 'hub' ? ['Frappe 16', 'Python', 'Claude API'] :
    a.id === 'sync' ? ['Python', 'Redis', 'RQ'] : a.tag.split(' · '),
}))
const productList: Project[] = products2.map(p => ({ ...p, tags: p.stack.split(' · '), intro: intros[p.id] ?? p.kind }))
const shopList: Project[] = stores.map(s => ({ ...s, tags: s.chips, intro: s.kind, shot: s.desk }))
export const fullStackProjects = [...productList, ...shopList]

function Visual({ project: p, detail = false }: { project: Project; detail?: boolean }) {
  if (!p.shot) return <div className="illustration" aria-hidden="true"><ProjectArt id={p.id}/></div>
  if (detail) return <div className="screens">
    <img src={p.shot} alt={p.name + ' desktop site'} />
    {p.phone && <img src={p.phone} alt={p.name + ' mobile site'} />}
  </div>
  return <div className={'illustration browser ' + p.id}>
    <div className="browser-tab"><i/><i/><i/><span>{p.url?.replace('https://','')}</span></div>
    <img loading="lazy" decoding="async" src={p.shot} alt="" />
    {p.phone && <img loading="lazy" decoding="async" className="phone" src={p.phone} alt=""/>}
  </div>
}

export function Details({ project, dismiss }: { project: Project; dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])
  const hasArt = project.id !== 'tools'
  return <dialog ref={dialog} aria-labelledby="case-title" onClose={dismiss}
    onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
    <div className="case">
      <div className="case-head">
        <span className="eyebrow">Project details</span>
        <button aria-label="Close project" className="icon-btn" type="button" onClick={() => dialog.current?.close()}><X size={22}/></button>
      </div>
      <div className="case-content">
        <h2 id="case-title">{project.name}</h2>
        <Tags tags={project.tags}/>
        <p>{project.intro}</p>
        <Notes items={project.points}/>
        {project.url && <a className="btn primary" href={project.url} target="_blank" rel="noopener noreferrer">Visit site <ArrowUpRight size={18}/></a>}
      </div>
      {hasArt && <Visual project={project} detail/>}
    </div>
  </dialog>
}

function Grid({ list, compact = false }: { list: Project[]; compact?: boolean }) {
  const [current, setCurrent] = useState<Project | null>(null)
  return <>
    <div className="work-grid">
      {list.map((project, i) => {
        const row = compact || i > 3
        return <article key={project.id} className={'project-card' + (row ? ' row-card' : '')}>
          {row ? <small>{String(i+1).padStart(2,'0')}</small> : <Visual project={project}/>}
          <div className="card-info">
            <h3><button onClick={() => setCurrent(project)} aria-haspopup="dialog">
              {project.name}<span className="circle"><ArrowUpRight size={20}/></span>
            </button></h3>
            <p>{project.intro}</p>
            {!row && <Tags tags={project.tags.slice(0,3)} />}
          </div>
        </article>
      })}
    </div>
    {current && <Details key={current.id} project={current} dismiss={() => setCurrent(null)}/>}
  </>
}

function Modules() {
  return <section className="wrap split sub" id="modules">
    <div>
      <span className="eyebrow">ERPNext</span>
      <h3>Inside the platform</h3>
      <p>Beyond the seven apps, I configure the workflows people use across the business.</p>
    </div>
    <div className="folds">{modules.map(m => <details name="module" key={m.name}>
      <summary>{m.name}</summary><p>{m.text}</p>
    </details>)}</div>
  </section>
}

export function Work({ full }: { full: boolean }) {
  const [compact, setCompact] = useState(false)
  const id = full ? 'products' : 'apps'
  return <section id={id} className="band" data-nav={id}>
    <div className="wrap">
      <div className="work-title">
        <Heading caption={full ? 'SaaS & software' : 'Frappe & ERPNext'} title="Selected work"/>
        <div className="view-switch" role="group" aria-label="Project view">
          <button className="icon-btn" aria-pressed={!compact} aria-label="Grid view" title="Grid view" onClick={() => setCompact(false)}><LayoutGrid size={17}/></button>
          <button className="icon-btn" aria-pressed={compact} aria-label="List view" title="List view" onClick={() => setCompact(true)}><List size={19}/></button>
        </div>
      </div>
      <Grid compact={compact} list={full ? productList : appsList}/>
    </div>
    {!full && <Modules/>}
  </section>
}

function Websites({ full }: { full: boolean }) {
  return <div className="websites">
    {(full ? websites : beyond).map(site =>
      <a href={site.url} target="_blank" rel="noopener noreferrer" key={site.name}>
        <div className="web-shot"><img alt="" loading="lazy" decoding="async" src={site.shot}/></div>
        <div><h3>{site.name} <ArrowUpRight size={19}/></h3><p>{site.text}</p></div>
      </a>)}
    {!full && <a href="/fullstack/#products">
      <div className="web-shot"><ProjectArt id="fly"/></div>
      <div><h3>Flywheel CRM <ArrowRight size={19}/></h3><p>A bilingual CRM for sales teams, from first call to conversion.</p></div>
    </a>}
  </div>
}

export function MoreWork({ full }: { full: boolean }) {
  return <section id={full ? 'stores' : 'beyond'} className="band" data-nav={full ? 'products' : 'apps'}>
    <div className="wrap">
      <Heading caption={full ? 'Commerce' : 'Beyond Frappe'} title={full ? 'Online stores' : 'Products & stores'}/>
      {full ? <>
        <Grid list={shopList}/>
        <div className="commerce">
          {commerce.map(c => <article key={c.name}><h3>{c.name}</h3><p>{c.text}</p>
            {c.url && <a className="alt" href={c.url}>Theme guide <ArrowUpRight size={16}/></a>}
          </article>)}
        </div>
        <h3 className="subhead" id="websites">B2B &amp; product websites</h3>
        <Websites full/>
      </> : <>
        <Websites full={false}/>
        <a className="btn switch-route" href="/fullstack/">Explore my software work <ArrowRight size={18}/></a>
      </>}
    </div>
  </section>
}
