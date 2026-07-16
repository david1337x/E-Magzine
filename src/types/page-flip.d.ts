declare module 'page-flip' {
  export class PageFlip {
    constructor(element: HTMLElement, settings: Record<string, unknown>)
    loadFromHTML(items: NodeListOf<HTMLElement> | HTMLElement[]): void
    loadFromImages(images: string[]): void
    flipNext(corner?: string): void
    flipPrev(corner?: string): void
    flip(page: number, corner?: string): void
    turnToPage(page: number): void
    turnToNextPage(): void
    turnToPrevPage(): void
    getCurrentPageIndex(): number
    getPageCount(): number
    getOrientation(): string
    getState(): string
    getUI(): { destroy(): void; update(): void }
    getRender(): unknown
    getSettings(): Record<string, unknown>
    update(): void
    destroy(): void
    on(event: string, callback: (e: { data: unknown }) => void): this
    off(event: string, callback: (e: { data: unknown }) => void): this
  }
}
