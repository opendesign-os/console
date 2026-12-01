<script setup lang="ts">
import { Bot, ChevronDown, Download, EllipsisVertical, Hash, ShieldAlert, SquareTerminal, Trash2, UserRound, Waypoints, Wrench } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@console/shadcn/components/dropdown-menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import Copyable from '../../../components/Copyable.vue'
import { runs, state, transcript } from '../../../samples'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const facts = computed(() => [
  { key: 'agent', value: 'Support Assistant' },
  { key: 'graph', value: 'support_hitl' },
  { key: 'user', value: 'cus_4821' },
  { key: 'channel', value: t('thread.widget') },
  { key: 'started', value: '12-01 10:40:51' },
  { key: 'updated', value: '12-01 10:41:48' },
  { key: 'messages', value: '6' },
  { key: 'tokens', value: '4,234' },
  { key: 'cost', value: '$0.021' },
])
</script>

<template>
  <Page :title="t('thread.title')">
    <template #actions>
      <Tag tone="orange" dot>{{ t('thread.needsInput') }}</Tag>
      <Button variant="outline" size="sm">
        <Download />
        {{ t('thread.exportJson') }}
      </Button>
      <Button size="sm" as-child>
        <Link to="/playground">
          <SquareTerminal />
          {{ t('thread.continueInPlayground') }}
        </Link>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="outline" size="icon-sm" :aria-label="t('ui.moreActions')">
            <EllipsisVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" class="w-48">
          <DropdownMenuItem>
            <Hash />
            {{ t('thread.copyThreadId') }}
          </DropdownMenuItem>
          <DropdownMenuItem as-child>
            <Link to="/traces/$trace" :params="{ trace: '4b1e07c2' }">
              <Waypoints />
              {{ t('thread.openLatestTrace') }}
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash2 />
            {{ t('thread.deleteThread') }}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </template>

    <div class="-mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
      <Link to="/agents/$agent" :params="{ agent: 'support-assistant' }" class="text-primary hover:underline">
        {{ t('ui.supportAssistant') }}
      </Link>
      <span>{{ t('thread.startedTodayAt10') }}</span>
    </div>

    <div class="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
      <section class="min-w-0 rounded-xl border bg-card">
        <div class="flex items-center justify-between border-b px-4 py-3">
          <span class="font-medium">{{ t('ui.messages') }}</span>
          <Select default-value="pretty">
            <SelectTrigger size="sm" class="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pretty">
                {{ t('thread.pretty') }}
              </SelectItem>
              <SelectItem value="raw">
                {{ t('thread.rawJson') }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <ol class="divide-y">
          <li v-for="(message, index) in transcript" :key="index" class="flex gap-3 px-4 py-4">
            <span v-if="message.role === 'user'" class="flex size-7 shrink-0 items-center justify-center rounded-md border">
              <UserRound class="size-3.5" />
            </span>
            <span v-else-if="message.role === 'assistant'" class="flex size-7 shrink-0 items-center justify-center rounded-md bg-chart-1/15 text-chart-1">
              <Bot class="size-4" />
            </span>
            <span v-else class="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <Wrench class="size-3.5" />
            </span>
            <div class="min-w-0 flex-1 space-y-1.5">
              <div class="flex items-center gap-2 text-xs text-muted-foreground">
                <span class="font-medium text-foreground capitalize">{{ t(`thread.roles.${message.role}`) }}</span>
                <span v-if="message.name" class="font-mono">{{ message.name }}</span>
                <span class="ml-auto tabular-nums">{{ message.time }}</span>
              </div>
              <p v-if="message.text">
                {{ message.text }}
              </p>
              <details v-else class="group rounded-md border bg-muted/40 font-mono text-xs" :open="message.open">
                <summary class="flex cursor-pointer list-none items-center gap-2 px-2.5 py-1.5 [&::-webkit-details-marker]:hidden">
                  <span class="text-muted-foreground">{{ t('thread.call') }}</span>
                  <span class="truncate">{{ message.args }}</span>
                  <span class="ml-auto shrink-0 text-muted-foreground">{{ message.duration }}</span>
                  <ChevronDown class="size-3.5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p class="border-t px-2.5 py-2">
                  <span class="text-muted-foreground">{{ t('thread.result') }}</span> {{ message.result }}
                </p>
              </details>
            </div>
          </li>
        </ol>
        <div class="m-4 flex items-start gap-3 rounded-lg border border-orange-200 bg-orange-50 p-3">
          <ShieldAlert class="mt-0.5 size-4 shrink-0 text-orange-700" />
          <div class="flex-1">
            <p class="font-medium">
              {{ t('thread.pausedBeforeHumanReview') }}
            </p>
            <p class="text-muted-foreground">
              {{ t('thread.issueRefundForInv') }}
            </p>
          </div>
          <Button variant="outline" size="sm" as-child>
            <Link to="/approvals">
              {{ t('thread.review') }}
            </Link>
          </Button>
        </div>
      </section>

      <aside class="min-w-0">
        <Tabs default-value="details" class="gap-3">
          <TabsList class="w-full">
            <TabsTrigger value="details">
              {{ t('ui.details') }}
            </TabsTrigger>
            <TabsTrigger value="runs">
              {{ t('ui.runs') }} <span class="text-xs text-muted-foreground">3</span>
            </TabsTrigger>
            <TabsTrigger value="state">
              {{ t('thread.state') }}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="details" class="space-y-4 rounded-xl border bg-card p-4">
            <div class="space-y-1.5">
              <p class="text-xs text-muted-foreground">
                {{ t('thread.threadId') }}
              </p>
              <Copyable value="8f3c2a91-6d0e-4b5f-9a21-c07d2e3f8b14" :label="t('thread.threadId2')" />
            </div>
            <dl class="grid grid-cols-[6rem_1fr] gap-x-3 gap-y-2.5">
              <template v-for="fact in facts" :key="fact.key">
                <dt class="text-muted-foreground">
                  {{ t(`thread.facts.${fact.key}`) }}
                </dt>
                <dd class="truncate">
                  {{ fact.value }}
                </dd>
              </template>
            </dl>
            <div class="space-y-1.5">
              <p class="text-xs text-muted-foreground">
                {{ t('ui.metadata') }}
              </p>
              <pre class="overflow-x-auto rounded-md border bg-muted/40 p-2.5 font-mono text-xs leading-5">{ "plan": "Business", "locale": "en-US", "source": "widget" }</pre>
            </div>
          </TabsContent>
          <TabsContent value="runs" class="divide-y rounded-xl border bg-card">
            <div v-for="run in runs" :key="run.id" class="space-y-1.5 p-3">
              <div class="flex items-center gap-2">
                <span class="font-mono text-xs">{{ run.id }}</span>
                <Tag :tone="run.tone" class="ml-auto">
                  {{ t(`status.${run.status}`) }}
                </Tag>
              </div>
              <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span>{{ run.started }}</span>
                <span>{{ run.duration }}</span>
                <span>{{ t('thread.tokens', { count: run.tokens }) }}</span>
                <span v-if="run.stopped">{{ t('thread.stoppedAt') }} <span class="font-mono">{{ run.node }}</span></span>
              </div>
              <Link to="/traces/$trace" :params="{ trace: '4b1e07c2' }" class="inline-block text-xs text-primary hover:underline">
                {{ t('thread.viewTrace') }}
              </Link>
            </div>
          </TabsContent>
          <TabsContent value="state" class="space-y-3 rounded-xl border bg-card p-4">
            <Select default-value="latest">
              <SelectTrigger size="sm" class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">
                  {{ t('thread.checkpoint7LatestHuman') }}
                </SelectItem>
                <SelectItem value="6">
                  {{ t('thread.checkpoint6CallModel') }}
                </SelectItem>
                <SelectItem value="5">
                  {{ t('thread.checkpoint5Tools') }}
                </SelectItem>
              </SelectContent>
            </Select>
            <pre class="overflow-x-auto rounded-md border bg-muted/40 p-3 font-mono text-xs leading-5">{{ state }}</pre>
          </TabsContent>
        </Tabs>
      </aside>
    </div>
  </Page>
</template>
