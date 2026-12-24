import { useState, type KeyboardEvent } from 'react'
import { ArrowDown, Boxes, Cloud, Database, Layers3, Network } from 'lucide-react'
import { systemsFrappe, systemsStack, opsItems } from './archData'
import { Heading, Notes, Tags } from './Common'

const icons = [Boxes, Network, Layers3, Database, Cloud]

function Operations() {
  return <section id="devops" className="sub">
    <span className="eyebrow">DevOps</span>
    <h3>Running in production</h3>
    <div className="ops-grid">
      {opsItems.map(item => <details key={item.title}>
        <summary>
          <span>{item.title}</span>
          {item.stat && <small>{item.stat}</small>}
        </summary>
        {item.statLabel && <p className="stat-description">{item.stat} {item.statLabel}</p>}
        <p>{item.text}</p>
        <Tags tags={item.chips}/>
      </details>)}
    </div>
  </section>
}

export function Engineering({ full }: { full: boolean }) {
  const systems = full ? systemsStack : systemsFrappe
  const [active, setActive] = useState(0)
  const system = systems[active]
  function keydown(e: KeyboardEvent<HTMLButtonElement>) {
    const last = systems.length-1
    let next: number
    switch(e.key) {
      case 'ArrowRight': next = active === last ? 0 : active+1; break
      case 'ArrowLeft': next = active === 0 ? last : active-1; break
      case 'Home': next = 0; break
      case 'End': next = last; break
      default: return
    }
    e.preventDefault()
    setActive(next)
    document.getElementById('tab-'+systems[next].id)?.focus({ preventScroll: true })
  }
  return <section id="architecture" className="band engineering" data-nav="architecture">
    <div className="wrap">
      <Heading caption="System design" title="Architecture"/>
      <div className="systems" role="tablist" aria-label="System diagrams">
        {systems.map((s,i) => <button key={s.id} role="tab" aria-selected={active === i}
          aria-controls="system-panel" id={'tab-' + s.id} onKeyDown={keydown}
          onClick={() => setActive(i)} tabIndex={i === active ? 0 : -1}>
          {s.name}
        </button>)}
      </div>
      <div className="diagram-panel" role="tabpanel" tabIndex={0} id="system-panel" aria-labelledby={'tab-' + system.id}>
        <div key={system.id} className="diagram-layout">
          <div className="diagram-intro">
            <p className="mono">{system.tag}</p>
            <h3>{system.name}</h3>
            <p>{system.summary}</p>
            <Notes items={system.notes}/>
          </div>
          <ol className="diagram" aria-label={system.name + ' layers'}>
            {system.layers.map((layer,i) => {
              const Icon = icons[i]
              return <li key={layer.title}>
                {i > 0 && <ArrowDown size={16} className="step-arrow"/>}
                <div><Icon size={17}/> {layer.title}</div>
                <ul>{layer.nodes.map(node => <li key={node.t}>{node.t}{node.s && <span>{node.s}</span>}</li>)}</ul>
              </li>
            })}
          </ol>
        </div>
      </div>
      <Operations/>
    </div>
  </section>
}
