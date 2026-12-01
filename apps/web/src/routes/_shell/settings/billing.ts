import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/settings/billing')({
  staticData: { area: 'workspace', page: 'billing' },
})
