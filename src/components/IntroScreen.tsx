interface Props {
  isVisible: boolean
  onOpen: () => void
  onTocClick: () => void
}

export function IntroScreen({ isVisible, onOpen, onTocClick }: Props) {
  return (
    <div className={`intro${isVisible ? '' : ' hidden'}`} role="main" aria-label="The Josephian E-Magazine landing page">
      {/* Top strip */}
      <div className="intro-topstrip">
        <div className="intro-topstrip-left">
          <img src="/logo.svg" alt="St. Joseph's School crest" width={32} height={32} style={{ objectFit: 'contain' }} />
          <span className="intro-topstrip-school">St. Joseph's School, Greater Noida</span>
        </div>
        <span className="intro-topstrip-vol">Vol. XXIV · 2025–26</span>
      </div>

      {/* Hero */}
      <div className="intro-hero">
        <div className="intro-orb-tr" aria-hidden="true" />
        <div className="intro-orb-bl" aria-hidden="true" />

        <div className="intro-crest-circle" aria-hidden="true">
          <img src="/logo.svg" alt="" width={52} height={52} style={{ objectFit: 'contain' }} />
        </div>

        <div className="intro-eyebrow" aria-hidden="true">Annual E-Magazine</div>

        <h1 className="intro-title">The <em>Josephian</em></h1>
        <p className="intro-sub">Academic Year 2025–26</p>
        <div className="intro-rule" aria-hidden="true" />

        {/* Cover card */}
        <div className="cover-stage" aria-hidden="true">
          <div className="cover-mini">
            <div className="cover-mini-accent" />
            <img src="/logo.svg" alt="" width={48} height={48} style={{ objectFit: 'contain', marginBottom: 10 }} />
            <div className="cover-mini-title">The Josephian</div>
            <div className="cover-mini-school">St. Joseph's School</div>
            <div className="cover-mini-motto">"To Work and Serve in Love"</div>
            <div className="cover-mini-vol">Vol. XXIV · 2025/26</div>
          </div>
        </div>

        <button className="cta-open" onClick={onOpen} aria-label="Open the magazine">
          <span>Open the Magazine</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>

        <p className="intro-hint" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M9 18l6-6-6-6" />
          </svg>
          Swipe or use arrow keys to navigate
        </p>
      </div>

      {/* Bottom strip */}
      <div className="intro-bottomstrip" aria-hidden="true">
        <span className="intro-bottomstrip-label">10 pages · Interactive Edition</span>
        <div className="intro-bottomstrip-links">
          <span onClick={onTocClick}>TOC</span>
          <span>Search</span>
          <span>Bookmark</span>
          <span>Share</span>
        </div>
      </div>
    </div>
  )
}
