import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/design')({
  staticData: { area: 'workspace', page: 'design' },
})
