import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/agents/$agent')({
  staticData: { area: 'runtime', page: 'agent' },
})
