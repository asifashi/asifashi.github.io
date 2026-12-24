import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { person, jobs, skills } from './data'
import { jobs2, skills2, integrations } from './data2'
import { Alternate, Header, Intro, Socials } from './Intro'
import { Heading, Notes, Tags } from './Common'
import { MoreWork, Work } from './Work'
import { Engineering } from './Engineering'
import type { SkillGroup } from './types'

function Skills({ title, groups, id }: { title: string; groups: SkillGroup[]; id: string }) {
  return <section id={id} className="split sub">
    <h3>{title}</h3>
    <div className="folds">
      {groups.map(group => <details key={group.k}><summary>{group.k}</summary><Tags tags={group.v}/></details>)}
    </div>
  </section>
}

function Experience({ full }: { full: boolean }) {
  return <section id="experience" className="band wrap" data-nav="experience">
    <div className="split">
      <div className="career">
        <Heading caption="Career" title="Experience"/>
        <a className="btn" href={full ? person.cvStack : person.cv} download>Download CV <Download size={17}/></a>
      </div>
      <div className="timeline">
        {(full ? jobs2 : jobs).map((job,i) => <details key={job.role} open={i === 0}>
          <summary>
            <small>{job.when} · {job.place}</small>
            <strong>{job.role}</strong>
            <span>{job.org}</span>
          </summary>
          <Notes items={job.points}/>
        </details>)}
      </div>
    </div>
    <Skills title="Tools & skills" id="skills" groups={full ? skills2 : skills}/>
    {full && <Skills title="Integrations" id="integrations" groups={integrations}/>}
  </section>
}

function Contact({ full }: { full: boolean }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch { window.location.href = 'mailto:' + person.email }
  }
  return <footer id="contact" data-nav="contact">
    <div className="wrap">
      <div className="contact-main">
        <div>
          <span className="eyebrow">Get in touch</span>
          <h2><a href={'mailto:' + person.email}>Let’s talk<em>.</em> <ArrowUpRight strokeWidth={1.6}/></a></h2>
          <div className="email">
            <a href={'mailto:' + person.email}>{person.email}</a>
            <button className="icon-btn" onClick={copy} aria-label="Copy email address" title="Copy email address">
              {copied ? <Check size={19}/> : <Copy size={18}/>}
            </button>
            <span role="status">{copied ? 'Copied' : ''}</span>
          </div>
        </div>
        <div className="contact-files">
          {full
            ? <a href={person.cvStack} download>Software Engineer CV <Download size={18}/></a>
            : <a href={person.cv} download>Frappe &amp; ERPNext CV <Download size={18}/></a>}
          <div className="quick-links"><Socials/><Alternate full={full} /></div>
        </div>
      </div>
      <div className="footline"><span>© {person.name}</span>
        <a href="#top">Back to top <ArrowUp size={16}/></a>
      </div>
    </div>
  </footer>
}

export function Portfolio({ full }: { full: boolean }) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    // Only animate elements entering from below. Content never depends on JS visibility.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        if (entry.boundingClientRect.top > innerHeight * .5) entry.target.classList.add('enter')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px 24px 0px' })
    document.querySelectorAll('.project-card, .section-title, .websites > a, .contact-main').forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  return <>
    <Header full={full}/>
    <main id="content">
      <Intro full={full}/>
      <Work full={full}/>
      <Engineering full={full}/>
      <MoreWork full={full}/>
      <Experience full={full}/>
    </main>
    <Contact full={full}/>
  </>
}
