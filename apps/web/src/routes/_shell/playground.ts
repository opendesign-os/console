import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/playground')({
  staticData: { area: 'runtime', page: 'playground' },
})
