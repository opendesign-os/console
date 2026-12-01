<script setup lang="ts">
import { ArrowRight, ChevronDown, Copy, EllipsisVertical, GitCommitVertical, MessageSquare, ScrollText, Settings2, SquareTerminal, Waypoints } from '@lucide/vue'
import { Badge } from '@console/shadcn/components/badge'
import { Button } from '@console/shadcn/components/button'
import { Popover, PopoverContent, PopoverTrigger } from '@console/shadcn/components/popover'
import { Chart, Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import Copyable from '../../components/Copyable.vue'
import Dot from '../../components/Dot.vue'
import { agents, automations, byModel, daily, deployment } from '../../samples'
import { I18nT, useI18n } from 'vue-i18n'

const { t } = useI18n()




const tools = [
  { name: 'search_help_center', calls: '21,408', share: 41 },
  { name: 'lookup_account', calls: '12,960', share: 25 },
  { name: 'create_ticket', calls: '7,215', share: 14 },
  { name: 'sql_query', calls: '5,630', share: 11 },
  { name: 'issue_refund', calls: '2,604', share: 5 },
  { name: '+4', calls: '2,090', share: 4 },
]

const issues = [
  { key: 'timeouts', tone: 'red' as const, count: 120, to: '/traces' as const },
  { key: 'waiting', tone: 'orange' as const, count: 3, to: '/approvals' as const },
  { key: 'regression', tone: 'orange' as const, count: 30, to: '/evaluations' as const },
  { key: 'build', tone: 'red' as const, count: 1, to: '/revisions' as const },
  { key: 'parse', tone: 'gray' as const, count: 1, to: '/knowledge' as const },
]
</script>

<template>
  <Page :title="deployment.name" :description="t('overview.description', { env: t(`env.${deployment.env}`), region: deployment.region })">
    <template #actions>
      <Badge variant="outline" class="gap-1 font-mono font-normal">
        ID
        <Copy class="size-3" />
      </Badge>
      <Popover>
        <PopoverTrigger as-child>
          <Button variant="outline" size="xs" class="font-normal">
            {{ t('overview.endpoints') }}
            <ChevronDown />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" class="w-96 gap-3">
          <div class="space-y-1.5">
            <p class="text-xs font-medium">
              API
            </p>
            <Copyable :value="deployment.url" :label="t('ui.apiUrl')" class="w-full justify-between" />
          </div>
          <div class="space-y-1.5">
            <p class="text-xs font-medium">
              MCP
            </p>
            <Copyable :value="`${deployment.url}/mcp`" :label="t('ui.mcpUrl')" class="w-full justify-between" />
          </div>
          <div class="space-y-1.5">
            <p class="text-xs font-medium">
              {{ t('overview.deploymentId') }}
            </p>
            <Copyable :value="deployment.id" :label="t('overview.deploymentId2')" class="w-full justify-between" />
          </div>
        </PopoverContent>
      </Popover>
      <Badge variant="secondary" class="font-normal">
        {{ deployment.version }}
      </Badge>
      <Tag tone="green" dot>{{ t('overview.healthy') }}</Tag>
      <Button variant="outline" size="sm" as-child>
        <Link to="/configuration">
          <Settings2 />
          {{ t('ui.configure') }}
        </Link>
      </Button>
      <Button size="sm" as-child>
        <Link to="/playground">
          <SquareTerminal />
          {{ t('overview.openPlayground') }}
        </Link>
      </Button>
    </template>

    <div class="-mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
      <Link to="/revisions" class="inline-flex items-center gap-1.5 text-primary hover:underline">
        <GitCommitVertical class="size-3.5" />
        {{ deployment.revision }}
      </Link>
      <span>{{ t('overview.liveDeployed', { deployed: deployment.deployed }) }}</span>
      <span class="text-border">|</span>
      <Link to="/traces" class="inline-flex items-center gap-1.5 text-primary hover:underline">
        <Waypoints class="size-3.5" />
        {{ t('ui.traces') }}
      </Link>
      <span>{{ t('overview.lastRun2Min') }}</span>
      <span class="text-border">|</span>
      <Link to="/logs" class="inline-flex items-center gap-1.5 text-primary hover:underline">
        <ScrollText class="size-3.5" />
        {{ t('ui.logs') }}
      </Link>
      <span class="text-border">|</span>
      <span class="font-mono text-xs">{{ deployment.repo }}@{{ deployment.branch }}</span>
    </div>

    <div class="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <div class="min-w-0 space-y-6">
        <section class="space-y-3">
          <h2 class="flex items-baseline gap-2 text-[15px] font-semibold tracking-tight">
            {{ t('overview.activity') }} <span class="text-xs font-normal text-muted-foreground">{{ t('overview.last14Days') }}</span>
          </h2>
          <div class="grid overflow-hidden rounded-xl border bg-card md:grid-cols-3 md:divide-x">
            <div class="space-y-3 p-4">
              <div class="flex items-baseline justify-between gap-2">
                <span class="font-medium">{{ t('ui.runs') }}</span>
                <I18nT keypath="overview.outcome" tag="span" scope="global" class="text-xs text-muted-foreground">
                  <template #ok>
                    <b class="font-semibold text-foreground tabular-nums">45.2K</b>
                  </template>
                  <template #failed>
                    <b class="font-semibold text-foreground tabular-nums">817</b>
                  </template>
                </I18nT>
              </div>
              <Chart :data="daily" x="label" :series="[{ key: 'runs', label: t('chart.succeeded'), color: 'var(--good)' }, { key: 'errors', label: t('chart.failed'), color: 'var(--bad)' }]" :height="160" />
            </div>
            <div class="space-y-3 border-t p-4 md:border-t-0">
              <div class="flex items-baseline justify-between gap-2">
                <span class="font-medium">{{ t('ui.latency') }}</span>
                <span class="text-xs text-muted-foreground"><b class="font-semibold text-foreground tabular-nums">2.3s</b> p50 · <b class="font-semibold text-foreground tabular-nums">7.6s</b> p95</span>
              </div>
              <Chart :data="daily" x="label" :series="[{ key: 'p50', label: 'p50', color: 'var(--chart-1)' }, { key: 'p95', label: 'p95', color: 'var(--chart-2)' }]" :height="160" />
            </div>
            <div class="space-y-3 border-t p-4 md:border-t-0">
              <div class="flex items-baseline justify-between gap-2">
                <span class="font-medium">{{ t('ui.cost') }}</span>
                <I18nT keypath="overview.total" tag="span" scope="global" class="text-xs text-muted-foreground">
                  <template #amount>
                    <b class="font-semibold text-foreground tabular-nums">$559.90</b>
                  </template>
                </I18nT>
              </div>
              <Chart :data="daily" x="label" :series="[{ key: 'cost', label: t('chart.cost'), color: 'var(--chart-3)' }]" :height="160" />
            </div>
          </div>
        </section>

        <section class="space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="flex items-baseline gap-2 text-[15px] font-semibold tracking-tight">
              {{ t('ui.agents') }} <span class="text-xs font-normal text-muted-foreground">{{ t('overview.onThisDeployment', { count: agents.length }) }}</span>
            </h2>
            <Link to="/agents" class="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
              {{ t('overview.viewAll') }}
              <ArrowRight class="size-3.5" />
            </Link>
          </div>
          <div class="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
            <div v-for="agent in agents" :key="agent.id" class="flex items-center gap-3 rounded-xl border bg-card p-3">
              <span class="flex size-9 shrink-0 items-center justify-center rounded-md text-xs font-semibold" :class="agent.color">{{ agent.initials }}</span>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2">
                  <Link to="/agents/$agent" :params="{ agent: agent.id }" class="truncate font-medium hover:underline">
                    {{ agent.name }}
                  </Link>
                  <Dot :tone="agent.tone" class="size-2" />
                </div>
                <p class="truncate font-mono text-xs text-muted-foreground">
                  {{ agent.graph }} · {{ agent.model }}
                </p>
              </div>
              <Button variant="outline" size="xs" as-child>
                <Link to="/playground">
                  <MessageSquare />
                  {{ t('ui.chat') }}
                </Link>
              </Button>
              <Button variant="ghost" size="icon-xs" as-child>
                <Link to="/agents/$agent" :params="{ agent: agent.id }" :aria-label="t('overview.configure', { name: agent.name })">
                  <EllipsisVertical />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <div class="grid gap-6 lg:grid-cols-2">
          <section class="space-y-3">
            <h2 class="flex items-baseline gap-2 text-[15px] font-semibold tracking-tight">
              {{ t('overview.models') }} <span class="text-xs font-normal text-muted-foreground">{{ t('overview.byTokens30Days') }}</span>
            </h2>
            <div class="overflow-hidden rounded-xl border bg-card">
              <div class="grid grid-cols-[1fr_5rem_7rem] border-b px-3 py-2 text-xs text-muted-foreground">
                <span>{{ t('ui.model') }}</span><span class="text-right">{{ t('ui.tokens') }}</span><span class="text-right">{{ t('overview.share') }}</span>
              </div>
              <div v-for="row in byModel" :key="row.model" class="grid grid-cols-[1fr_5rem_7rem] items-center border-b px-3 py-2 last:border-b-0">
                <span class="truncate font-mono text-xs">{{ row.model }}</span>
                <span class="text-right tabular-nums">{{ row.tokens }}</span>
                <span class="flex items-center justify-end gap-2">
                  <span class="h-1.5 w-14 overflow-hidden rounded-full bg-muted"><span class="block h-full rounded-full bg-chart-1" :style="{ width: `${row.share}%` }" /></span>
                  <span class="w-8 text-right text-xs text-muted-foreground tabular-nums">{{ row.share }}%</span>
                </span>
              </div>
            </div>
          </section>
          <section class="space-y-3">
            <h2 class="flex items-baseline gap-2 text-[15px] font-semibold tracking-tight">
              {{ t('ui.tools') }} <span class="text-xs font-normal text-muted-foreground">{{ t('overview.byCalls30Days') }}</span>
            </h2>
            <div class="overflow-hidden rounded-xl border bg-card">
              <div class="grid grid-cols-[1fr_5rem_7rem] border-b px-3 py-2 text-xs text-muted-foreground">
                <span>{{ t('ui.tool') }}</span><span class="text-right">{{ t('ui.calls') }}</span><span class="text-right">{{ t('overview.share') }}</span>
              </div>
              <div v-for="row in tools" :key="row.name" class="grid grid-cols-[1fr_5rem_7rem] items-center border-b px-3 py-2 last:border-b-0">
                <span class="truncate font-mono text-xs">{{ row.name }}</span>
                <span class="text-right tabular-nums">{{ row.calls }}</span>
                <span class="flex items-center justify-end gap-2">
                  <span class="h-1.5 w-14 overflow-hidden rounded-full bg-muted"><span class="block h-full rounded-full bg-chart-2" :style="{ width: `${row.share}%` }" /></span>
                  <span class="w-8 text-right text-xs text-muted-foreground tabular-nums">{{ row.share }}%</span>
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>

      <aside class="space-y-6">
        <section class="space-y-3">
          <h2 class="text-[15px] font-semibold tracking-tight">
            {{ t('overview.needsAttention') }}
          </h2>
          <ul class="divide-y overflow-hidden rounded-xl border bg-card">
            <li v-for="issue in issues" :key="issue.key" class="space-y-1.5 p-3">
              <Tag :tone="issue.tone">
                {{ t(`overview.issues.${issue.key}.kind`) }}
              </Tag>
              <Link :to="issue.to" class="block text-primary hover:underline">
                {{ t(`overview.issues.${issue.key}.title`) }}
              </Link>
              <p class="text-xs text-muted-foreground">
                {{ t(`overview.issues.${issue.key}.count`, issue.count) }}
              </p>
            </li>
          </ul>
        </section>
        <section class="space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-[15px] font-semibold tracking-tight">
              {{ t('overview.nextScheduledRuns') }}
            </h2>
            <Link to="/automations" class="text-xs text-muted-foreground hover:text-foreground">
              {{ t('ui.all') }}
            </Link>
          </div>
          <ul class="divide-y overflow-hidden rounded-xl border bg-card">
            <li v-for="item in automations" :key="item.id" class="flex items-center gap-3 p-3">
              <div class="min-w-0 flex-1">
                <Link to="/automations/$automation" :params="{ automation: item.id }" class="block truncate hover:underline">
                  {{ item.name }}
                </Link>
                <p class="truncate text-xs text-muted-foreground">
                  {{ item.agent }} · {{ t(`cadence.${item.human}`, { at: item.at, every: item.every }) }}
                </p>
              </div>
              <span class="text-xs whitespace-nowrap text-muted-foreground">{{ item.next }}</span>
            </li>
          </ul>
        </section>
      </aside>
    </div>
  </Page>
</template>
