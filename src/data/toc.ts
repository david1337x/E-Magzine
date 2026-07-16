export interface TOCEntry {
  label: string
  /** StPageFlip page index (matches PAGES[] index directly) */
  desktopTarget: number
  /** mIdx value (page index in PAGES[]) used by MobileView */
  mobileTarget: number
  page: string
}

// PAGES[] index reference:
//  0: cover          8: vision
//  1: editorial      9: back
//  2: toc
//  3: principal
//  4: chairman
//  5: achieve
//  6: sports
//  7: alumni

export const TOC_ENTRIES: TOCEntry[] = [
  { label: "Principal's Message",    desktopTarget: 3, mobileTarget: 3, page: '05' },
  { label: "Chairman's Message",     desktopTarget: 4, mobileTarget: 4, page: '06' },
  { label: "Annual Achievements",    desktopTarget: 5, mobileTarget: 5, page: '07' },
  { label: "Sports & Cultural Life", desktopTarget: 6, mobileTarget: 6, page: '08' },
  { label: "Alumni Voices",          desktopTarget: 7, mobileTarget: 7, page: '09' },
  { label: "The Year Ahead",         desktopTarget: 8, mobileTarget: 8, page: '10' },
]
