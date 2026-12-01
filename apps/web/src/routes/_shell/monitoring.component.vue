<script setup lang="ts">
import { Activity, BellPlus, Coins, DollarSign, Timer, TriangleAlert } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Switch } from '@console/shadcn/components/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { ToggleGroup, ToggleGroupItem } from '@console/shadcn/components/toggle-group'
import { Chart, Metric, Page, Panel, Tag } from '@console/components'
import { agents, daily, hourly } from '../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()







const breakdown = [
  { name: 'Support Assistant', runs: '24,880', error: '2.8%', errorTone: 'orange' as const, p50: '2.4s', p95: '6.9s', p95Tone: 'green' as const, tokens: '31.2M', cost: '$298.10' },
  { name: 'Sales Assistant', runs: '9,612', error: '1.4%', errorTone: 'green' as const, p50: '2.1s', p95: '5.8s', p95Tone: 'green' as const, tokens: '12.0M', cost: '$141.30' },
  { name: 'Billing Helper', runs: '6,301', error: '8.6%', errorTone: 'red' as const, p50: '1.8s', p95: '30.0s', p95Tone: 'red' as const, tokens: '4.4M', cost: '$9.20' },
  { name: 'Data Analyst', runs: '2,940', error: '3.7%', errorTone: 'green' as const, p50: '6.2s', p95: '14.1s', p95Tone: 'orange' as const, tokens: '8.1M', cost: '$62.40' },
  { name: 'QA Reviewer', runs: '1,102', error: '0.9%', errorTone: 'green' as const, p50: '3.9s', p95: '48.0s', p95Tone: 'red' as const, tokens: '6.6M', cost: '$27.10' },
]

const alerts = [
  { key: 'errors', params: { rate: '5%', minutes: 15 }, channel: 'slack', target: '#support-oncall', on: true },
  { key: 'latency', params: { seconds: 20, minutes: 10 }, channel: 'email', target: 'leo@northwind.dev', on: true },
  { key: 'queue', params: { count: 50 }, channel: 'pagerduty', target: 'agents', on: false },
]
</script>

<template>
  <Page :title="t('monitoring.title')" :description="t('monitoring.description')">
    <template #actions>
      <Select default-value="all">
        <SelectTrigger size="sm" class="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">
            {{ t('ui.allAgents') }}
          </SelectItem>
          <SelectItem v-for="agent in agents" :key="agent.id" :value="agent.id">
            {{ agent.name }}
          </SelectItem>
        </SelectContent>
      </Select>
      <ToggleGroup type="single" default-value="14d" variant="outline" size="sm">
        <ToggleGroupItem value="24h" class="px-3">
          24h
        </ToggleGroupItem>
        <ToggleGroupItem value="7d" class="px-3">
          7d
        </ToggleGroupItem>
        <ToggleGroupItem value="14d" class="px-3">
          14d
        </ToggleGroupItem>
        <ToggleGroupItem value="30d" class="px-3">
          30d
        </ToggleGroupItem>
      </ToggleGroup>
    </template>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
      <Metric :label="t('ui.runs')" :icon="Activity" value="46.1K" :change="{ text: '8.3%', up: true, good: true }" />
      <Metric :label="t('ui.errorRate')" :icon="TriangleAlert" value="1.8%" :change="{ text: '0.4%', up: true, good: false }" />
      <Metric :label="t('ui.p50Latency')" :icon="Timer" value="2.3s" :change="{ text: '0.1s', up: false, good: true }" />
      <Metric :label="t('ui.p95Latency')" :icon="Timer" value="7.6s" :change="{ text: '0.9s', up: true, good: false }" />
      <Metric :label="t('ui.tokens')" :icon="Coins" value="60.1M" :change="{ text: '6.0%', up: true, good: true }" />
      <Metric :label="t('ui.cost')" :icon="DollarSign" value="$559.90" :change="{ text: '5.2%', up: true, good: false }" />
    </div>

    <div class="grid gap-4 lg:grid-cols-2">
      <section class="space-y-3 rounded-xl border bg-card p-4">
        <div class="flex items-baseline justify-between">
          <span class="font-medium">{{ t('ui.runs') }}</span>
          <span class="text-xs text-muted-foreground">{{ t('monitoring.succeededAndFailedPer') }}</span>
        </div>
        <Chart :data="daily" x="label" :series="[{ key: 'runs', label: t('chart.succeeded'), color: 'var(--good)' }, { key: 'errors', label: t('chart.failed'), color: 'var(--bad)' }]" :height="224" />
      </section>
      <section class="space-y-3 rounded-xl border bg-card p-4">
        <div class="flex items-baseline justify-between">
          <span class="font-medium">{{ t('monitoring.runLatency') }}</span>
          <span class="text-xs text-muted-foreground">{{ t('monitoring.seconds') }}</span>
        </div>
        <Chart :data="daily" x="label" :series="[{ key: 'p50', label: 'p50', color: 'var(--chart-1)' }, { key: 'p95', label: 'p95', color: 'var(--chart-2)' }]" :height="224" />
      </section>
      <section class="space-y-3 rounded-xl border bg-card p-4">
        <div class="flex items-baseline justify-between">
          <span class="font-medium">{{ t('ui.tokens') }}</span>
          <span class="text-xs text-muted-foreground">{{ t('monitoring.millionsPerDay') }}</span>
        </div>
        <Chart :data="daily" x="label" :series="[{ key: 'tokens', label: t('chart.tokens'), color: 'var(--chart-4)' }]" :height="224" />
      </section>
      <section class="space-y-3 rounded-xl border bg-card p-4">
        <div class="flex items-baseline justify-between">
          <span class="font-medium">{{ t('ui.cost') }}</span>
          <span class="text-xs text-muted-foreground">{{ t('monitoring.usdPerDay') }}</span>
        </div>
        <Chart :data="daily" x="label" :series="[{ key: 'cost', label: t('chart.cost'), color: 'var(--chart-3)' }]" :height="224" />
      </section>
      <section class="space-y-3 rounded-xl border bg-card p-4">
        <div class="flex items-baseline justify-between">
          <span class="font-medium">{{ t('monitoring.queue') }}</span>
          <span class="text-xs text-muted-foreground">{{ t('monitoring.pendingRunsToday') }}</span>
        </div>
        <Chart :data="hourly" x="label" :series="[{ key: 'pending', label: t('chart.pending'), color: 'var(--chart-2)' }]" :height="224" />
      </section>
      <section class="space-y-3 rounded-xl border bg-card p-4">
        <div class="flex items-baseline justify-between">
          <span class="font-medium">{{ t('monitoring.workers') }}</span>
          <span class="text-xs text-muted-foreground">{{ t('monitoring.cpuAndMemoryToday') }}</span>
        </div>
        <Chart :data="hourly" x="label" :series="[{ key: 'cpu', label: t('chart.cpu'), color: 'var(--chart-1)' }, { key: 'memory', label: t('chart.memory'), color: 'var(--chart-5)' }]" :height="224" />
      </section>
    </div>

    <Panel :title="t('monitoring.byAgent')" flush>
      <Table>
        <TableHeader>
          <TableRow class="bg-muted/60 hover:bg-muted/60">
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.agent') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.runs') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.errorRate') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              p50
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">p95</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.tokens') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.cost') }}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="row in breakdown" :key="row.name">
            <TableCell class="h-10 first:pl-5 last:pr-5 font-medium">
              {{ row.name }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ row.runs }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="row.errorTone">
                {{ row.error }}
              </Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ row.p50 }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="row.p95Tone">
                <Timer />
                {{ row.p95 }}
              </Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ row.tokens }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ row.cost }}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Panel>

    <section class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="text-[15px] font-semibold tracking-tight">
          {{ t('monitoring.alerts') }}
        </h2>
        <Button variant="outline" size="sm">
          <BellPlus />
          {{ t('monitoring.newAlert') }}
        </Button>
      </div>
      <ul class="divide-y rounded-xl border bg-card">
        <li v-for="alert in alerts" :key="alert.key" class="flex items-center gap-4 px-4 py-3">
          <div class="min-w-0 flex-1">
            <p>
              {{ t(`monitoring.rules.${alert.key}`, alert.params) }}
            </p>
            <p class="text-xs text-muted-foreground">
              {{ t(`monitoring.channels.${alert.channel}`) }} · {{ alert.target }}
            </p>
          </div>
          <Switch :default-value="alert.on" :aria-label="t('monitoring.toggle', { name: t(`monitoring.rules.${alert.key}`, alert.params) })" />
        </li>
      </ul>
    </section>
  </Page>
</template>
