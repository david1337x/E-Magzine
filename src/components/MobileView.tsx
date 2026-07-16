import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { PAGES } from '../data/pages'
import { pageInnerHTML, animateCounters } from '../data/pageHTML'
import type { NavState } from './Chrome'

export interface MobileViewHandle {
  next: () => void
  prev: () => void
  jumpTo: (idx: number) => void
  getIdx: () => number
}

interface Props {
  playFlipSound: () => void
  onHideHint: () => void
  onNavChange: (nav: NavState) => void
  onResetHide: () => void
}

const ANIM_MS = 340

function makeNavState(idx: number): NavState {
  const progress = (idx / (PAGES.length - 1)) * 100
  const label =
    idx === 0
      ? 'Cover'
      : idx === PAGES.length - 1
      ? 'Back Cover'
      : PAGES[idx].title
  return { progress, label, canPrev: idx > 0, canNext: idx < PAGES.length - 1 }
}

// Renders a single page's content into a card element
function renderCardContent(card: HTMLDivElement, idx: number) {
  if (idx < 0 || idx >= PAGES.length) {
    card.innerHTML = ''
    card.style.visibility = 'hidden'
    return
  }
  card.style.visibility = 'visible'
  const page = PAGES[idx]

  // We set a data attribute so React doesn't conflict with imperative innerHTML
  card.dataset.pageId = page.id

  if (page.isCover) {
    card.innerHTML = `
      <div class="m-cover-inner">
        <img class="crest-big" src="/logo.svg" alt="St. Joseph's School crest" style="object-fit:contain"/>
        ${page.id === 'cover' ? `
          <div class="mag-title">The Josephian</div>
          <div class="school">St. Joseph's School, Greater Noida</div>
          <div class="motto">"To Work and Serve in Love"</div>
          <div class="vol">Vol. XXIV — 2025/26</div>
        ` : `
          <div class="motto" style="margin-top:0">"To Work and Serve in Love"</div>
          <div class="school">stjosephsgn.com</div>
        `}
      </div>`
  } else {
    card.innerHTML = `<div class="m-page-inner">${pageInnerHTML(page.id)}<div class="m-page-num">${page.meta ?? ''}</div></div>`
    animateCounters(card)
  }
}


export const MobileView = forwardRef<MobileViewHandle, Props>(
  ({ playFlipSound, onHideHint, onNavChange, onResetHide: _onResetHide }, ref) => {
    const [mIdx, setMIdx] = useState(0)
    const stateRef    = useRef<'idle' | 'animating'>('idle')
    const isAnimating = useRef(false)
    const cardRefs    = useRef<(HTMLDivElement | null)[]>([null, null, null])
    const viewRef     = useRef<HTMLDivElement>(null)
    const dragRef     = useRef<{
      startX: number; startY: number; lastX: number; lastT: number
      velocity: number; isHoriz: boolean | null; offset: number
    } | null>(null)
    const pinchRef    = useRef<{ dist: number; scale0: number } | null>(null)
    const lastTapRef  = useRef(0)
    const zoomRef     = useRef(1)

    // ── Helpers ────────────────────────────────────────────────────
    const getWidth = () => viewRef.current?.offsetWidth ?? window.innerWidth

    const reposition = useCallback((instant: boolean, baseIdx: number) => {
      const w = getWidth()
      cardRefs.current.forEach((card, i) => {
        if (!card) return
        const offset = (i - 1) * w
        if (instant) {
          card.style.transition = 'none'
          card.style.transform  = `translateX(${offset}px)`
        } else {
          card.style.transform = `translateX(${offset}px)`
        }
      })
    }, [])

    const refreshContent = useCallback((idx: number) => {
      cardRefs.current.forEach((card, slot) => {
        if (!card) return
        renderCardContent(card, idx - 1 + slot)
      })
    }, [])

    // After mIdx state commits, sync card positions instantly (before paint)
    useLayoutEffect(() => {
      if (isAnimating.current) return
      refreshContent(mIdx)
      reposition(true, mIdx)
    }, [mIdx, refreshContent, reposition])

    // Report nav state
    useEffect(() => { onNavChange(makeNavState(mIdx)) }, [mIdx, onNavChange])

    // Initial render
    useEffect(() => {
      refreshContent(0)
      reposition(true, 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // ── Animate to next/prev ────────────────────────────────────────
    const animateTo = useCallback(
      (dir: 'next' | 'prev', fromIdx: number) => {
        if (stateRef.current !== 'idle') return
        const canNext = fromIdx < PAGES.length - 1
        const canPrev = fromIdx > 0
        if (dir === 'next' && !canNext) return
        if (dir === 'prev' && !canPrev) return

        stateRef.current = 'animating'
        isAnimating.current = true
        playFlipSound()

        const w = getWidth()
        cardRefs.current.forEach((card, i) => {
          if (!card) return
          const base   = (i - 1) * w
          const shift  = dir === 'next' ? -w : w
          card.style.transition = `transform ${ANIM_MS}ms cubic-bezier(0.25,0.46,0.45,0.94)`
          card.style.transform  = `translateX(${base + shift}px)`
        })

        setTimeout(() => {
          const newIdx = dir === 'next' ? fromIdx + 1 : fromIdx - 1
          isAnimating.current = false
          stateRef.current = 'idle'
          setMIdx(newIdx)       // triggers useLayoutEffect: refreshContent + reposition
          onHideHint()
        }, ANIM_MS)
      },
      [playFlipSound, onHideHint],
    )

    const next = useCallback(() => {
      setMIdx(cur => { animateTo('next', cur); return cur })
    }, [animateTo])

    const prev = useCallback(() => {
      setMIdx(cur => { animateTo('prev', cur); return cur })
    }, [animateTo])

    const jumpTo = useCallback((idx: number) => {
      if (stateRef.current !== 'idle') return
      const target = Math.max(0, Math.min(PAGES.length - 1, idx))
      isAnimating.current = false  // allow useLayoutEffect to run
      setMIdx(target)
      onHideHint()
    }, [onHideHint])

    useImperativeHandle(ref, () => ({ next, prev, jumpTo, getIdx: () => mIdx }), [
      next, prev, jumpTo, mIdx,
    ])

    // ── Touch handling ──────────────────────────────────────────────
    useEffect(() => {
      const view = viewRef.current
      if (!view) return

      const pinchDist = (touches: TouchList) => {
        const dx = touches[0].clientX - touches[1].clientX
        const dy = touches[0].clientY - touches[1].clientY
        return Math.hypot(dx, dy)
      }

      const applyZoom = (scale: number, animate: boolean) => {
        zoomRef.current = scale
        const curr = cardRefs.current[1]
        if (!curr) return
        curr.style.transition = animate ? 'transform 300ms ease' : 'none'
        curr.style.transformOrigin = '50% 50%'
        curr.style.transform = scale <= 1 ? 'translateX(0px)' : `translateX(0px) scale(${scale})`
        cardRefs.current[0]!.style.visibility = scale > 1.05 ? 'hidden' : 'visible'
        cardRefs.current[2]!.style.visibility = scale > 1.05 ? 'hidden' : 'visible'
        if (scale <= 1) {
          zoomRef.current = 1
          reposition(false, mIdx)
        }
      }

      const onTouchStart = (e: TouchEvent) => {
        if (e.touches.length === 2) {
          pinchRef.current = { dist: pinchDist(e.touches), scale0: zoomRef.current }
          dragRef.current = null
          return
        }
        if (e.touches.length !== 1 || stateRef.current !== 'idle') return

        const now = Date.now()
        if (now - lastTapRef.current < 300) {
          lastTapRef.current = 0
          const newScale = zoomRef.current > 1.05 ? 1 : 2
          applyZoom(newScale, true)
          e.preventDefault()
          return
        }
        lastTapRef.current = now

        const t = e.touches[0]
        dragRef.current = {
          startX: t.clientX, startY: t.clientY,
          lastX: t.clientX, lastT: now,
          velocity: 0, isHoriz: null, offset: 0,
        }
      }

      const onTouchMove = (e: TouchEvent) => {
        if (pinchRef.current && e.touches.length === 2) {
          const newDist = pinchDist(e.touches)
          const scale = Math.max(1, Math.min(4, pinchRef.current.scale0 * (newDist / pinchRef.current.dist)))
          applyZoom(scale, false)
          e.preventDefault()
          return
        }
        const d = dragRef.current
        if (!d || e.touches.length !== 1) return
        const t   = e.touches[0]
        const dx  = t.clientX - d.startX
        const dy  = t.clientY - d.startY
        const now = Date.now()

        if (d.isHoriz === null) {
          if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
            d.isHoriz = Math.abs(dx) > Math.abs(dy)
          }
          return
        }
        if (!d.isHoriz) return

        e.preventDefault()
        d.velocity = (t.clientX - d.lastX) / Math.max(1, now - d.lastT)
        d.lastX = t.clientX; d.lastT = now
        d.offset = dx

        const w = getWidth()
        let eff = dx
        if ((mIdx === 0 && dx > 0) || (mIdx === PAGES.length - 1 && dx < 0)) {
          eff = dx * 0.25 // rubber-band at edges
        }
        cardRefs.current.forEach((card, i) => {
          if (!card) return
          card.style.transition = 'none'
          card.style.transform  = `translateX(${(i - 1) * w + eff}px)`
        })
      }

      const settle = (dir: 'next' | 'prev' | 'stay') => {
        setMIdx(cur => {
          if (dir === 'next' && cur < PAGES.length - 1) {
            stateRef.current = 'animating'
            isAnimating.current = true
            playFlipSound()
            const w = getWidth()
            cardRefs.current.forEach((card, i) => {
              if (!card) return
              card.style.transition = `transform ${ANIM_MS}ms cubic-bezier(0.25,0.46,0.45,0.94)`
              card.style.transform  = `translateX(${(i - 1) * w - w}px)`
            })
            setTimeout(() => {
              isAnimating.current = false
              stateRef.current = 'idle'
              setMIdx(prev => { onHideHint(); return prev + 1 })
            }, ANIM_MS)
          } else if (dir === 'prev' && cur > 0) {
            stateRef.current = 'animating'
            isAnimating.current = true
            playFlipSound()
            const w = getWidth()
            cardRefs.current.forEach((card, i) => {
              if (!card) return
              card.style.transition = `transform ${ANIM_MS}ms cubic-bezier(0.25,0.46,0.45,0.94)`
              card.style.transform  = `translateX(${(i - 1) * w + w}px)`
            })
            setTimeout(() => {
              isAnimating.current = false
              stateRef.current = 'idle'
              setMIdx(prev => { onHideHint(); return prev - 1 })
            }, ANIM_MS)
          } else {
            // Snap back
            const w = getWidth()
            cardRefs.current.forEach((card, i) => {
              if (!card) return
              card.style.transition = `transform 300ms cubic-bezier(0.25,0.46,0.45,0.94)`
              card.style.transform  = `translateX(${(i - 1) * w}px)`
            })
          }
          return cur
        })
      }

      const onTouchEnd = (e: TouchEvent) => {
        pinchRef.current = null
        const d = dragRef.current
        if (!d) return
        dragRef.current = null
        if (!d.isHoriz) return

        const w   = getWidth()
        const thr = w * 0.28
        if      (d.offset < -thr || d.velocity < -0.5) settle('next')
        else if (d.offset >  thr || d.velocity >  0.5) settle('prev')
        else settle('stay')
      }

      const onTouchCancel = () => {
        pinchRef.current = null
        dragRef.current  = null
        reposition(false, mIdx)
      }

      view.addEventListener('touchstart',  onTouchStart,  { passive: false })
      view.addEventListener('touchmove',   onTouchMove,   { passive: false })
      view.addEventListener('touchend',    onTouchEnd,    { passive: true  })
      view.addEventListener('touchcancel', onTouchCancel, { passive: true  })

      return () => {
        view.removeEventListener('touchstart',  onTouchStart)
        view.removeEventListener('touchmove',   onTouchMove)
        view.removeEventListener('touchend',    onTouchEnd)
        view.removeEventListener('touchcancel', onTouchCancel)
      }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [mIdx, playFlipSound, onHideHint, reposition])

    // Reposition on resize / orientation change
    useEffect(() => {
      const onResize = () => {
        if (!isAnimating.current) reposition(true, mIdx)
      }
      window.addEventListener('resize', onResize, { passive: true })
      window.addEventListener('orientationchange', () => setTimeout(onResize, 200), { passive: true })
      return () => window.removeEventListener('resize', onResize)
    }, [mIdx, reposition])

    return (
      <div className="mobile-view" ref={viewRef} aria-label="Magazine page" role="region">
        {[0, 1, 2].map(slot => (
          <div
            key={slot}
            className="m-card"
            ref={el => { cardRefs.current[slot] = el }}
            aria-hidden={slot !== 1}
          />
        ))}
      </div>
    )
  },
)

MobileView.displayName = 'MobileView'
