import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/memory')({
  staticData: { area: 'runtime', page: 'memory' },
})
