import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Braces, Code2, Copy as CopyIcon, Database, Download, Github, GraduationCap, Layers, Linkedin, Mail, Server, ShieldCheck, Smartphone, Sparkles, TerminalSquare } from 'lucide-react'
import { cvPath, email, experienceTech, github, grades, linkedin, name, skillGroups, type Copy, type Language } from '../domain'
import { Section, Tags } from './ui'

const areaIcons = [Code2, Server, Sparkles]
const skillIcons = [Code2, Braces, Smartphone, Server, TerminalSquare, Database, Sparkles, ShieldCheck]

export function About({ copy }: { copy: Copy }) {
  return <Section id="sobre-mi" title={copy.about.title}>
    <div className="about-grid">
      <article className="panel about-story">
        <img src="/images/franco.webp" alt={name} width="80" height="80" loading="lazy" decoding="async" />
        <div><p>{copy.about.body}</p><p>{copy.about.extra}</p></div>
      </article>
      <ul className="about-areas">{copy.about.areas.map((area, index) => {
        const Icon = areaIcons[index]
        return <li className="panel" key={area}><span className="tile-icon"><Icon size={20} /></span>{area}</li>
      })}</ul>
    </div>
  </Section>
}

export function Experience({ copy }: { copy: Copy }) {
  const [open, setOpen] = useState('work-0')
  const entries = [
    { ...copy.education.items[0], id: 'edu-0', label: copy.ui.school, role: copy.education.items[0].place, details: [], link: '#formacion' },
    { ...copy.experience.items[0], id: 'work-0', label: copy.ui.work, tech: experienceTech[0] },
    { ...copy.projects.items[0], id: 'project-0', label: copy.ui.project, role: copy.projects.items[0].status, date: '2026', details: [copy.projects.items[0].design], link: '#proyectos' },
    { ...copy.experience.items[1], id: 'work-1', label: copy.ui.work, tech: experienceTech[1] },
    { ...copy.projects.items[1], id: 'project-1', label: copy.ui.project, role: copy.projects.items[1].status, date: '2022', details: [copy.projects.items[1].design], link: '#proyectos' },
    { ...copy.education.items[1], id: 'edu-1', label: copy.ui.school, role: copy.education.items[1].place, details: [], link: '#formacion' },
  ]
  const order = [1, 0, 2, 3, 4, 5]
  return <Section id="experiencia" title={copy.experience.title} subtitle={copy.experience.subtitle}>
    <div className="timeline">
      {order.map(index => {
        const entry = entries[index]
        return <article key={entry.id} className="timeline-row">
          <div className="timeline-date">{entry.date}</div>
          <div className="timeline-card panel">
            <h3><button type="button" aria-expanded={open === entry.id} aria-controls={entry.id + '-details'} onClick={() => setOpen(open === entry.id ? '' : entry.id)}>
              <span><small>{entry.label}</small>{entry.title}</span><ArrowDown size={18} />
            </button></h3>
            <p className="timeline-role">{entry.role}</p>
            <div className="timeline-details" id={entry.id + '-details'} hidden={open !== entry.id}>
              <p>{entry.summary}</p>
              {!!entry.details.length && <ul>{entry.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}
              {'tech' in entry && entry.tech && <Tags tags={entry.tech} />}
              {'link' in entry && <a className="text-button" href={entry.link}>{entry.label}<ArrowUpRight size={14} /></a>}
            </div>
          </div>
        </article>
      })}
    </div>
  </Section>
}

export function Skills({ copy, related }: { copy: Copy; related: (tech: string) => { title: string; href: string }[] }) {
  const [selected, setSelected] = useState('')
  const matches = related(selected)
  return <Section id="tecnologias" title={copy.skills.title} subtitle={copy.skills.subtitle}>
    <span id="especialidades" className="anchor-alias" /><span id="servicios" className="anchor-alias" />
    <div className="skills-grid">
      {skillGroups.map((group, index) => {
        const Icon = skillIcons[index]
        return <article key={index} className="panel skill-card">
          <h3><Icon size={21} />{copy.skills.groups[index]}</h3>
          <div className="filters">{group.map(tech => <button type="button" className="pill" aria-controls="skills-related" aria-pressed={selected === tech} key={tech}
            onClick={() => setSelected(selected === tech ? '' : tech)}>{tech}</button>)}</div>
        </article>
      })}
    </div>
    <div id="skills-related" className={selected ? 'related panel' : ''} aria-live="polite">
      {selected && <><h3>{copy.ui.related} · {selected}</h3>
        {matches.length ? <ul>{matches.map(item => <li key={item.title}><a className="text-button" href={item.href}>{item.title}<ArrowUpRight size={15} /></a></li>)}</ul> : <p>{copy.ui.noRelated}</p>}</>}
    </div>
  </Section>
}

export function Education({ copy }: { copy: Copy }) {
  return <Section id="formacion" title={copy.education.title}>
    <div className="education-grid">{copy.education.items.map((item, index) => <article className="panel education-card" key={item.place}>
      <div className="education-top"><span className="tile-icon"><GraduationCap size={23} /></span><span>{item.date}</span></div>
      <h3>{item.title}</h3><p className="school">{item.place}</p><p>{item.summary}</p>
      <p className="grade">{copy.ui.grade} · {grades[index]} / 10</p>
    </article>)}</div>
    <p className="languages"><Layers size={17} />{copy.education.languages}</p>
  </Section>
}

export function Contact({ copy, language }: { copy: Copy; language: Language }) {
  const [status, setStatus] = useState<'copied' | 'copyError' | ''>('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('copyError')
    }
  }
  return <section id="contacto" className="section shell" aria-labelledby="contact-title">
    <div className="contact-card panel">
      <span className="tile-icon"><Mail size={24} /></span>
      <h2 id="contact-title">{copy.contact.title}</h2><p>{copy.contact.subtitle}</p>
      <div className="email-row"><a href={`mailto:${email}`}>{email}</a>
        <button className="icon-button" type="button" onClick={copyEmail} aria-label={copy.ui.copy} title={copy.ui.copy}><CopyIcon size={17} /></button></div>
      <p className="copy-status" role="status">{status && copy.ui[status]}</p>
      <div className="actions">
        <a className="button primary" href={`mailto:${email}`}><Mail size={17} />{copy.contact.mail}</a>
        <a className="button secondary" href={cvPath(language)} download><Download size={17} />{copy.ui.cv}</a>
        <a className="icon-button" href={github} aria-label="GitHub"><Github size={20} /></a>
        <a className="icon-button" href={linkedin} aria-label="LinkedIn"><Linkedin size={20} /></a>
      </div>
    </div>
  </section>
}
