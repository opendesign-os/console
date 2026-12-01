import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/settings/members')({
  staticData: { area: 'workspace', page: 'members' },
})
