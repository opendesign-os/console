<script setup lang="ts">
import { CircleCheck, DollarSign, Pencil, Play, Repeat, Timer } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Switch } from '@console/shadcn/components/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Metric, Page, Panel, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import Graph from '../../../components/Graph.vue'
import { history, payload } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const upcoming = ['12-02 09:00', '12-03 09:00', '12-04 09:00', '12-07 09:00', '12-08 09:00']
</script>

<template>
  <Page :title="t('automation.title')">
    <template #actions>
      <label class="flex items-center gap-2 rounded-md border px-2.5 py-1">
        <Switch :default-value="true" />
        {{ t('ui.enabled') }}
      </label>
      <Button variant="outline" size="sm">
        <Pencil />
        {{ t('automation.edit') }}
      </Button>
      <Button size="sm">
        <Play />
        {{ t('ui.runNow') }}
      </Button>
    </template>

    <div class="-mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
      <Link to="/agents/$agent" :params="{ agent: 'sales-assistant' }" class="text-primary hover:underline">
        {{ t('automation.salesAssistant') }}
      </Link>
      <span>{{ t('automation.weekdaysAt0900') }}</span>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric :label="t('automation.totalRuns')" :icon="Repeat" value="1,284" />
      <Metric :label="t('ui.successRate')" :icon="CircleCheck" value="98.1%" :change="{ text: '0.6%', up: true, good: true }" />
      <Metric :label="t('ui.avgDuration')" :icon="Timer" value="13.4s" />
      <Metric :label="t('automation.costPerRun')" :icon="DollarSign" value="$0.031" />
    </div>

    <div class="grid gap-6 lg:grid-cols-3">
      <section class="space-y-3 rounded-xl border bg-card p-4">
        <h2 class="text-[15px] font-semibold tracking-tight">
          {{ t('ui.schedule') }}
        </h2>
        <dl class="grid grid-cols-[6rem_1fr] gap-y-2">
          <dt class="text-muted-foreground">
            {{ t('ui.cron') }}
          </dt>
          <dd class="font-mono text-xs">
            0 9 * * 1-5
          </dd>
          <dt class="text-muted-foreground">
            {{ t('ui.timeZone') }}
          </dt>
          <dd>{{ t('ui.americaNewYork') }}</dd>
          <dt class="text-muted-foreground">
            {{ t('automation.overlap') }}
          </dt>
          <dd>{{ t('automation.queueTheNextRun') }}</dd>
          <dt class="text-muted-foreground">
            {{ t('automation.ends') }}
          </dt>
          <dd>{{ t('ui.never') }}</dd>
        </dl>
        <div class="space-y-1.5 border-t pt-3">
          <p class="text-xs text-muted-foreground">
            {{ t('automation.nextFiveRuns') }}
          </p>
          <ul class="space-y-1 tabular-nums">
            <li v-for="time in upcoming" :key="time">
              {{ time }}
            </li>
          </ul>
        </div>
      </section>
      <section class="space-y-3 rounded-xl border bg-card p-4">
        <h2 class="text-[15px] font-semibold tracking-tight">
          {{ t('ui.input') }}
        </h2>
        <pre class="overflow-x-auto rounded-md border bg-muted/40 p-3 font-mono text-xs leading-5">{{ payload }}</pre>
      </section>
      <section class="space-y-3 rounded-xl border bg-card p-4">
        <h2 class="flex items-center justify-between text-[15px] font-semibold tracking-tight">
          {{ t('ui.graph') }}
          <span class="font-mono text-xs font-normal text-muted-foreground">support_hitl</span>
        </h2>
        <div class="mx-auto h-64 max-w-56">
          <Graph />
        </div>
      </section>
    </div>

    <Panel :title="t('automation.runHistory')" flush>
      <Table>
        <TableHeader>
          <TableRow class="bg-muted/60 hover:bg-muted/60">
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.run') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.started') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.duration') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.tokens') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.thread') }}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="run in history" :key="run.id">
            <TableCell class="h-10 first:pl-5 last:pr-5 font-mono text-xs">
              {{ run.id }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
              {{ run.started }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="run.tone">
                {{ t(`status.${run.status}`) }}
              </Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ run.duration }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ run.tokens }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Link to="/conversations/$thread" :params="{ thread: run.thread }" class="font-mono text-xs text-primary hover:underline">
                {{ run.thread }}
              </Link>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Panel>
  </Page>
</template>
