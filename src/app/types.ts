import type { Clip } from '../motion/compare'
import type { Entry, Page, Settings } from './store'

export type Input = 'off' | 'camera' | 'sample'
export type Panel =
  'help' | 'settings' | 'privacy' | 'rules' | 'switch' | 'import' | 'source' | 'report'
export type Shared = {
  prefs: Settings
  patch: (v: Partial<Settings>) => void
  modal: (s: Panel | null) => void
  toast: (s: string) => void
  open: (i: number, input?: Input, group?: number) => void
}

export type PracticeOptions = {
  course: number
  initial: Input
  segment?: number
  clip: Clip | null
}

export type PracticeProps = Shared &
  PracticeOptions & { panel: Panel | null; save: (e: Entry) => boolean; remove: () => void }
export type LibraryProps = Shared & {
  panel: Panel | null
  option: PracticeOptions
  mirror: number | null
  watch: (id: number) => void
  page: Page
  go: (page: Page) => void
  entries: Entry[]
  write: (rows: Entry[]) => boolean
  load: (clip: Clip) => void
}
