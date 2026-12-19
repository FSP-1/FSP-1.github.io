import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Cloud, Database, Gamepad2, GitBranch, Heart, Map, NotebookPen, Radar, Server, ShieldCheck, X } from 'lucide-react'
import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { filterProjects, github, projectData, type Copy } from '../domain'
import { Section, Tags } from './ui'

const icons = [Map, Cloud, ShieldCheck, NotebookPen, Heart, Gamepad2]
const components = ['Nginx', 'Apache ×2', 'MySQL', 'Ansible', 'Nagios']
const nodeIcons = [Cloud, Server, Database, GitBranch, Radar]

function Architecture({ copy }: { copy: Copy }) {
  const [node, setNode] = useState(0)
  return <div className="architecture">
    <h3>{copy.ui.structure}</h3>
    <p>{copy.ui.selectNode}</p>
    <div className="architecture-flow" role="group" aria-label={copy.ui.structure}>
      {components.map((label, index) => {
        const Icon = nodeIcons[index]
        return <div className="architecture-node" key={label}>
          {index > 0 && index < 3 && <ArrowRight size={14} className="flow-arrow" aria-hidden="true" />}
          <button type="button" aria-pressed={node === index} onClick={() => setNode(index)}><Icon size={17} />{label}</button>
        </div>
      })}
    </div>
    <div className="node-detail" aria-live="polite"><strong>{copy.projects.architecture[node][0]}</strong><p>{copy.projects.architecture[node][1]}</p></div>
  </div>
}

export function Projects({ copy, onExplore }: { copy: Copy; onExplore: () => void }) {
  const [category, setCategory] = useState(-1)
  const [technology, setTechnology] = useState('')
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const reduced = useReducedMotion()
  const technologies = [...new Set(projectData.flatMap(project => project.tech))].sort()
  const project = selected === null ? null : copy.projects.items[selected]
  const data = selected === null ? null : projectData[selected]

  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal()
  }, [selected])

  return <Section id="proyectos" title={copy.projects.title} subtitle={copy.projects.subtitle}>
    <div className="filter-bar">
      <div className="filters" role="group" aria-label={copy.projects.title}>
        {[copy.ui.all, ...copy.projects.categories].map((label, index) =>
          <button key={index} type="button" className="pill" aria-pressed={category === index - 1} onClick={() => setCategory(index - 1)}>{label}</button>)}
      </div>
      <label className="tech-filter"><span>{copy.ui.technology}</span><select value={technology} onChange={event => setTechnology(event.target.value)}>
        <option value="">{copy.ui.all}</option>{technologies.map(tech => <option key={tech}>{tech}</option>)}
      </select></label>
    </div>
    <div className="projects-grid">
      <AnimatePresence initial={false}>
        {filterProjects(category, technology).map(item => {
          const index = projectData.indexOf(item)
          const localized = copy.projects.items[index]
          const Icon = icons[index]
          return <m.article key={item.id} className="project-card panel" initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }} exit={{ opacity: reduced ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.16 }}>
            <div className={`project-art art-${item.id}`} aria-hidden="true">
              {item.art ? <img src={`/images/${item.art}.webp`} width="78" height="78" loading="lazy" decoding="async" alt="" /> : <Icon size={44} strokeWidth={1.4} />}
              <span className="art-corner"><ArrowDownRight size={17} /></span>
            </div>
            <div className="project-content">
              <p className="project-category">{copy.projects.categories[item.category]}</p>
              <h3>{localized.title}</h3><p>{localized.summary}</p>
              <Tags tags={item.tech.slice(0, 4)} />
              <button type="button" className="text-button" onClick={() => { setSelected(index); onExplore() }}
                aria-label={`${copy.ui.details} · ${localized.title}`}>{copy.ui.details}<ArrowUpRight size={16} /></button>
            </div>
          </m.article>
        })}
      </AnimatePresence>
    </div>
    {!filterProjects(category, technology).length && <p className="empty" role="status">{copy.ui.empty}</p>}
    <dialog ref={dialog} onClose={() => setSelected(null)} aria-labelledby="project-title" className="project-dialog"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      {project && data && <div className="dialog-content">
        <button type="button" className="icon-button dialog-close" aria-label={copy.ui.close} onClick={() => dialog.current?.close()}><X size={21} /></button>
        <p className="project-category">{project.status}</p>
        <h2 id="project-title">{project.title}</h2>
        <p>{project.summary}</p>
        <Tags tags={data.tech} />
        <dl><dt>{copy.ui.problem}</dt><dd>{project.problem}</dd><dt>{copy.ui.design}</dt><dd>{project.design}</dd>
          {project.result && <><dt>{copy.ui.result}</dt><dd>{project.result}</dd></>}</dl>
        {data.id === 'aws' && <Architecture copy={copy} />}
        <a className="button secondary" href={`${github}/${data.repo}`}>{copy.ui.code}<ArrowUpRight size={16} /></a>
      </div>}
    </dialog>
  </Section>
}
