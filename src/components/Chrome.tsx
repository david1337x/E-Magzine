export interface NavState {
  progress: number   // 0–100
  label: string
  canPrev: boolean
  canNext: boolean
}

interface Props {
  isVisible: boolean
  isChromeHidden: boolean
  isTocOpen: boolean
  soundOn: boolean
  isMobile: boolean
  navState: NavState
  onToggleToc: () => void
  onToggleSound: () => void
  onFlipNext: () => void
  onFlipPrev: () => void
  onToggleFullscreen: () => void
}

export function Chrome({
  isVisible,
  isChromeHidden,
  soundOn,
  isMobile,
  navState,
  onToggleToc,
  onToggleSound,
  onFlipNext,
  onFlipPrev,
  onToggleFullscreen,
}: Props) {
  const cls = [
    'chrome',
    isVisible ? 'chrome-show' : '',
    isChromeHidden ? 'chrome-hidden' : '',
  ].filter(Boolean).join(' ')

  return (
    <div className={cls} role="navigation" aria-label="Magazine controls">
      {/* ── Top bar ── */}
      <div className="topbar">
        <div className="brand-mark">
          <div className="brand-icon" aria-hidden="true">
            <img src="/logo.svg" alt="" width={22} height={22} style={{ objectFit: 'contain' }} />
          </div>
          <span className="brand-name">The Josephian</span>
        </div>
        <div className="top-tools">
          <button
            className={`tool-btn sound-btn${soundOn ? ' active' : ''}`}
            onClick={onToggleSound}
            title="Toggle sound"
            aria-label="Toggle page-turn sound"
            aria-pressed={soundOn}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path d="M4 9v6h4l5 5V4L8 9H4z" />
              <line x1="16" y1="9" x2="22" y2="15" />
              <line x1="22" y1="9" x2="16" y2="15" />
            </svg>
          </button>
          <button
            className="tool-btn"
            onClick={onToggleFullscreen}
            title="Fullscreen"
            aria-label="Toggle fullscreen"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path d="M8 3H4v4M16 3h4v4M8 21H4v-4M16 21h4v-4" />
            </svg>
          </button>
          <button
            className="toc-toggle-btn"
            onClick={onToggleToc}
            aria-label="Open table of contents"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="14" y2="17" />
            </svg>
            <span className="toc-label">Contents</span>
          </button>
        </div>
      </div>

      {/* ── Desktop bottom bar ── */}
      {!isMobile && (
        <div className="bottombar" aria-label="Page navigation">
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Reading progress"
            aria-valuenow={Math.round(navState.progress)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="progress-fill" style={{ width: `${navState.progress}%` }} />
          </div>
          <div className="nav-cluster">
            <button
              className="nav-arrow"
              onClick={onFlipPrev}
              disabled={!navState.canPrev}
              aria-label="Previous page"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <div className="page-count" role="status" aria-live="polite">{navState.label}</div>
            <button
              className="nav-arrow"
              onClick={onFlipNext}
              disabled={!navState.canNext}
              aria-label="Next page"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* ── Mobile bottom bar ── */}
      {isMobile && (
        <div className="mobile-bottombar" aria-label="Navigation">
          <div className="mob-progress">
            <div className="mob-progress-fill" style={{ width: `${navState.progress}%` }} />
          </div>
          <div className="mob-page-label" role="status" aria-live="polite">{navState.label}</div>
          <div className="mobile-nav">
            <button
              className={`mob-btn${!navState.canPrev ? ' disabled' : ''}`}
              onClick={onFlipPrev}
              aria-label="Previous page"
              disabled={!navState.canPrev}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              <span className="mob-label">Prev</span>
            </button>

            <button className="mob-btn" onClick={onToggleToc} aria-label="Table of contents">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="14" y2="17" />
              </svg>
              <span className="mob-label">Contents</span>
            </button>

            {/* Page indicator */}
            <div className="mob-btn" style={{ pointerEvents: 'none', flex: 1.2 }}>
              <span className="mob-page-num">{navState.label.split(' ')[0]}</span>
              <span className="mob-page-total">{navState.label}</span>
            </div>

            <button className="mob-btn" onClick={onToggleFullscreen} aria-label="Fullscreen">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                <path d="M8 3H4v4M16 3h4v4M8 21H4v-4M16 21h4v-4" />
              </svg>
              <span className="mob-label">Full</span>
            </button>

            <button
              className={`mob-btn${!navState.canNext ? ' disabled' : ''}`}
              onClick={onFlipNext}
              aria-label="Next page"
              disabled={!navState.canNext}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
              <span className="mob-label">Next</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
