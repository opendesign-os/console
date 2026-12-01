<script setup lang="ts">
import { ArrowRight, Database, Play, Plus } from '@lucide/vue'
import { Badge } from '@console/shadcn/components/badge'
import { Button } from '@console/shadcn/components/button'
import { Checkbox } from '@console/shadcn/components/checkbox'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@console/shadcn/components/sheet'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Chart, Page, Tag } from '@console/components'
import { agents, evaluations } from '../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const online = [
  {
    name: 'Answer is grounded',
    entries: '8.4K',
    data: [
      { label: '11-25', score: 0.86 },
      { label: '11-26', score: 0.88 },
      { label: '11-27', score: 0.87 },
      { label: '11-28', score: 0.82 },
      { label: '11-29', score: 0.89 },
      { label: '11-30', score: 0.9 },
      { label: '12-01', score: 0.91 },
    ],
  },
  {
    name: 'Escalates when asked',
    entries: '1.2K',
    data: [
      { label: '11-25', score: 0.95 },
      { label: '11-26', score: 0.97 },
      { label: '11-27', score: 0.96 },
      { label: '11-28', score: 0.93 },
      { label: '11-29', score: 0.98 },
      { label: '11-30', score: 0.97 },
      { label: '12-01', score: 0.98 },
    ],
  },
  {
    name: 'Leaks personal data',
    entries: '8.4K',
    data: [
      { label: '11-25', score: 0.012 },
      { label: '11-26', score: 0.009 },
      { label: '11-27', score: 0.011 },
      { label: '11-28', score: 0.02 },
      { label: '11-29', score: 0.008 },
      { label: '11-30', score: 0.006 },
      { label: '12-01', score: 0.005 },
    ],
  },
]

const datasets = [
  { name: 'refund-golden', examples: 48, updated: '11-30' },
  { name: 'billing-tools', examples: 30, updated: '11-28' },
  { name: 'sales-prompts', examples: 120, updated: '11-21' },
  { name: 'escalations', examples: 25, updated: '11-18' },
  { name: 'metrics-qa', examples: 60, updated: '11-12' },
]

const checks = [
  { key: 'reference', on: true },
  { key: 'tools', on: true },
  { key: 'latency', on: false },
  { key: 'privacy', on: true },
]
</script>

<template>
  <Page :title="t('evaluations.title')" :description="t('evaluations.description')">
    <template #actions>
      <Sheet>
        <SheetTrigger as-child>
          <Button size="sm">
            <Plus />
            {{ t('evaluations.newEvaluation') }}
          </Button>
        </SheetTrigger>
        <SheetContent class="w-full gap-0 sm:max-w-lg">
          <SheetHeader class="border-b">
            <SheetTitle>{{ t('evaluations.newEvaluation') }}</SheetTitle>
            <SheetDescription>{{ t('evaluations.runAnAgentVersion') }}</SheetDescription>
          </SheetHeader>
          <div class="flex-1 space-y-5 overflow-y-auto p-4">
            <div class="space-y-2">
              <Label for="eval-name">{{ t('ui.name') }}</Label>
              <Input id="eval-name" :placeholder="t('evaluations.refundAnswersAfterV7')" />
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="space-y-2">
                <Label>{{ t('ui.agent') }}</Label>
                <Select default-value="support-assistant">
                  <SelectTrigger class="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem v-for="agent in agents" :key="agent.id" :value="agent.id">
                      {{ agent.name }}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div class="space-y-2">
                <Label>{{ t('ui.version') }}</Label>
                <Select default-value="v7">
                  <SelectTrigger class="w-full font-mono">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="v7" class="font-mono">
                      v7 · current
                    </SelectItem>
                    <SelectItem value="v6" class="font-mono">
                      v6
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div class="space-y-2">
              <Label>{{ t('evaluations.dataset') }}</Label>
              <Select default-value="refund-golden">
                <SelectTrigger class="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem v-for="set in datasets" :key="set.name" :value="set.name">
                    {{ t('evaluations.examples', { name: set.name, examples: set.examples }) }}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <fieldset class="space-y-2">
              <legend class="mb-2 font-medium">
                {{ t('evaluations.scoring') }}
              </legend>
              <label v-for="check in checks" :key="check.key" class="flex items-center gap-3 rounded-lg border p-3">
                <Checkbox :default-value="check.on" />
                <span class="flex-1">{{ t(`evaluations.checks.${check.key}.name`) }}</span>
                <span class="text-xs text-muted-foreground">{{ t(`evaluations.checks.${check.key}.note`) }}</span>
              </label>
            </fieldset>
          </div>
          <SheetFooter class="flex-row justify-end border-t">
            <SheetClose as-child>
              <Button variant="ghost">
                {{ t('ui.cancel') }}
              </Button>
            </SheetClose>
            <Button>
              <Play />
              {{ t('evaluations.startRun') }}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </template>

    <section class="space-y-3">
      <h2 class="flex items-baseline gap-2 text-[15px] font-semibold tracking-tight">
        {{ t('evaluations.onlineEvaluators') }} <span class="text-xs font-normal text-muted-foreground">{{ t('evaluations.supportAssistant7Days') }}</span>
      </h2>
      <div class="grid overflow-hidden rounded-xl border bg-card md:grid-cols-3 md:divide-x">
        <div v-for="item in online" :key="item.name" class="space-y-3 border-b p-4 last:border-b-0 md:border-b-0">
          <div class="flex items-baseline justify-between gap-2">
            <span class="inline-flex items-center gap-1 font-medium">
              {{ item.name }}
              <ArrowRight class="size-3.5 text-muted-foreground" />
            </span>
            <span class="text-xs text-muted-foreground">{{ t('evaluations.scores', { count: item.entries }) }}</span>
          </div>
          <Chart :data="item.data" x="label" :series="[{ key: 'score', label: t('chart.score'), color: 'var(--chart-1)' }]" :height="144" />
        </div>
      </div>
    </section>

    <div class="grid gap-6 xl:grid-cols-[minmax(0,1fr)_18rem]">
      <section class="min-w-0 space-y-3">
        <h2 class="text-[15px] font-semibold tracking-tight">
          {{ t('ui.runs') }}
        </h2>
        <div class="overflow-hidden rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow class="bg-muted/60 hover:bg-muted/60">
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('evaluations.evaluation') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.type') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.agent') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('evaluations.dataset') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('evaluations.score') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('evaluations.ran') }}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="run in evaluations" :key="run.id">
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <span class="block font-medium">{{ run.name }}</span>
                  <span class="block font-mono text-xs text-muted-foreground">{{ run.id }}</span>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <Badge variant="outline" class="font-normal">
                    {{ t(`kind.${run.kind}`) }}
                  </Badge>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  {{ run.agent }} <span class="font-mono text-xs text-muted-foreground">{{ run.version }}</span>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 font-mono text-xs text-muted-foreground">
                  {{ run.dataset }}
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <span class="flex items-center gap-2">
                    <span class="font-medium tabular-nums">{{ run.score }}</span>
                    <Tag v-if="run.delta" :tone="run.deltaTone">{{ run.delta }}</Tag>
                  </span>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <Tag :tone="run.tone" dot>{{ t(`status.${run.status}`) }}</Tag>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
                  {{ run.ran }}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>
      <aside class="space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-[15px] font-semibold tracking-tight">
            {{ t('evaluations.datasets') }}
          </h2>
          <Button variant="ghost" size="xs">
            <Plus />
            {{ t('evaluations.new') }}
          </Button>
        </div>
        <ul class="divide-y rounded-xl border bg-card">
          <li v-for="set in datasets" :key="set.name" class="flex items-center gap-3 px-3 py-2.5">
            <Database class="size-4 text-muted-foreground" />
            <span class="min-w-0 flex-1 truncate font-mono text-xs">{{ set.name }}</span>
            <span class="text-xs text-muted-foreground tabular-nums">{{ set.examples }}</span>
          </li>
        </ul>
        <p class="text-xs text-muted-foreground">
          {{ t('evaluations.addExamplesToA') }}
        </p>
      </aside>
    </div>
  </Page>
</template>
