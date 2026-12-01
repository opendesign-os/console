<script setup lang="ts">
import { ChevronLeft, ChevronRight, Download, Plus, Search, Trash2 } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Checkbox } from '@console/shadcn/components/checkbox'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@console/shadcn/components/input-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Tabs, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import { agents, conversations } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const tabs = [
  { value: 'all', count: '1,284' },
  { value: 'running', count: '2' },
  { value: 'input', count: '3' },
  { value: 'failed', count: '12' },
  { value: 'completed', count: '1,267' },
]
</script>

<template>
  <Page :title="t('conversations.title')" :description="t('conversations.description')">
    <template #actions>
      <Button variant="outline" size="sm">
        <Download />
        {{ t('ui.export') }}
      </Button>
      <Button size="sm" as-child>
        <Link to="/playground">
          <Plus />
          {{ t('ui.newThread') }}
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
        <Select default-value="24h">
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
            <SelectItem value="30d">
              {{ t('conversations.last30Days') }}
            </SelectItem>
          </SelectContent>
        </Select>
        <InputGroup class="h-8 w-full sm:w-60">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput :placeholder="t('conversations.threadIdUserOr')" />
        </InputGroup>
      </div>
    </div>

    <div class="flex items-center gap-3 rounded-lg border bg-muted/40 px-3 py-2">
      <span class="font-medium">{{ t('conversations.x2Selected') }}</span>
      <Button variant="ghost" size="xs">
        <Download />
        {{ t('ui.export') }}
      </Button>
      <Button variant="ghost" size="xs" class="text-destructive hover:text-destructive">
        <Trash2 />
        {{ t('ui.delete') }}
      </Button>
      <span class="ml-auto text-xs text-muted-foreground">{{ t('conversations.selectionBarShowsWhen') }}</span>
    </div>

    <div class="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow class="bg-muted/60 hover:bg-muted/60">
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-10">
              <Checkbox :aria-label="t('conversations.selectAll')" />
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.thread') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.agent') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-[32%]">
              {{ t('ui.firstMessage') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.messages') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.tokens') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('ui.duration') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.updated') }}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="row in conversations" :key="row.id" :data-state="row.selected ? 'selected' : undefined">
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Checkbox :default-value="row.selected" :aria-label="t('conversations.selectThread', { id: row.id })" />
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Link to="/conversations/$thread" :params="{ thread: row.id }" class="font-mono text-xs text-primary hover:underline">
                {{ row.id }}
              </Link>
              <span class="block text-xs text-muted-foreground">{{ row.user }}</span>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">{{ row.agent }}</TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 max-w-0 truncate text-muted-foreground">
              {{ row.preview }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="row.tone" dot>{{ t(`status.${row.status}`) }}</Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ row.messages }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ row.tokens }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ row.duration }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
              {{ row.updated }}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <div class="flex items-center justify-between gap-2 text-muted-foreground">
      <span class="tabular-nums">{{ t('conversations.showing110Of') }}</span>
      <div class="flex items-center gap-2">
        <Button variant="outline" size="sm" disabled>
          <ChevronLeft />
          {{ t('conversations.previous') }}
        </Button>
        <Button variant="outline" size="sm">
          {{ t('conversations.next') }}
          <ChevronRight />
        </Button>
      </div>
    </div>
  </Page>
</template>
