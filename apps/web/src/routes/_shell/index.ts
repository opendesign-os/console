import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/')({
  staticData: { area: 'runtime', page: 'overview' },
})
