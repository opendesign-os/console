import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/settings/integrations')({
  staticData: { area: 'workspace', page: 'integrations' },
})
