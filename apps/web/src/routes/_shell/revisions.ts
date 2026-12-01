import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/revisions')({
  staticData: { area: 'deployment', page: 'revisions' },
})
