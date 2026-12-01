import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/traces/')({
  staticData: { area: 'observability', page: 'traces' },
})
