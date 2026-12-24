import { useEffect, useRef } from 'react'
import './SciFiCursor.css'

const pointerMedia = '(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)'
const interactiveSelector = 'a[href], button, [role="button"], input, select, textarea, [data-cursor="interactive"]'
const nativeOnlySelector = 'iframe, dialog:modal'

export default function SciFiCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const rippleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursorElement = cursorRef.current
    const rippleElement = rippleRef.current
    if (!cursorElement || !rippleElement) return

    const cursor = cursorElement
    const ripple = rippleElement

    const media = window.matchMedia(pointerMedia)
    const listeners = new AbortController()
    const { signal } = listeners
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let frame = 0
    let previousTime = 0
    let visible = false
    let rippleAnimation: Animation | undefined

    function paint() {
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    function hide() {
      visible = false
      cancelAnimationFrame(frame)
      frame = 0
      cursor.classList.remove('is-visible', 'is-interactive')
      rippleAnimation?.cancel()
    }

    function animate(time: number) {
      const dt = previousTime ? Math.min((time - previousTime) / 1000, 0.1) : 1 / 60
      previousTime = time
      const blend = 1 - Math.exp(-14 * dt)
      x += (targetX - x) * blend
      y += (targetY - y) * blend

      if (Math.hypot(targetX - x, targetY - y) < 0.25) {
        x = targetX
        y = targetY
        paint()
        frame = 0
        return
      }

      paint()
      frame = requestAnimationFrame(animate)
    }

    function trackableTarget(event: PointerEvent) {
      const target = event.target
      if (!media.matches || event.pointerType !== 'mouse' || !(target instanceof Element)) return null
      return target.closest(nativeOnlySelector) ? null : target
    }

    function onPointerMove(event: PointerEvent) {
      const target = trackableTarget(event)
      if (!target) {
        hide()
        return
      }

      targetX = event.clientX
      targetY = event.clientY
      cursor.classList.toggle('is-interactive', Boolean(target.closest(interactiveSelector)))

      if (!visible) {
        visible = true
        x = targetX
        y = targetY
        paint()
        cursor.classList.add('is-visible')
      } else if (!frame) {
        previousTime = 0
        frame = requestAnimationFrame(animate)
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (!trackableTarget(event) || event.button !== 0) return

      rippleAnimation?.cancel()
      ripple.style.left = `${event.clientX}px`
      ripple.style.top = `${event.clientY}px`
      rippleAnimation = ripple.animate([
        { transform: 'translate(-50%, -50%) scale(0.5)', opacity: 1 },
        { transform: 'translate(-50%, -50%) scale(4)', opacity: 0 },
      ], { duration: 500, easing: 'ease-out' })
    }

    function onPointerOut(event: PointerEvent) {
      if (!(event.relatedTarget instanceof Element) || event.relatedTarget.closest(nativeOnlySelector)) hide()
    }

    function onPointerOver(event: PointerEvent) {
      if (!trackableTarget(event)) hide()
    }

    window.addEventListener('pointermove', onPointerMove, { signal, passive: true })
    window.addEventListener('pointerdown', onPointerDown, { signal, passive: true })
    window.addEventListener('pointerout', onPointerOut, { signal, passive: true })
    window.addEventListener('pointerover', onPointerOver, { signal, passive: true })
    window.addEventListener('pointercancel', hide, { signal })
    window.addEventListener('blur', hide, { signal })
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) hide()
    }, { signal })
    media.addEventListener('change', () => {
      if (!media.matches) hide()
    }, { signal })

    return () => {
      listeners.abort()
      hide()
    }
  }, [])

  return <div className="sci-fi-cursor-layer" aria-hidden="true">
    <div ref={cursorRef} className="sci-fi-cursor">
      <div className="sci-fi-cursor__ring">
        <div className="sci-fi-cursor__rotor" />
        <div className="sci-fi-cursor__outer" />
        <div className="sci-fi-cursor__ticks" />
      </div>
    </div>
    <div ref={rippleRef} className="sci-fi-cursor__ripple" />
  </div>
}
