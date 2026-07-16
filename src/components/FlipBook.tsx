/**
 * FlipBook — wraps StPageFlip (page-flip npm) for the desktop/tablet reading experience.
 *
 * Architecture note:
 * StPageFlip physically moves page elements out of the host container and into its own
 * shadow structure (.stf__block). This means React cannot reliably track those DOM nodes
 * after StPageFlip takes over. To avoid React/StPageFlip DOM conflicts, ALL page content
 * is created imperatively via document.createElement + innerHTML — never via React JSX
 * children inside the host container. The container itself (<div ref={containerRef} />) is
 * the only thing React renders here; everything inside it is owned by StPageFlip.
 */

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'
import { PageFlip } from 'page-flip'
import { PAGES } from '../data/pages'
import { pageInnerHTML, coverHTML, animateCounters } from '../data/pageHTML'
import type { NavState } from './Chrome'

export interface FlipBookHandle {
  flipNext: () => void
  flipPrev: () => void
  jumpTo: (target: number) => void
  getFlipped: () => number
}

interface Props {
  playFlipSound: () => void
  onHideHint: () => void
  onNavChange: (nav: NavState) => void
  onResetHide: () => void
}

function makeNavState(pageIdx: number): NavState {
  const total = PAGES.length
  const progress = (pageIdx / (total - 1)) * 100
  const label =
    pageIdx === 0
      ? 'Cover'
      : pageIdx === total - 1
      ? 'Back Cover'
      : PAGES[pageIdx]?.title ?? `Page ${pageIdx + 1}`
  return {
    progress,
    label,
    canPrev: pageIdx > 0,
    canNext: pageIdx < total - 1,
  }
}

/** Build imperative HTMLElement for a single page — not rendered by React */
function buildPageEl(page: (typeof PAGES)[number]): HTMLElement {
  const div = document.createElement('div')
  div.className = 'stpf-page' + (page.isCover ? ' stpf-hard' : '')
  div.dataset.density = page.isCover ? 'hard' : 'soft'

  if (page.isCover) {
    div.innerHTML = coverHTML(page.id)
  } else {
    div.innerHTML = `<div class="flip-page-inner">
      ${pageInnerHTML(page.id)}
      ${page.meta ? `<div class="flip-page-num">${page.meta}</div>` : ''}
    </div>`
  }
  return div
}

export const FlipBook = forwardRef<FlipBookHandle, Props>(
  ({ playFlipSound, onHideHint, onNavChange, onResetHide }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const pfRef        = useRef<PageFlip | null>(null)
    const currentPage  = useRef(0)

    // Stable callback refs — captured at init via closure; updated each render
    const cbNav    = useRef(onNavChange)
    const cbHint   = useRef(onHideHint)
    const cbReset  = useRef(onResetHide)
    const cbSound  = useRef(playFlipSound)
    useEffect(() => { cbNav.current   = onNavChange   }, [onNavChange])
    useEffect(() => { cbHint.current  = onHideHint    }, [onHideHint])
    useEffect(() => { cbReset.current = onResetHide   }, [onResetHide])
    useEffect(() => { cbSound.current = playFlipSound }, [playFlipSound])

    useEffect(() => {
      const container = containerRef.current
      if (!container) return

      // ── Compute page dimensions to fill available viewport space ──────────
      // Page aspect ~3:4 (w:h); two pages side by side → book aspect 3:2.
      const cs     = getComputedStyle(document.documentElement)
      const topH   = parseFloat(cs.getPropertyValue('--topbar-h'))    || 60
      const botH   = parseFloat(cs.getPropertyValue('--bottombar-h')) || 80
      const availH = window.innerHeight - topH - botH - 24  // 12 px breathing room each side
      const availW = window.innerWidth  - 48                // 24 px each side

      const byH   = Math.round(availH * 0.75)   // constrain by height
      const byW   = Math.round(availW / 2)       // constrain by width
      const pageW = Math.max(200, Math.min(byH, byW, 560))
      const pageH = Math.round(pageW * (4 / 3))

      // ── Build page elements imperatively (never via React JSX) ────────────
      const pageEls = PAGES.map(buildPageEl)

      // ── Initialise StPageFlip ─────────────────────────────────────────────
      const pf = new PageFlip(container, {
        width:               pageW,
        height:              pageH,
        showCover:           true,
        usePortrait:         false,
        drawShadow:          true,
        flippingTime:        700,
        useMouseEvents:      true,
        autoSize:            true,  // scales to maxWidth (pageW*2) via padding-bottom
        maxShadowOpacity:    0.55,
        mobileScrollSupport: false,
        swipeDistance:       25,
        startPage:           0,
        clickEventForward:   true,
        showPageCorners:     true,
      } as never) // page-flip typedefs are loose across versions

      pf.loadFromHTML(pageEls)
      pfRef.current = pf

      // Emit initial nav state
      cbNav.current(makeNavState(0))

      // Flip event → nav + sound
      pf.on('flip', (e: { data: unknown }) => {
        const p = e.data as number
        currentPage.current = p
        cbNav.current(makeNavState(p))
        cbSound.current()
        cbHint.current()
        cbReset.current()

        // Animate stat counters when achievements page becomes visible
        if (p === 5 /* achieve */ || p === 4 /* chairman — left side in same spread */) {
          const block = container.querySelector('.stf__block')
          if (block) animateCounters(block as HTMLElement)
        }
      })

      // ── Cleanup ───────────────────────────────────────────────────────────
      // IMPORTANT: do NOT call pf.destroy() here.
      // pf.destroy() calls element.remove() which detaches the container from the DOM.
      // React does not re-insert a detached host node on subsequent renders (same fiber,
      // same DOM node), making all future initialisations fail.
      // Instead: call ui.destroy() which only removes the StPageFlip-injected children
      // (.stf__block, .stf__wrapper) while the container itself stays in the document.
      // On the next effect run the container is still in the document, so a fresh call
      // to new PageFlip() can start cleanly.
      return () => {
        try { pfRef.current?.getUI().destroy() } catch (_) { /* ignore */ }
        // Remove the .stf__parent class StPageFlip added (cosmetic clean-up)
        container.classList.remove('stf__parent')
        container.style.cssText = ''
        pfRef.current = null
      }
    // Empty deps: run once per mount; callbacks are stable via refs above
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const flipNext = useCallback(() => {
      pfRef.current?.flipNext('bottom' as never)
    }, [])

    const flipPrev = useCallback(() => {
      pfRef.current?.flipPrev('bottom' as never)
    }, [])

    const jumpTo = useCallback((target: number) => {
      const pf = pfRef.current
      if (!pf) return
      const clamped = Math.max(0, Math.min(PAGES.length - 1, target))
      pf.turnToPage(clamped)
      currentPage.current = clamped
      cbNav.current(makeNavState(clamped))
      cbHint.current()
    }, [])

    useImperativeHandle(ref, () => ({
      flipNext,
      flipPrev,
      jumpTo,
      getFlipped: () => currentPage.current,
    }), [flipNext, flipPrev, jumpTo])

    // The container is the ONLY thing React renders here.
    // All content inside is managed by StPageFlip after the effect runs.
    return (
      <div className="book-wrap" aria-label="Magazine pages" role="region">
        <div ref={containerRef} className="stpf-host" />
      </div>
    )
  },
)

FlipBook.displayName = 'FlipBook'
