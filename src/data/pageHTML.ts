/**
 * Imperative HTML-string renderers for page content.
 * Used by FlipBook (StPageFlip, desktop) and MobileView (carousel, mobile).
 * Keeping content here prevents duplication across the two rendering modes.
 */

/** Inner markup for standard (non-cover) pages */
export function pageInnerHTML(id: string): string {
  switch (id) {
    case 'editorial':
      return `
        <div class="eyebrow">From the Desk</div>
        <div class="page-title">Editorial <em>Board</em></div>
        <div class="rule"></div>
        <div class="page-body">
          This year's Josephian was shaped by a student-led editorial team spanning classes
          IX–XII, working alongside our Faculty Advisor to gather stories, verify facts,
          and design every spread you're about to turn through.<br><br>
          <em>[Add student editor names, class, and roles here — Editor-in-Chief, Design Lead,
          Photography Lead, Faculty Advisor.]</em>
        </div>`

    case 'toc':
      return `
        <div class="eyebrow">Inside This Issue</div>
        <div class="page-title">Contents</div>
        <div class="rule"></div>
        <ul class="toc-list-page">
          <li><span><span class="n">01</span>Principal's Message</span><span>05</span></li>
          <li><span><span class="n">02</span>Chairman's Message</span><span>06</span></li>
          <li><span><span class="n">03</span>Annual Achievements</span><span>07</span></li>
          <li><span><span class="n">04</span>Sports &amp; Cultural Life</span><span>08</span></li>
          <li><span><span class="n">05</span>Alumni Voices</span><span>09</span></li>
          <li><span><span class="n">06</span>The Year Ahead</span><span>10</span></li>
        </ul>`

    case 'principal':
      return `
        <div class="eyebrow">From the Principal's Desk</div>
        <div class="page-title">A Year of <em>Growth</em></div>
        <div class="rule"></div>
        <div class="page-body">
          It is with immense pride that I present this year's edition of The Josephian — a
          reflection of the curiosity, discipline, and compassion our students carry into
          everything they do.<br><br>
          Since our founding in 2000, St. Joseph's has grown into a community nearly 24 years
          in the making, guided always by our motto: <em>"To Work and Serve in Love."</em>
          <br><br>
          <em>[Replace with the Principal's actual message, portrait, and signature.]</em>
        </div>`

    case 'chairman':
      return `
        <div class="eyebrow">From the Management</div>
        <div class="page-title">Our <em>Foundation</em></div>
        <div class="rule"></div>
        <div class="page-body" style="position:relative">
          St. Joseph's School remains committed to holistic, values-based education under the
          Roman Catholic Diocese of Agra Education Society.<br><br>
          <em>[Replace with the Chairman/Manager's message and portrait.]</em>
          <div class="hotspot" style="top:60%;left:70%" aria-label="Play audio message">
            <div class="tooltip">Play audio message</div>
          </div>
        </div>`

    case 'achieve':
      return `
        <div class="eyebrow">By the Numbers</div>
        <div class="page-title">Annual <em>Achievements</em></div>
        <div class="rule"></div>
        <div class="page-body">Academic, sporting, and cultural milestones from across the year.</div>
        <div class="stat-grid">
          <div class="stat"><div class="num" data-count="100" data-suffix="%">0%</div><div class="lbl">ICSE / ISC Pass Rate</div></div>
          <div class="stat"><div class="num" data-count="42"  data-suffix="+">0+</div><div class="lbl">Inter-School Trophies</div></div>
          <div class="stat"><div class="num" data-count="2500" data-suffix="+">0+</div><div class="lbl">Students Enrolled</div></div>
          <div class="stat"><div class="num" data-count="24"  data-suffix="+">0+</div><div class="lbl">Years of Legacy</div></div>
        </div>`

    case 'sports':
      return `
        <div class="eyebrow">On the Field &amp; On Stage</div>
        <div class="page-title">Sports &amp; <em>Culture</em></div>
        <div class="rule"></div>
        <div class="gal-grid">
          <div class="gal-tile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/></svg>
            <div class="cap">Athletics Meet</div>
          </div>
          <div class="gal-tile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
            <div class="cap">Music Night</div>
          </div>
          <div class="gal-tile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
            <div class="cap">Art Gallery</div>
          </div>
          <div class="gal-tile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12l5 5L20 7"/></svg>
            <div class="cap">Debate Finals</div>
          </div>
        </div>`

    case 'alumni':
      return `
        <div class="eyebrow">Where They Are Now</div>
        <div class="page-title">Alumni <em>Voices</em></div>
        <div class="rule"></div>
        <div class="page-body">
          Josephians go on to shape careers across medicine, engineering, the arts, and public
          service — carrying the school's values forward.<br><br>
          <em>[Add 2–3 short alumni quotes with graduation year and current pursuit.]</em>
        </div>`

    case 'vision':
      return `
        <div class="eyebrow">Looking Forward</div>
        <div class="page-title">The Year <em>Ahead</em></div>
        <div class="rule"></div>
        <div class="page-body">
          New labs, an expanded arts wing, and an ever-growing calendar of competitions await
          next year's Josephians.<br><br>
          <em>[Add upcoming initiatives, farewell notes to graduating seniors, and closing remarks.]</em>
        </div>`

    default:
      return ''
  }
}

/** Full HTML for a cover page (front or back) */
export function coverHTML(id: string): string {
  if (id === 'cover') {
    return `
      <div class="flip-cover-face">
        <img class="crest-big" src="/logo.svg" alt="St. Joseph's School crest" style="object-fit:contain"/>
        <div class="mag-title">The Josephian</div>
        <div class="school">St. Joseph's School, Greater Noida</div>
        <div class="motto">"To Work and Serve in Love"</div>
        <div class="vol">Vol. XXIV — 2025/26</div>
      </div>`
  }
  // back cover
  return `
    <div class="flip-cover-face">
      <img class="crest-big" src="/logo.svg" alt="St. Joseph's School crest" style="object-fit:contain"/>
      <div class="motto" style="margin-top:0">"To Work and Serve in Love"</div>
      <div class="school">stjosephsgn.com</div>
    </div>`
}

/** Animate count-up for stat numbers inside a root element */
export function animateCounters(root: HTMLElement): void {
  root.querySelectorAll<HTMLElement>('.stat .num[data-count]').forEach(el => {
    if (el.dataset.done) return
    el.dataset.done = '1'
    const target = parseInt(el.dataset.count ?? '0', 10)
    const suffix = el.dataset.suffix ?? '+'
    let cur = 0
    const step = Math.max(1, Math.round(target / 40))
    const tick = () => {
      cur = Math.min(target, cur + step)
      el.textContent = cur + suffix
      if (cur < target) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}
