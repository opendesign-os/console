import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/conversations/$thread')({
  staticData: { area: 'runtime', page: 'thread' },
})
