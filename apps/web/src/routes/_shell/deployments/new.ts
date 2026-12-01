import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/deployments/new')({
  staticData: { area: 'workspace', page: 'launch' },
})
