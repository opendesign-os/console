import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/automations/$automation')({
  staticData: { area: 'runtime', page: 'automation' },
})
