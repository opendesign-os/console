import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/knowledge')({
  staticData: { area: 'runtime', page: 'knowledge' },
})
