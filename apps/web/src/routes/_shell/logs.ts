import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/logs')({
  staticData: { area: 'observability', page: 'logs' },
})
