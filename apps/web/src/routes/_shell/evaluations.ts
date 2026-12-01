import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/evaluations')({
  staticData: { area: 'observability', page: 'evaluations' },
})
