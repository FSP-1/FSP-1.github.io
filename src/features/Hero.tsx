import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Braces, Code2, Download, GitBranch, Github, Linkedin, MapPin, Server, Sparkles } from 'lucide-react'
import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { cvPath, github, linkedin, type Copy, type Language } from '../domain'

const icons = [Code2, Server, GitBranch, Sparkles]

export function Hero({ copy, language }: { copy: Copy; language: Language }) {
  const [specialty, setSpecialty] = useState(0)
  const [auto, setAuto] = useState(true)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!auto || reduced) return
    const timer = window.setInterval(() => setSpecialty(current => (current + 1) % icons.length), 3600)
    return () => window.clearInterval(timer)
  }, [auto, reduced])

  return <section className="hero" id="inicio" aria-labelledby="name"
    onPointerMove={event => {
      if (reduced || event.pointerType !== 'mouse') return
      const bounds = event.currentTarget.getBoundingClientRect()
      event.currentTarget.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`)
      event.currentTarget.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`)
    }}>
    <div className="shell hero-grid">
      <div className="hero-content">
        <p className="role"><span className="signal" />{copy.hero.role}</p>
        <h1 id="name">Franco Sergio <br /><span>Pereyra</span></h1>
        <div className="specialty" role="group" aria-label={copy.hero.specialties.join(' · ')}>
          <span aria-hidden="true">&gt;_</span>
          <AnimatePresence mode="wait" initial={false}>
            <m.span key={specialty} aria-hidden="true" initial={reduced ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -5 }} transition={{ duration: 0.15 }}>{copy.hero.specialties[specialty]}</m.span>
          </AnimatePresence>
        </div>
        <p className="hero-description">{copy.hero.description}</p>
        <div className="actions">
          <a className="button primary" href="#proyectos">{copy.ui.explore}<ArrowRight size={17} /></a>
          <a className="button secondary" href={cvPath(language)} download><Download size={17} />{copy.ui.cv}</a>
        </div>
        <div className="hero-links">
          <a href={github} aria-label="GitHub"><Github size={20} /></a>
          <a href={linkedin} aria-label="LinkedIn"><Linkedin size={20} /></a>
          <span><MapPin size={15} />{copy.ui.location}</span>
        </div>
      </div>
      <div className="hero-visual">
        <div className="visual-top"><span className="visual-dots" aria-hidden="true"><i /><i /><i /></span><span>{copy.hero.diagram}</span><Braces size={16} aria-hidden="true" /></div>
        <div className="circuit" role="group" aria-label={copy.hero.diagram}>
          <div className="circuit-ring ring-outer" /><div className="circuit-ring ring-inner" />
          <div className="circuit-lines" /><div className="circuit-core" aria-hidden="true"><Code2 size={37} strokeWidth={1.6} /></div>
          {icons.map((Icon, index) => <button key={index} type="button" className={`node node-${index}`}
            aria-pressed={specialty === index} onClick={() => { setSpecialty(index); setAuto(false) }}>
            <Icon size={20} aria-hidden="true" /><span>{copy.hero.nodes[index]}</span>
          </button>)}
        </div>
        <div className="visual-footer"><span className="signal" />{copy.hero.caption}</div>
      </div>
      <a className="hero-down" href="#sobre-mi" aria-label={copy.about.title}><ArrowDown size={18} /></a>
    </div>
  </section>
}
