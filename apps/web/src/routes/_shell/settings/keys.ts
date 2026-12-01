import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/settings/keys')({
  staticData: { area: 'workspace', page: 'keys' },
})
