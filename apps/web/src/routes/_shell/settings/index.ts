import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/settings/')({
  staticData: { area: 'workspace', page: 'settings' },
})
