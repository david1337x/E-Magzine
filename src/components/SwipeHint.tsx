interface Props {
  isVisible: boolean
}

export function SwipeHint({ isVisible }: Props) {
  return (
    <div className={`swipe-hint${isVisible ? ' show' : ''}`} role="status" aria-live="polite">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path d="M9 6l6 6-6 6" />
      </svg>
      Drag or swipe a page to turn it
    </div>
  )
}
