import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/automations/')({
  staticData: { area: 'runtime', page: 'automations' },
})
