<script setup lang="ts">
import { Columns3, Download, EllipsisVertical, Info, ListFilter, Plus, Search, SquareTerminal, Timer } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@console/shadcn/components/input-group'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Tabs, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import { agents, graphs } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const tabs = [
  { value: 'all', count: 8 },
  { value: 'active', count: 4 },
  { value: 'draft', count: 2 },
  { value: 'paused', count: 1 },
  { value: 'error', count: 1 },
]
</script>

<template>
  <Page :title="t('agents.title')" :description="t('agents.description')">
    <template #actions>
      <Button variant="outline" size="sm">
        <Download />
        {{ t('ui.export') }}
      </Button>
      <Button size="sm" as-child>
        <Link to="/agents/new">
          <Plus />
          {{ t('ui.newAgent') }}
        </Link>
      </Button>
    </template>

    <div class="flex flex-wrap items-center justify-between gap-3">
      <Tabs default-value="all">
        <TabsList>
          <TabsTrigger v-for="tab in tabs" :key="tab.value" :value="tab.value" class="gap-1.5 px-2.5">
            {{ t(`status.${tab.value}`) }}
            <span class="text-xs text-muted-foreground tabular-nums">{{ tab.count }}</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div class="flex w-full flex-wrap items-center gap-2 sm:w-auto">
        <InputGroup class="h-8 w-full sm:w-64">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput :placeholder="t('agents.searchByNameGraph')" />
        </InputGroup>
        <Button variant="outline" size="sm">
          <Columns3 />
          {{ t('ui.columns') }}
        </Button>
        <Button variant="outline" size="sm">
          <ListFilter />
          {{ t('ui.filter') }}
        </Button>
        <span class="hidden items-center gap-1 text-xs text-muted-foreground lg:inline-flex">
          <Info class="size-3.5" />
          {{ t('ui.metricsCoverTheLast') }}
        </span>
      </div>
    </div>

    <div class="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow class="bg-muted/60 hover:bg-muted/60">
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-[28%]">
              {{ t('ui.agent') }} <span class="ml-1 rounded bg-muted px-1.5 py-0.5 text-foreground tabular-nums">8</span>
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.model') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.conversations') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.errorRate') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.p50Latency') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.cost') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.updated') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-20">
              <span class="sr-only">{{ t('agents.actions') }}</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="agent in agents" :key="agent.id">
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Link to="/agents/$agent" :params="{ agent: agent.id }" class="flex items-center gap-3">
                <span class="flex size-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold" :class="agent.color">{{ agent.initials }}</span>
                <span class="min-w-0">
                  <span class="block truncate font-medium hover:underline">{{ agent.name }}</span>
                  <span class="block truncate font-mono text-xs text-muted-foreground">{{ agent.graph }} · {{ agent.version }}</span>
                </span>
              </Link>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="agent.tone" dot>{{ t(`status.${agent.status}`) }}</Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 font-mono text-xs">
              {{ agent.model }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right">
              <Tag>{{ agent.conversations }}</Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="agent.errorTone">
                {{ agent.errorRate }}
              </Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="agent.latencyTone">
                <Timer />
                {{ agent.latency }}
              </Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ agent.cost }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
              {{ agent.updated }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right whitespace-nowrap">
              <Button variant="ghost" size="icon-xs" as-child>
                <Link to="/playground" :aria-label="t('agents.openInThePlayground', { name: agent.name })">
                  <SquareTerminal />
                </Link>
              </Button>
              <Button variant="ghost" size="icon-xs" :aria-label="t('ui.actionsFor', { name: agent.name })">
                <EllipsisVertical />
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <section class="space-y-3">
      <h2 class="flex items-baseline gap-2 text-[15px] font-semibold tracking-tight">
        {{ t('agents.registeredGraphs') }} <span class="text-xs font-normal text-muted-foreground">{{ t('agents.fromZorvexJsonRead') }}</span>
      </h2>
      <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div v-for="graph in graphs" :key="graph.id" class="space-y-2 rounded-xl border bg-card p-3">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono font-medium">{{ graph.id }}</span>
            <span class="text-xs text-muted-foreground">{{ t('agents.nodes', graph.nodes) }}</span>
          </div>
          <p class="text-xs text-muted-foreground">
            {{ graph.description }}
          </p>
          <div class="flex items-center justify-between gap-2 pt-1 text-xs">
            <span class="truncate font-mono text-muted-foreground">{{ graph.file }}</span>
            <span class="shrink-0">{{ t('agents.agentCount', graph.agents) }}</span>
          </div>
        </div>
      </div>
    </section>
  </Page>
</template>
