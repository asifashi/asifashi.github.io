import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowUpRight, Blocks, Cloud, Download, Layers3, MapPin,
  Briefcase, Menu, Moon, Network, ShoppingBag, Sun, Users, X,
} from 'lucide-react'
import { person } from './data'
import { SystemMap } from './SystemMap'

export function Brand() {
  return <a className="brand" href="#top" aria-label={person.name + ' home'}>
    <svg viewBox="0 0 46 36" width="42" height="33" fill="currentColor" aria-hidden="true">
      <path d="M0 34 18 2h9L9 34zm15 0 6-11h9l-6 11zM26.5 12 31 4l15 30h-9z" />
    </svg>
    <span>Asif<span className="family-name"> Muhammed K</span></span>
  </a>
}

export function Alternate({ full }: { full: boolean }) {
  return <a className="alt" href={full ? '/' : '/fullstack/'}>
    {full ? 'ERPNext portfolio' : 'Software engineer portfolio'} <ArrowUpRight size={16} />
  </a>
}

function ThemeToggle() {
  const [light, setLight] = useState(false)
  useEffect(() => { setLight(document.documentElement.dataset.theme === 'light') }, [])
  function toggle() {
    const next = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#0a0a0b' : '#f8f7f4')
    try { localStorage.setItem('asif-theme', next) } catch { /* Single-page preference. */ }
    setLight(!light)
  }
  const label = light ? 'Use dark theme' : 'Use light theme'
  return <button type="button" onClick={toggle} className="icon-btn theme-toggle" aria-label={label} title={label}>
    <Moon size={20} className="moon" /><Sun size={21} className="sun" />
  </button>
}

export function Header({ full }: { full: boolean }) {
  const workId = full ? 'products' : 'apps'
  const links = [['top', 'Overview'], [workId, 'Work'], ['architecture', 'Architecture'], ['experience', 'Experience']]
  const [active, setActive] = useState('top')
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    // First paint, hash navigation, and browser history work with native scrolling.
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav]'))
    const onScroll = () => {
      const current = sections.findLast(section => section.getBoundingClientRect().top < innerHeight * 0.34)
      setActive(current?.dataset.nav || 'top')
      header.current?.classList.toggle('scrolled', scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function away(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
    }
    const close = () => setOpen(false)
    window.addEventListener('pointerdown', away)
    window.addEventListener('focusin', away)
    window.addEventListener('keydown', escape)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('pointerdown', away)
      window.removeEventListener('focusin', away)
      window.removeEventListener('keydown', escape)
      window.removeEventListener('resize', close)
    }
  }, [open])

  const nav = links.map(([id, text]) =>
    <a href={'#' + id} key={id} aria-current={active === id ? 'location' : undefined}>{text}</a>)
  return <>
    <a className="skip" href="#content">Skip to content</a>
    <header className="site-head" ref={header} onClick={event => {
      if ((event.target as HTMLElement).closest('a')) setOpen(false)
    }}>
      <nav className="wrap head-inner" aria-label="Main">
        <Brand />
        <div className="links">{nav}</div>
        <div className="actions">
          <ThemeToggle />
          <a className="talk" href="#contact">Let’s talk <ArrowUpRight size={17} /></a>
          <button type="button" className="icon-btn menu-toggle" aria-expanded={open} aria-controls="mobile-links"
            ref={trigger} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <div id="mobile-links" className="mobile-links" hidden={!open}>
          {nav}<a href="#skills">Skills</a><a href="#contact">Contact</a><Alternate full={full} />
        </div>
      </nav>
    </header>
  </>
}

export function Socials() {
  return <div className="socials">
    <a href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .7a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.4-2.3 1.2-3.1-.2-.3-.6-1.5.1-3.1 0 0 1-.4 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.6 3.3-1.2 3.3-1.2.7 1.6.3 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.5.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .7Z"/>
      </svg>
    </a>
    <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M3 1.1h18c1.1 0 1.9.8 1.9 1.9v18c0 1-.8 1.9-1.9 1.9H3c-1 0-1.9-.9-1.9-1.9V3c0-1.1.9-1.9 1.9-1.9Zm1.4 8.3v10.2h3.2V9.4H4.4ZM6 4.2a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7Zm3.7 5.2v10.2h3.2v-5.1c0-1.35.25-2.65 1.94-2.65 1.65 0 1.69 1.55 1.69 2.75v5h3.2V14c0-2.8-.62-4.9-3.82-4.9-1.58 0-2.62.87-3.1 1.65V9.4H9.7Z"/>
      </svg>
    </a>
  </div>
}

const erpMetrics = [[Layers3, '7', 'Custom Frappe apps'], [Network, '4', 'Marketplace integrations'], [Cloud, '4', 'SaaS products'], [Briefcase, '6+', 'Years building software']] as const
const fullMetrics = [[Users, '800+', 'Business accounts'], [Cloud, '4', 'SaaS products'], [ShoppingBag, '2', 'Online stores'], [Blocks, '4', 'Marketplace integrations']] as const

export function Intro({ full }: { full: boolean }) {
  return <section id="top" data-nav="top" aria-label="Introduction">
    <div className="wrap hero">
      <div className="hero-copy">
        <div className="availability"><span className="status"><i />Available for work</span><span className="place"><MapPin size={15} />{person.place}</span></div>
        <h1>Senior Software<br/><em>Engineer.</em></h1>
        <p className="lead">{full
          ? <>I’m <strong>Asif Muhammed K</strong>. I build SaaS products and online stores and run them on AWS and Oracle Cloud.</>
          : <>I’m <strong>Asif Muhammed K</strong>, a <strong>Frappe &amp; ERPNext</strong> specialist building software for retail, logistics, and e-commerce.</>}</p>
        <div className="cta">
          <a className="btn primary" href={full ? '#products' : '#apps'}>View my work <ArrowDown size={18}/></a>
          <a className="btn" download href={full ? person.cvStack : person.cv}>Download CV <Download size={17}/></a>
        </div>
        <div className="quick-links"><Socials /><Alternate full={full} /></div>
      </div>
      <SystemMap full={full}/>
    </div>
    <div className="wrap metrics">
      {(full ? fullMetrics : erpMetrics).map(([Icon, number, label]) =>
        <div className="metric" key={label}><Icon size={27} strokeWidth={1.6}/><div><b>{number}</b><span>{label}</span></div></div>)}
    </div>
  </section>
}
