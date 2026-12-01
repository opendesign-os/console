import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/conversations/')({
  staticData: { area: 'runtime', page: 'conversations' },
})
