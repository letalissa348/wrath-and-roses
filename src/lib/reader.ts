export interface ReaderPrefs {
  fontSize: number
  fontFamily: 'serif' | 'sans' | 'gothic'
  lineSpacing: number
}

const KEY = 'wr-reader-prefs'

export function getReaderPrefs(): ReaderPrefs {
  if (typeof window === 'undefined') return { fontSize: 18, fontFamily: 'serif', lineSpacing: 1.8 }
  try {
    return {
      fontSize: 18,
      fontFamily: 'serif',
      lineSpacing: 1.8,
      ...JSON.parse(window.localStorage.getItem(KEY) ?? '{}'),
    }
  } catch {
    return { fontSize: 18, fontFamily: 'serif', lineSpacing: 1.8 }
  }
}

export function saveReaderPrefs(prefs: ReaderPrefs) {
  window.localStorage.setItem(KEY, JSON.stringify(prefs))
}

interface ProgressEntry {
  slug: string
  chapterIndex: number
  scrollPercent: number
  updatedAt: number
}

const PROGRESS_KEY = 'wr-progress'

export function getAllProgress(): ProgressEntry[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(window.localStorage.getItem(PROGRESS_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function saveProgress(entry: ProgressEntry) {
  const all = getAllProgress().filter((p) => p.slug !== entry.slug)
  all.unshift(entry)
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(all.slice(0, 100)))
}

export function getProgressFor(slug: string): ProgressEntry | undefined {
  return getAllProgress().find((p) => p.slug === slug)
}

const FAVORITES_KEY = 'wr-favorites'

export function getFavoriteSlugs(): string[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(window.localStorage.getItem(FAVORITES_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function toggleFavoriteSlug(slug: string) {
  const list = getFavoriteSlugs()
  const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]
  window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next))
  window.dispatchEvent(new Event('wr-favorites-update'))
}

