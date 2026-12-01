import { createFileRoute } from '@tanstack/vue-router'

export const Route = createFileRoute('/_shell/approvals')({
  staticData: { area: 'runtime', page: 'approvals' },
})
