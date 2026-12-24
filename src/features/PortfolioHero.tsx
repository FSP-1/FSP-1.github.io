import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, Download, Github, Linkedin, MapPin, Orbit, Zap } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { cvPath, github, linkedin, name, type Copy, type Language } from '../domain'
import { useGodotTelemetry } from './energy-core/hooks/useGodotTelemetry'
import './PortfolioHero.css'

const heroScene = `${import.meta.env.BASE_URL}godot/energy-core/index.html?mode=hero`

function CorePlaceholder() {
  return <div className="portfolio-core__placeholder" aria-hidden="true"><Orbit size={96} strokeWidth={0.85} /></div>
}

function HeroScene({ copy }: { copy: Copy }) {
  const iframe = useRef<HTMLIFrameElement>(null)
  const failureObserver = useRef<MutationObserver | null>(null)
  const telemetry = useGodotTelemetry(iframe)
  const ready = telemetry !== null
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    if (ready || unavailable) return
    const timeout = window.setTimeout(() => setUnavailable(true), 60000)
    return () => window.clearTimeout(timeout)
  }, [ready, unavailable])

  useEffect(() => {
    return () => failureObserver.current?.disconnect()
  }, [])

  function watchFailure() {
    failureObserver.current?.disconnect()
    const notice = iframe.current?.contentDocument?.getElementById('status-notice')
    if (!notice) return
    const checkNotice = () => {
      if (notice.textContent?.trim()) {
        failureObserver.current?.disconnect()
        setUnavailable(true)
      }
    }

    failureObserver.current = new MutationObserver(checkNotice)
    failureObserver.current.observe(notice, { childList: true, subtree: true })
    checkNotice()
  }

  function activateBoost() {
    const scene = iframe.current?.contentWindow as (Window & { energyCoreCommand?: (command: 'boost') => void }) | null
    scene?.energyCoreCommand?.('boost')
  }

  return <>
    {!ready && <CorePlaceholder />}
    {!unavailable && <iframe ref={iframe} src={heroScene} title={copy.lab.energyCore.frameTitle} tabIndex={-1}
      className="portfolio-core__canvas" data-ready={ready} aria-hidden={!ready} onLoad={watchFailure} onError={() => setUnavailable(true)} />}
    <div className="portfolio-core__controls">
      {telemetry ? <>
        <button type="button" className="button secondary" onClick={activateBoost}><Zap size={17} />{copy.hero.boost}</button>
        <progress aria-label={copy.lab.energyCore.energy} max={100} value={telemetry.energy} />
      </> : <p role="status">{unavailable ? copy.hero.sceneUnavailable : copy.hero.sceneLoading}</p>}
    </div>
  </>
}

export default function PortfolioHero({ copy, language }: { copy: Copy; language: Language }) {
  const reduced = useReducedMotion()
  const [requested, setRequested] = useState(false)
  const loadScene = reduced === false || requested

  return <section className="hero portfolio-hero" id="inicio" aria-labelledby="name">
    <div className="shell hero-grid">
      <div className="portfolio-hero__content">
        <p className="portfolio-hero__name"><span className="signal" aria-hidden="true" />{name}</p>
        <h1 id="name">{copy.hero.headline[0]} <span>{copy.hero.headline[1]}</span></h1>
        <h2 className="portfolio-hero__subtitle">{copy.hero.subtitle}</h2>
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
      <div className="portfolio-core">
        <div className="portfolio-core__grid" aria-hidden="true" />
        {loadScene ? <HeroScene copy={copy} /> : <>
          <CorePlaceholder />
          <div className="portfolio-core__controls">
            <button type="button" className="button secondary" onClick={() => setRequested(true)}><Orbit size={17} />{copy.lab.energyCore.start}</button>
          </div>
        </>}
      </div>
      <a className="hero-down" href="#sobre-mi" aria-label={copy.about.title}><ArrowDown size={18} /></a>
    </div>
  </section>
}
