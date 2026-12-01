import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/agents/new')({
  staticData: { area: 'runtime', page: 'create' },
})
