import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/configuration')({
  staticData: { area: 'deployment', page: 'configuration' },
})
