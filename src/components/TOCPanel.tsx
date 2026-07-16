import { useState } from 'react'
import { TOC_ENTRIES, type TOCEntry } from '../data/toc'

interface Props {
  isOpen: boolean
  onClose: () => void
  onJump: (entry: TOCEntry) => void
}

export function TOCPanel({ isOpen, onClose, onJump }: Props) {
  const [query, setQuery] = useState('')

  const filtered = query
    ? TOC_ENTRIES.filter(e => e.label.toLowerCase().includes(query.toLowerCase()))
    : TOC_ENTRIES

  return (
    <>
      <div
        className={`toc-backdrop${isOpen ? ' show' : ''}`}
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        className={`toc-panel${isOpen ? ' open' : ''}`}
        aria-label="Table of contents"
        aria-hidden={!isOpen}
      >
        <div className="toc-header">
          <div>
            <div className="toc-heading">Contents</div>
            <div className="toc-sub">Jump to any section</div>
          </div>
          <button className="toc-close" onClick={onClose} aria-label="Close table of contents">✕</button>
        </div>

        <div className="search-wrap">
          <input
            className="search-box"
            type="search"
            placeholder="Search articles…"
            aria-label="Search articles"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>

        <div className="toc-list-wrap" role="list">
          {TOC_ENTRIES.map((entry, idx) => (
            <div
              key={entry.label}
              className={`toc-item${!filtered.includes(entry) ? ' hide' : ''}`}
              role="listitem"
              tabIndex={0}
              aria-label={entry.label}
              onClick={() => onJump(entry)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onJump(entry) }}
            >
              <span className="num">{String(idx + 1).padStart(2, '0')}</span>
              <span className="label">{entry.label}</span>
              <span className="meta">p.{entry.page}</span>
            </div>
          ))}
        </div>
      </aside>
    </>
  )
}
