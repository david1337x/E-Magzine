import { useCallback, useEffect, useRef, useState } from 'react'
import { Chrome, type NavState } from './components/Chrome'
import { FlipBook, type FlipBookHandle } from './components/FlipBook'
import { IntroScreen } from './components/IntroScreen'
import { MobileView, type MobileViewHandle } from './components/MobileView'
import { SwipeHint } from './components/SwipeHint'
import { TOCPanel } from './components/TOCPanel'
import { PAGES } from './data/pages'
import type { TOCEntry } from './data/toc'
import { useAutoHide } from './hooks/useAutoHide'
import { useIsMobile } from './hooks/useIsMobile'
import { useSound } from './hooks/useSound'

const DEFAULT_NAV: NavState = {
  progress: 0,
  label: 'Cover',
  canPrev: false,
  canNext: true,
}

export default function App() {
  const [isIntroVisible,     setIsIntroVisible]     = useState(true)
  const [isChromeVisible,    setIsChromeVisible]    = useState(false)
  const [isTocOpen,          setIsTocOpen]          = useState(false)
  const [isSwipeHintVisible, setIsSwipeHintVisible] = useState(false)
  const [navState,           setNavState]           = useState<NavState>(DEFAULT_NAV)

  const { soundOn, toggleSound, playFlipSound, playOpenSound } = useSound()
  const isMobile = useIsMobile(768)
  const { isChromeHidden, resetHideTimer } = useAutoHide({
    enabled: isChromeVisible,
    isTocOpen,
  })

  const flipBookRef = useRef<FlipBookHandle>(null)
  const mobileRef   = useRef<MobileViewHandle>(null)
  const prevIsMobile = useRef(isMobile)

  // ── Open magazine ───────────────────────────────────────────────
  const handleOpen = useCallback(() => {
    setIsIntroVisible(false)
    setIsChromeVisible(true)
    playOpenSound()
    setTimeout(() => {
      setIsSwipeHintVisible(true)
      resetHideTimer()
    }, 900)
  }, [playOpenSound, resetHideTimer])

  const hideHint = useCallback(() => setIsSwipeHintVisible(false), [])

  const handleDesktopNavChange = useCallback((nav: NavState) => {
    if (!isMobile) setNavState(nav)
  }, [isMobile])

  const handleMobileNavChange = useCallback((nav: NavState) => {
    if (isMobile) setNavState(nav)
  }, [isMobile])

  // ── Navigation ─────────────────────────────────────────────────
  const flipNext = useCallback(() => {
    if (isMobile) mobileRef.current?.next()
    else          flipBookRef.current?.flipNext()
  }, [isMobile])

  const flipPrev = useCallback(() => {
    if (isMobile) mobileRef.current?.prev()
    else          flipBookRef.current?.flipPrev()
  }, [isMobile])

  // ── TOC ────────────────────────────────────────────────────────
  const handleTocJump = useCallback((entry: TOCEntry) => {
    setIsTocOpen(false)
    if (isMobile) mobileRef.current?.jumpTo(entry.mobileTarget)
    else          flipBookRef.current?.jumpTo(entry.desktopTarget)
  }, [isMobile])

  // ── Cross-mode resize sync ──────────────────────────────────────
  // Both FlipBook and MobileView now share the same PAGES[] index
  // so conversion is a straight passthrough — no spread arithmetic needed.
  useEffect(() => {
    if (prevIsMobile.current === isMobile) return
    prevIsMobile.current = isMobile

    if (isMobile) {
      const pageIdx = flipBookRef.current?.getFlipped() ?? 0
      setTimeout(() => mobileRef.current?.jumpTo(Math.min(pageIdx, PAGES.length - 1)), 0)
    } else {
      const mi = mobileRef.current?.getIdx() ?? 0
      setTimeout(() => flipBookRef.current?.jumpTo(mi), 0)
    }
  }, [isMobile])

  // ── Keyboard ───────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return
      if (e.key === 'ArrowRight') flipNext()
      if (e.key === 'ArrowLeft')  flipPrev()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [flipNext, flipPrev])

  // ── Scroll wheel (desktop only) ─────────────────────────────────
  useEffect(() => {
    let cd = false
    const handler = (e: WheelEvent) => {
      if (isMobile || cd) return
      cd = true; setTimeout(() => { cd = false }, 600)
      if (e.deltaY > 0 || e.deltaX > 0) flipNext(); else flipPrev()
    }
    document.addEventListener('wheel', handler, { passive: true })
    return () => document.removeEventListener('wheel', handler)
  }, [isMobile, flipNext, flipPrev])

  // ── Fullscreen ─────────────────────────────────────────────────
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {})
    else document.exitFullscreen()
  }, [])

  return (
    <>
      <IntroScreen
        isVisible={isIntroVisible}
        onOpen={handleOpen}
        onTocClick={() => setIsTocOpen(true)}
      />

      <Chrome
        isVisible={isChromeVisible}
        isChromeHidden={isChromeHidden}
        isTocOpen={isTocOpen}
        soundOn={soundOn}
        isMobile={isMobile}
        navState={navState}
        onToggleToc={() => setIsTocOpen(v => !v)}
        onToggleSound={toggleSound}
        onFlipNext={flipNext}
        onFlipPrev={flipPrev}
        onToggleFullscreen={toggleFullscreen}
      />

      {isChromeVisible && (
        <SwipeHint isVisible={isSwipeHintVisible} />
      )}

      <TOCPanel
        isOpen={isTocOpen}
        onClose={() => setIsTocOpen(false)}
        onJump={handleTocJump}
      />

      {/* FlipBook (StPageFlip) — desktop/tablet, hidden on mobile via CSS */}
      <FlipBook
        ref={flipBookRef}
        playFlipSound={playFlipSound}
        onHideHint={hideHint}
        onNavChange={handleDesktopNavChange}
        onResetHide={resetHideTimer}
      />

      {/* MobileView — swipe carousel, hidden on desktop via CSS */}
      <MobileView
        ref={mobileRef}
        playFlipSound={playFlipSound}
        onHideHint={hideHint}
        onNavChange={handleMobileNavChange}
        onResetHide={resetHideTimer}
      />
    </>
  )
}
