<script setup lang="ts">
import { Columns3, ListFilter, Search, Timer } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@console/shadcn/components/input-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Tabs, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { ToggleGroup, ToggleGroupItem } from '@console/shadcn/components/toggle-group'
import { Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import { traces } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <Page :title="t('traces.title')" :description="t('traces.description')">
    <template #actions>
      <ToggleGroup type="single" default-value="runs" variant="outline" size="sm">
        <ToggleGroupItem value="runs" class="px-3">
          {{ t('ui.runs') }}
        </ToggleGroupItem>
        <ToggleGroupItem value="threads" class="px-3">
          {{ t('traces.byThread') }}
        </ToggleGroupItem>
      </ToggleGroup>
    </template>

    <InputGroup class="h-9">
      <InputGroupAddon>
        <ListFilter />
      </InputGroupAddon>
      <InputGroupInput default-value="status = 'error' AND agent = 'billing-helper' AND duration_ms &gt; 20000" class="font-mono text-xs" />
    </InputGroup>

    <div class="flex flex-wrap items-center justify-between gap-3">
      <Tabs default-value="all">
        <TabsList>
          <TabsTrigger value="all" class="gap-1.5 px-2.5">
            {{ t('ui.all') }} <span class="text-xs text-muted-foreground">46.1K</span>
          </TabsTrigger>
          <TabsTrigger value="errors" class="gap-1.5 px-2.5">
            {{ t('traces.errors') }} <span class="text-xs text-muted-foreground">817</span>
          </TabsTrigger>
          <TabsTrigger value="interrupted" class="gap-1.5 px-2.5">
            {{ t('ui.interrupted') }} <span class="text-xs text-muted-foreground">3</span>
          </TabsTrigger>
          <TabsTrigger value="slow" class="gap-1.5 px-2.5">
            {{ t('traces.slowerThan20s') }}
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div class="flex w-full flex-wrap items-center gap-2 sm:w-auto">
        <Select default-value="1h">
          <SelectTrigger size="sm" class="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1h">
              {{ t('ui.lastHour') }}
            </SelectItem>
            <SelectItem value="24h">
              {{ t('ui.last24Hours') }}
            </SelectItem>
            <SelectItem value="7d">
              {{ t('ui.last7Days') }}
            </SelectItem>
          </SelectContent>
        </Select>
        <InputGroup class="h-8 w-full sm:w-56">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput :placeholder="t('traces.traceThreadOrText')" />
        </InputGroup>
        <Button variant="outline" size="sm">
          <ListFilter />
          {{ t('ui.filter') }}
        </Button>
        <Button variant="outline" size="sm">
          <Columns3 />
          {{ t('ui.columns') }}
        </Button>
      </div>
    </div>

    <div class="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow class="bg-muted/60 hover:bg-muted/60">
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('traces.trace') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.agent') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.thread') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.latency') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.tokens') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.cost') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('traces.spans') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.started') }}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="trace in traces" :key="trace.id">
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Link to="/traces/$trace" :params="{ trace: trace.id }" class="hover:underline">
                <span class="block font-mono text-xs font-medium">{{ trace.name }}</span>
                <span class="block font-mono text-xs text-muted-foreground">{{ trace.id }}</span>
              </Link>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">{{ trace.agent }}</TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Link to="/conversations/$thread" :params="{ thread: trace.thread }" class="font-mono text-xs text-primary hover:underline">
                {{ trace.thread }}
              </Link>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="trace.tone">
                {{ t(`status.${trace.status}`) }}
              </Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="trace.latencyTone">
                <Timer />
                {{ trace.latency }}
              </Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ trace.tokens }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ trace.cost }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ trace.spans }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground tabular-nums">
              {{ trace.start }}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </Page>
</template>
