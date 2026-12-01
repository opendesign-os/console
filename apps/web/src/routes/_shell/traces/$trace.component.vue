<script setup lang="ts">
import type { Tone } from '@console/components'
import type { Component } from 'vue'
import { Bot, ChevronDown, Copy, Database, Hash, MessagesSquare, PauseCircle, Wrench, Workflow } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { ToggleGroup, ToggleGroupItem } from '@console/shadcn/components/toggle-group'
import { Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import { spans } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const kinds: Record<string, { icon: Component, class: string }> = {
  graph: { icon: Workflow, class: 'bg-muted text-foreground' },
  node: { icon: Hash, class: 'bg-muted text-muted-foreground' },
  retriever: { icon: Database, class: 'bg-chart-2/15 text-chart-2' },
  llm: { icon: Bot, class: 'bg-chart-4/15 text-chart-4' },
  tool: { icon: Wrench, class: 'bg-chart-1/15 text-chart-1' },
  interrupt: { icon: PauseCircle, class: 'bg-orange-50 text-orange-700' },
}

const bars: Record<Tone, string> = {
  green: 'bg-primary/60',
  orange: 'bg-orange-400',
  red: 'bg-red-400',
  blue: 'bg-primary/60',
  gray: 'bg-muted-foreground/40',
}

const indent = ['pl-0', 'pl-5', 'pl-10']

const input = `[
  { "role": "system", "content": "You are the first-line support agent for Northwind…" },
  { "role": "user", "content": "Hi, I was charged twice for November…" },
  { "role": "assistant", "content": "Could you share the invoice number…" },
  { "role": "user", "content": "Sure, it is INV-2026-11-0832." }
]`

const output = `{
  "role": "assistant",
  "tool_calls": [
    { "name": "lookup_account", "args": { "invoice": "INV-2026-11-0832" } }
  ]
}`
</script>

<template>
  <Page :title="t('trace.title')">
    <template #actions>
      <Tag tone="orange">
        {{ t('ui.interrupted') }}
      </Tag>
      <Button variant="outline" size="sm">
        <Copy />
        {{ t('trace.copyTraceId') }}
      </Button>
      <Button variant="outline" size="sm" as-child>
        <Link to="/conversations/$thread" :params="{ thread: '8f3c2a91' }">
          <MessagesSquare />
          {{ t('trace.openThread') }}
        </Link>
      </Button>
    </template>

    <div class="-mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
      <span>{{ t('ui.supportAssistant') }}</span>
      <span>·</span>
      <Link to="/conversations/$thread" :params="{ thread: '8f3c2a91' }" class="font-mono text-xs text-primary hover:underline">
        {{ t('trace.thread', { id: '8f3c2a91' }) }}
      </Link>
      <span>{{ t('trace.started104140') }}</span>
    </div>

    <div class="grid gap-4 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <section class="min-w-0 rounded-xl border bg-card">
        <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_4.5rem] border-b px-3 py-2 text-xs text-muted-foreground">
          <span>{{ t('trace.span') }}</span>
          <span class="flex justify-between"><span>0s</span><span>4s</span><span>8s</span></span>
          <span class="text-right">{{ t('ui.duration') }}</span>
        </div>
        <ul>
          <li v-for="span in spans" :key="span.id" class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_4.5rem] items-center gap-3 border-b px-3 py-2 last:border-b-0" :class="span.selected ? 'bg-primary/8' : 'hover:bg-muted/40'">
            <span class="flex min-w-0 items-center gap-2" :class="indent[span.depth]">
              <span class="flex size-6 shrink-0 items-center justify-center rounded" :class="kinds[span.kind]?.class">
                <component :is="kinds[span.kind]?.icon ?? Hash" class="size-3.5" />
              </span>
              <span class="truncate font-mono text-xs">{{ span.name }}</span>
            </span>
            <span class="relative h-2 rounded-full bg-muted/60">
              <span class="absolute inset-y-0 rounded-full" :class="bars[span.status]" :style="{ left: `${span.offset}%`, width: `${span.width}%` }" />
            </span>
            <span class="text-right text-xs text-muted-foreground tabular-nums">{{ span.waiting ? t('status.waiting') : span.duration }}</span>
          </li>
        </ul>
      </section>

      <aside class="min-w-0 rounded-xl border bg-card">
        <div class="flex items-center gap-3 border-b p-4">
          <span class="flex size-8 items-center justify-center rounded bg-chart-4/15 text-chart-4">
            <Bot class="size-4" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="truncate font-mono font-medium">
              claude-sonnet-4-5
            </p>
            <p class="text-xs text-muted-foreground">
              {{ t('trace.modelCallInsideCall') }}
            </p>
          </div>
          <span class="text-xs text-muted-foreground tabular-nums">3.02s</span>
          <Tag tone="green">
            {{ t('status.ok') }}
          </Tag>
        </div>
        <Tabs default-value="info" class="p-4">
          <TabsList>
            <TabsTrigger value="info" class="px-3">
              {{ t('ui.info') }}
            </TabsTrigger>
            <TabsTrigger value="metadata" class="px-3">
              {{ t('ui.metadata') }}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="info" class="space-y-4 pt-2">
            <details class="group" open>
              <summary class="flex cursor-pointer list-none items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase [&::-webkit-details-marker]:hidden">
                <ChevronDown class="size-3.5 transition-transform group-open:rotate-180" />
                {{ t('ui.input') }}
              </summary>
              <ToggleGroup type="single" default-value="json" size="sm" variant="outline" class="mt-2">
                <ToggleGroupItem value="text" class="h-6 px-2 text-xs">
                  {{ t('ui.text') }}
                </ToggleGroupItem>
                <ToggleGroupItem value="json" class="h-6 px-2 text-xs">
                  {{ t('trace.json') }}
                </ToggleGroupItem>
              </ToggleGroup>
              <pre class="mt-2 overflow-x-auto rounded-md border bg-muted/40 p-3 font-mono text-xs leading-5">{{ input }}</pre>
            </details>
            <details class="group" open>
              <summary class="flex cursor-pointer list-none items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase [&::-webkit-details-marker]:hidden">
                <ChevronDown class="size-3.5 transition-transform group-open:rotate-180" />
                {{ t('ui.output') }}
              </summary>
              <pre class="mt-2 overflow-x-auto rounded-md border bg-muted/40 p-3 font-mono text-xs leading-5">{{ output }}</pre>
            </details>
            <dl class="grid grid-cols-3 gap-3 border-t pt-3">
              <div>
                <dt class="text-xs text-muted-foreground">
                  {{ t('trace.promptTokens') }}
                </dt>
                <dd class="tabular-nums">
                  1,108
                </dd>
              </div>
              <div>
                <dt class="text-xs text-muted-foreground">
                  {{ t('trace.outputTokens') }}
                </dt>
                <dd class="tabular-nums">
                  98
                </dd>
              </div>
              <div>
                <dt class="text-xs text-muted-foreground">
                  {{ t('ui.cost') }}
                </dt>
                <dd class="tabular-nums">
                  $0.0048
                </dd>
              </div>
            </dl>
          </TabsContent>
          <TabsContent value="metadata" class="pt-2">
            <dl class="grid grid-cols-[8rem_1fr] gap-y-2 font-mono text-xs">
              <dt class="text-muted-foreground">
                run_id
              </dt>
              <dd>run_5c1a</dd>
              <dt class="text-muted-foreground">
                node
              </dt>
              <dd>call_model</dd>
              <dt class="text-muted-foreground">
                temperature
              </dt>
              <dd>0.2</dd>
              <dt class="text-muted-foreground">
                revision
              </dt>
              <dd>r-0412</dd>
              <dt class="text-muted-foreground">
                worker
              </dt>
              <dd>worker-1</dd>
            </dl>
          </TabsContent>
        </Tabs>
      </aside>
    </div>
  </Page>
</template>
