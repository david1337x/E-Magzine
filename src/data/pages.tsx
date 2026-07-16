export interface PageData {
  id: string
  title: string
  isCover?: boolean
  meta?: string
}

export const PAGES: PageData[] = [
  { id: 'cover',      title: 'Front Cover',          isCover: true              },
  { id: 'editorial',  title: 'Editorial Board',       meta: '02'                 },
  { id: 'toc',        title: 'Table of Contents',     meta: '03'                 },
  { id: 'principal',  title: "Principal's Message",   meta: '05'                 },
  { id: 'chairman',   title: "Chairman's Message",    meta: '06'                 },
  { id: 'achieve',    title: 'Annual Achievements',   meta: '07'                 },
  { id: 'sports',     title: 'Sports & Cultural Life',meta: '08'                 },
  { id: 'alumni',     title: 'Alumni Voices',         meta: '09'                 },
  { id: 'vision',     title: 'The Year Ahead',        meta: '10'                 },
  { id: 'back',       title: 'Back Cover',            isCover: true              },
]
