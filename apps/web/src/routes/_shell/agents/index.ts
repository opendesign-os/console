import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/agents/')({
  staticData: { area: 'runtime', page: 'agents' },
})
