import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/developer')({
  staticData: { area: 'deployment', page: 'developer' },
})
