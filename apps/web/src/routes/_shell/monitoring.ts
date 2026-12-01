import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/monitoring')({
  staticData: { area: 'observability', page: 'monitoring' },
})
