import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/deployments/')({
  staticData: { area: 'workspace', page: 'deployments' },
})
