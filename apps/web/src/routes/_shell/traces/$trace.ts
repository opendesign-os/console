import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/traces/$trace')({
  staticData: { area: 'observability', page: 'trace' },
})
