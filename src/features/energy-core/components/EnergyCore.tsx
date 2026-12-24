import { useEffect, useRef, useState } from 'react'
import { Box, X } from 'lucide-react'
import type { Copy } from '../../../domain'
import { useGodotTelemetry } from '../hooks/useGodotTelemetry'
import EnergyTelemetry from './EnergyTelemetry'
import '../styles/EnergyCore.css'

type Labels = Copy['lab']['energyCore']
type GodotCommand = 'boost' | 'reset' | 'hide_hud' | 'show_hud'
type GodotWindow = Window & { energyCoreCommand?: (command: GodotCommand) => void }

function EnergyCoreScene({ labels }: { labels: Labels }) {
  const iframe = useRef<HTMLIFrameElement>(null)
  const telemetry = useGodotTelemetry(iframe)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [hud, setHud] = useState(false)
  const windowForScene = () => iframe.current?.contentWindow as GodotWindow | null

  useEffect(() => {
    const interval = window.setInterval(() => {
      const scene = iframe.current?.contentWindow as GodotWindow | null
      if (typeof scene?.energyCoreCommand === 'function') {
        scene.energyCoreCommand('hide_hud')
        setStatus('ready')
        window.clearInterval(interval)
        window.clearTimeout(timeout)
      }
    }, 200)
    const timeout = window.setTimeout(() => {
      window.clearInterval(interval)
      setStatus('error')
    }, 60000)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(timeout)
    }
  }, [])

  function toggleHud() {
    windowForScene()?.energyCoreCommand?.(hud ? 'hide_hud' : 'show_hud')
    setHud(!hud)
  }

  return <div id="energy-core-scene">
    <p className="energy-core__status" role="status">{labels[status]}</p>
    <iframe ref={iframe} src={`${import.meta.env.BASE_URL}godot/energy-core/index.html`}
      title={labels.frameTitle} className="energy-core__viewport" />
    {status === 'ready' && <>
      <EnergyTelemetry telemetry={telemetry} labels={labels} />
      <div className="energy-core__controls">
        <button className="button secondary" type="button" onClick={() => windowForScene()?.energyCoreCommand?.('boost')}>{labels.boost}</button>
        <button className="button secondary" type="button" onClick={() => windowForScene()?.energyCoreCommand?.('reset')}>{labels.reset}</button>
        <button className="button secondary" type="button" onClick={toggleHud}>{hud ? labels.hideHud : labels.showHud}</button>
      </div>
    </>}
  </div>
}

export default function EnergyCore({ labels }: { labels: Labels }) {
  const [open, setOpen] = useState(false)

  return <article id="prueba-3d" className="energy-core panel">
    <div className="energy-core__header">
      <div>
        <h3><Box size={21} aria-hidden="true" />{labels.title}</h3>
        <p>{labels.description}</p>
      </div>
      <button className="button secondary" type="button" aria-expanded={open} aria-controls={open ? 'energy-core-scene' : undefined}
        onClick={() => setOpen(!open)}>
        {open && <X size={17} aria-hidden="true" />}{open ? labels.stop : labels.start}
      </button>
    </div>
    {open && <EnergyCoreScene labels={labels} />}
  </article>
}
