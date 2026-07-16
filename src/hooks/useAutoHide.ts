import { useCallback, useEffect, useRef, useState } from 'react'

interface Options {
  enabled: boolean
  isTocOpen: boolean
  delayMs?: number
}

export function useAutoHide({ enabled, isTocOpen, delayMs = 3500 }: Options) {
  const [isChromeHidden, setIsChromeHidden] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const resetHideTimer = useCallback(() => {
    if (!enabled) return
    setIsChromeHidden(false)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      if (!isTocOpen) setIsChromeHidden(true)
    }, delayMs)
  }, [enabled, isTocOpen, delayMs])

  // Cancel hide if TOC opens
  useEffect(() => {
    if (isTocOpen) {
      setIsChromeHidden(false)
      if (timerRef.current) clearTimeout(timerRef.current)
    } else if (enabled) {
      resetHideTimer()
    }
  }, [isTocOpen, enabled, resetHideTimer])

  // Attach global interaction listeners when enabled
  useEffect(() => {
    if (!enabled) return
    const show = () => resetHideTimer()
    window.addEventListener('pointermove', show, { passive: true })
    window.addEventListener('pointerdown', show, { passive: true })
    window.addEventListener('keydown', show)
    window.addEventListener('touchstart', show, { passive: true })
    return () => {
      window.removeEventListener('pointermove', show)
      window.removeEventListener('pointerdown', show)
      window.removeEventListener('keydown', show)
      window.removeEventListener('touchstart', show)
    }
  }, [enabled, resetHideTimer])

  // Cleanup on unmount
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current) }, [])

  return { isChromeHidden, resetHideTimer }
}
