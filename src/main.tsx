import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUp, Code2, Globe2, Menu, Moon, Sun, Trophy, X } from 'lucide-react'
import { LazyMotion, MotionConfig } from 'motion/react'
import PortfolioHero from './features/PortfolioHero'
import SciFiCursor from './features/sci-fi-cursor/SciFiCursor'
import { About, Contact, Education, Experience, Skills } from './features/Profile'
import { Projects } from './features/Projects'
import { Lab } from './features/Lab'
import { experienceTech, github, konami, locales, name, projectData, readPreference, savePreference, sections, type Language, type Mode, type Theme } from './domain'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './style.css'

const loadMotionFeatures = () => import('./motion').then(module => module.default)

function App() {
  const [language, setLanguage] = useState<Language>(() => readPreference('language', ['es', 'en'], 'es'))
  const [theme, setTheme] = useState<Theme>(() => readPreference('theme', ['dark', 'light'], 'dark'))
  const [mode, setMode] = useState<Mode>('')
  const [active, setActive] = useState('inicio')
  const [menu, setMenu] = useState(false)
  const [notice, setNotice] = useState<number | null>(null)
  const progress = useRef<HTMLDivElement>(null)
  const logoClicks = useRef(0)
  const copy = locales[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.mode = mode
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.meta)
    savePreference('language', language)
    savePreference('theme', theme)
  }, [language, theme, mode, copy.meta])

  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  useEffect(() => {
    let frame = 0
    const elements = sections.map(id => document.getElementById(id)).reverse()
    function track() {
      const remaining = document.documentElement.scrollHeight - window.innerHeight
      const ratio = remaining > 0 ? Math.min(1, window.scrollY / remaining) : 0
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`
      const current = elements.find(element => element && element.getBoundingClientRect().top <= 145)
      setActive(ratio >= 0.99 ? 'contacto' : current?.id ?? 'inicio')
    }
    function schedule() {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(track)
    }
    track()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const sequence: string[] = []
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenu(false)
      if (event.target instanceof HTMLElement && (event.target.matches('input, textarea, select') || event.target.isContentEditable)) return
      sequence.push(event.key.length === 1 ? event.key.toLowerCase() : event.key)
      if (sequence.length > konami.length) sequence.shift()
      if (konami.every((key, index) => sequence[index] === key)) setMode('retro')
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  useEffect(() => {
    if (notice === null) return
    const timer = window.setTimeout(() => setNotice(null), 4200)
    return () => window.clearTimeout(timer)
  }, [notice])

  function unlock(index: number) {
    const key = `achievement-${index}`
    if (readPreference(key, ['earned', ''], '') === 'earned') return
    savePreference(key, 'earned')
    setNotice(index)
  }

  useEffect(() => {
    if (active === 'laboratorio') unlock(1)
  }, [active])

  function pressLogo() {
    window.scrollTo({ top: 0 })
    logoClicks.current += 1
    if (logoClicks.current % 5 === 0) setMode('party')
  }

  function related(tech: string) {
    return [
      ...projectData.flatMap((project, index) => project.tech.includes(tech) ? [{ title: copy.projects.items[index].title, href: `${github}/${project.repo}` }] : []),
      ...experienceTech.flatMap((list, index) => list.includes(tech) ? [{ title: copy.experience.items[index].title, href: '#experiencia' }] : []),
    ]
  }

  return <MotionConfig reducedMotion="user"><LazyMotion features={loadMotionFeatures} strict>
    <SciFiCursor />
    <a className="skip-link" href="#main">{copy.ui.skip}</a>
    <header className="site-header">
      <div className="header-inner shell">
        <button type="button" className="brand" onClick={pressLogo} aria-label={`FSP. · ${copy.ui.top}`}><span><Code2 size={21} /></span><strong>FSP<span>.</span></strong></button>
        <nav id="navigation" className={menu ? 'navigation open' : 'navigation'} aria-label={copy.ui.menu}>
          {sections.map((id, index) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setMenu(false)}>{copy.nav[index]}</a>)}
        </nav>
        <div className="header-actions">
          {mode && <button className="icon-button mode-exit" type="button" onClick={() => setMode('')}
            aria-label={`${copy.ui.exitMode} · ${copy.lab[mode]}`} title={`${copy.ui.exitMode} · ${copy.lab[mode]}`}><X size={17} /></button>}
          <button type="button" className="icon-button language" aria-label={`${language === 'es' ? 'EN' : 'ES'} · ${copy.ui.language}`} onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}><Globe2 size={16} />{language === 'es' ? 'EN' : 'ES'}</button>
          <button type="button" className="icon-button" aria-label={copy.ui.theme} title={copy.ui.theme} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" className="icon-button menu-button" aria-label={copy.ui.menu} aria-controls="navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      <div className="progress" ref={progress} />
    </header>
    <main id="main" tabIndex={-1}>
      <PortfolioHero copy={copy} language={language} />
      <About copy={copy} /><Experience copy={copy} />
      <Projects copy={copy} onExplore={() => unlock(0)} />
      <Skills copy={copy} related={related} /><Education copy={copy} />
      <Lab copy={copy} onSecret={() => unlock(2)} />
      <Contact copy={copy} language={language} />
    </main>
    <footer><div className="shell footer-inner"><span>{name}</span><a href="#inicio">{copy.ui.top}<ArrowUp size={16} /></a></div></footer>
    <div className="floating" aria-live="polite">
      {notice !== null && <span className="toast"><Trophy size={18} />{copy.ui.achievements[notice]}</span>}
    </div>
  </LazyMotion></MotionConfig>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
