import type { Tone } from '@console/components'
import type { Component } from 'vue'
import {
  Activity,
  BookOpen,
  Bot,
  Brain,
  Building2,
  CalendarClock,
  Code,
  CreditCard,
  FlaskConical,
  GitCommitVertical,
  KeyRound,
  LayoutGrid,
  MessagesSquare,
  Palette,
  Plus,
  Puzzle,
  Rocket,
  ScrollText,
  Server,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  SquareTerminal,
  Users,
  Waypoints,
} from '@lucide/vue'
import { linkOptions, useMatches } from '@tanstack/vue-router'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export type Area = 'runtime' | 'observability' | 'deployment' | 'workspace'

export type Screen =
  | 'overview'
  | 'playground'
  | 'agents'
  | 'agent'
  | 'create'
  | 'conversations'
  | 'thread'
  | 'approvals'
  | 'automations'
  | 'automation'
  | 'memory'
  | 'knowledge'
  | 'monitoring'
  | 'traces'
  | 'trace'
  | 'evaluations'
  | 'logs'
  | 'revisions'
  | 'configuration'
  | 'developer'
  | 'deployments'
  | 'launch'
  | 'settings'
  | 'members'
  | 'keys'
  | 'integrations'
  | 'billing'
  | 'design'

interface Entry {
  key: Screen
  icon: Component
  link: object
  badge?: { count: number, tone: Tone }
}

interface Section {
  key: 'main' | 'data' | 'settings'
  entries: Entry[]
}

const loose = { includeSearch: false }

const areas: { key: Area, icon: Component, scoped: boolean, home: object, sections: Section[] }[] = [
  {
    key: 'runtime',
    icon: Bot,
    scoped: true,
    home: linkOptions({ to: '/' }),
    sections: [
      {
        key: 'main',
        entries: [
          { key: 'overview', icon: LayoutGrid, link: linkOptions({ to: '/', activeOptions: { exact: true, includeSearch: false } }) },
          { key: 'playground', icon: SquareTerminal, link: linkOptions({ to: '/playground', activeOptions: loose }) },
          { key: 'agents', icon: Bot, link: linkOptions({ to: '/agents', activeOptions: loose }), badge: { count: 8, tone: 'blue' } },
          { key: 'conversations', icon: MessagesSquare, link: linkOptions({ to: '/conversations', activeOptions: loose }) },
          { key: 'approvals', icon: ShieldCheck, link: linkOptions({ to: '/approvals', activeOptions: loose }), badge: { count: 3, tone: 'red' } },
          { key: 'automations', icon: CalendarClock, link: linkOptions({ to: '/automations', activeOptions: loose }), badge: { count: 6, tone: 'blue' } },
        ],
      },
      {
        key: 'data',
        entries: [
          { key: 'memory', icon: Brain, link: linkOptions({ to: '/memory', activeOptions: loose }) },
          { key: 'knowledge', icon: BookOpen, link: linkOptions({ to: '/knowledge', activeOptions: loose }) },
        ],
      },
    ],
  },
  {
    key: 'observability',
    icon: Activity,
    scoped: true,
    home: linkOptions({ to: '/monitoring' }),
    sections: [
      {
        key: 'main',
        entries: [
          { key: 'monitoring', icon: Activity, link: linkOptions({ to: '/monitoring', activeOptions: loose }) },
          { key: 'traces', icon: Waypoints, link: linkOptions({ to: '/traces', activeOptions: loose }), badge: { count: 817, tone: 'red' } },
          { key: 'evaluations', icon: FlaskConical, link: linkOptions({ to: '/evaluations', activeOptions: loose }) },
          { key: 'logs', icon: ScrollText, link: linkOptions({ to: '/logs', activeOptions: loose }) },
        ],
      },
    ],
  },
  {
    key: 'deployment',
    icon: Rocket,
    scoped: true,
    home: linkOptions({ to: '/revisions' }),
    sections: [
      {
        key: 'main',
        entries: [
          { key: 'revisions', icon: GitCommitVertical, link: linkOptions({ to: '/revisions', activeOptions: loose }), badge: { count: 1, tone: 'blue' } },
          { key: 'configuration', icon: SlidersHorizontal, link: linkOptions({ to: '/configuration', activeOptions: loose }) },
          { key: 'developer', icon: Code, link: linkOptions({ to: '/developer', activeOptions: loose }) },
        ],
      },
    ],
  },
  {
    key: 'workspace',
    icon: Building2,
    scoped: false,
    home: linkOptions({ to: '/deployments' }),
    sections: [
      {
        key: 'main',
        entries: [
          { key: 'deployments', icon: Server, link: linkOptions({ to: '/deployments', activeOptions: loose }), badge: { count: 6, tone: 'blue' } },
          { key: 'design', icon: Palette, link: linkOptions({ to: '/design', activeOptions: loose }) },
        ],
      },
      {
        key: 'settings',
        entries: [
          { key: 'settings', icon: Settings, link: linkOptions({ to: '/settings', activeOptions: { exact: true, includeSearch: false } }) },
          { key: 'members', icon: Users, link: linkOptions({ to: '/settings/members', activeOptions: loose }), badge: { count: 6, tone: 'blue' } },
          { key: 'keys', icon: KeyRound, link: linkOptions({ to: '/settings/keys', activeOptions: loose }) },
          { key: 'integrations', icon: Puzzle, link: linkOptions({ to: '/settings/integrations', activeOptions: loose }) },
          { key: 'billing', icon: CreditCard, link: linkOptions({ to: '/settings/billing', activeOptions: loose }) },
        ],
      },
    ],
  },
]

const actions = [
  { key: 'create', icon: Plus, link: linkOptions({ to: '/agents/new' }) },
  { key: 'launch', icon: Rocket, link: linkOptions({ to: '/deployments/new' }) },
  { key: 'playground', icon: SquareTerminal, link: linkOptions({ to: '/playground' }) },
] as const

export function useAreas() {
  const { t } = useI18n()
  return computed(() => areas.map(area => ({
    ...area,
    label: t(`shell.areas.${area.key}`),
    sections: area.sections.map(section => ({
      ...section,
      label: t(`shell.sections.${section.key}`),
      entries: section.entries.map(entry => ({ ...entry, label: t(`shell.pages.${entry.key}`) })),
    })),
  })))
}

export function useActions() {
  const { t } = useI18n()
  return computed(() => actions.map(action => ({ ...action, label: t(`shell.actions.${action.key}`) })))
}

export function useArea() {
  const matches = useMatches()
  const all = useAreas()
  return computed(() => {
    const key = matches.value.map(match => match.staticData.area).filter(Boolean).at(-1)
    return all.value.find(area => area.key === key) ?? all.value[0]!
  })
}

export function usePage() {
  const matches = useMatches()
  return computed(() => matches.value.map(match => match.staticData.page).filter(Boolean).at(-1))
}
