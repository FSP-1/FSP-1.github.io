import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Check, ChevronRight, Circle, GitBranch, Loader2, Play, TerminalSquare } from 'lucide-react'
import { email, github, terminalOutput, type Copy } from '../domain'
import { Section } from './ui'
import EnergyCore from './energy-core/components/EnergyCore'

function Pipeline({ copy }: { copy: Copy }) {
  const [step, setStep] = useState(-1)
  const total = copy.lab.stages.length
  const running = step >= 0 && step < total

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setStep(current => current + 1), 650)
    return () => window.clearTimeout(timer)
  }, [running, step])

  return <article className="lab-card panel">
    <h3><GitBranch size={21} />{copy.lab.pipe}</h3>
    <p>{copy.lab.simulate}</p>
    <ol className="stages">
      {copy.lab.stages.map((label, index) => {
        const Icon = step > index ? Check : step === index ? Loader2 : Circle
        return <li key={index} data-state={step > index ? 'done' : step === index ? 'running' : 'waiting'}>
          <Icon aria-hidden="true" size={16} />{label}
        </li>
      })}
    </ol>
    <p className="pipeline-status" role="status">{running ? `${copy.lab.running} · ${copy.lab.stages[step]}` : step === total ? copy.lab.done : copy.lab.ready}</p>
    <button className="button secondary" type="button" disabled={running} onClick={() => setStep(0)}><Play size={16} />{copy.lab.start}</button>
  </article>
}

function Terminal({ copy, onSecret }: { copy: Copy; onSecret: () => void }) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const log = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [history])

  function run(raw: string) {
    const command = raw.trim().toLowerCase().replace(/\s+/g, ' ')
    if (!command) return
    if (command === 'ls secrets') onSecret()
    setHistory(current => command === 'clear' ? [] : [...current.slice(-49), command])
    setInput('')
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    run(input)
  }

  return <article className="lab-card terminal panel">
    <h3><TerminalSquare size={21} />{copy.lab.terminal}</h3>
    <div className="terminal-log" role="log" ref={log} tabIndex={0} aria-label={copy.lab.terminal}>
      <p>{copy.lab.welcome}</p>
      {history.map((line, index) => <div key={index}>
        <p className="command">visitor@franco:~$ {line}</p>
        {line === 'github' ? <a href={github}>{github}</a> : line === 'contact' ? <a href={`mailto:${email}`}>{email}</a> : <p>{terminalOutput(line, copy)}</p>}
      </div>)}
    </div>
    <form className="terminal-form" onSubmit={submit}>
      <ChevronRight size={17} aria-hidden="true" />
      <input aria-label={copy.lab.prompt} placeholder={copy.lab.prompt} value={input} onChange={event => setInput(event.target.value)} autoCapitalize="off" autoComplete="off" spellCheck={false} />
      <button type="submit" className="pill">{copy.lab.run}</button>
    </form>
    <div className="quick-commands">{['help', 'projects', 'skills', 'ls'].map(command => <button type="button" className="pill" key={command}
      onClick={() => run(command)}>{command}</button>)}</div>
  </article>
}

export function Lab({ copy, onSecret }: { copy: Copy; onSecret: () => void }) {
  return <Section id="laboratorio" title={copy.lab.title} subtitle={copy.lab.subtitle}>
    <div className="lab-grid"><Pipeline copy={copy} /><Terminal copy={copy} onSecret={onSecret} /></div>
    <EnergyCore labels={copy.lab.energyCore} />
  </Section>
}
