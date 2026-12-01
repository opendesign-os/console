<script setup lang="ts">
import { ArrowUp, Bot, Check, ChevronDown, ChevronsUpDown, Database, EllipsisVertical, History, Paperclip, Play, Plus, RotateCcw, Settings2, ShieldAlert, Wrench, X } from '@lucide/vue'
import { Badge } from '@console/shadcn/components/badge'
import { Button } from '@console/shadcn/components/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@console/shadcn/components/dropdown-menu'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@console/shadcn/components/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Textarea } from '@console/shadcn/components/textarea'
import { Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import Graph from '../../components/Graph.vue'
import { agents, conversations, state } from '../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const steps = [
  { node: 'load_context', mark: 'L', time: '10:41:40', key: 'context', params: { memories: 3, user: 'cus_4821', articles: 4 } },
  { node: 'call_model', mark: 'M', time: '10:41:41', key: 'call', params: { model: 'claude-sonnet-4-5', tool: 'lookup_account' } },
  { node: 'tools', mark: 'T', time: '10:41:42', key: 'result', params: { tool: 'lookup_account', amount: '$49.00' } },
  { node: 'call_model', mark: 'M', time: '10:41:46', key: 'call', params: { model: 'claude-sonnet-4-5', tool: 'issue_refund' } },
  { node: 'human_review', mark: 'H', paused: true, time: '10:41:48', key: 'paused', params: { tool: 'issue_refund' } },
]
</script>

<template>
  <div class="flex h-full min-h-0 flex-col">
    <Tabs default-value="chat" class="flex-1 gap-0">
      <div class="flex flex-wrap items-center gap-2 border-b px-4 py-2 md:px-6">
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="ghost" size="sm" class="-ml-2 gap-2">
              <span class="flex size-5 items-center justify-center rounded bg-chart-1/15 text-[10px] font-semibold text-chart-1">SA</span>
              {{ t('ui.supportAssistant') }}
              <ChevronsUpDown class="text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" class="w-72">
            <DropdownMenuLabel class="text-xs font-normal text-muted-foreground">
              {{ t('playground.agentsOnSupportProd') }}
            </DropdownMenuLabel>
            <DropdownMenuItem v-for="agent in agents" :key="agent.id" class="gap-2">
              <span class="flex size-5 items-center justify-center rounded text-[10px] font-semibold" :class="agent.color">{{ agent.initials }}</span>
              <span class="flex-1 truncate">{{ agent.name }}</span>
              <span class="font-mono text-xs text-muted-foreground">{{ agent.graph }}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <span class="text-muted-foreground/50">/</span>
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="ghost" size="sm" class="max-w-72 gap-2 font-normal">
              <span class="truncate">{{ t('playground.refundForTheSecond') }}</span>
              <ChevronsUpDown class="text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" class="w-80">
            <DropdownMenuLabel class="text-xs font-normal text-muted-foreground">
              {{ t('playground.recentThreads') }}
            </DropdownMenuLabel>
            <DropdownMenuItem v-for="row in conversations" :key="row.id" class="gap-2">
              <span class="font-mono text-xs text-muted-foreground">{{ row.id }}</span>
              <span class="min-w-0 flex-1 truncate">{{ row.preview }}</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Plus />
              {{ t('ui.newThread') }}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Tag tone="orange" dot>{{ t('playground.waitingForReview') }}</Tag>
        <div class="ml-auto flex items-center gap-2">
          <TabsList class="h-8">
            <TabsTrigger value="chat" class="px-3 text-xs">
              {{ t('ui.chat') }}
            </TabsTrigger>
            <TabsTrigger value="graph" class="px-3 text-xs">
              {{ t('ui.graph') }}
            </TabsTrigger>
          </TabsList>
          <Sheet>
            <SheetTrigger as-child>
              <Button variant="outline" size="sm">
                <Settings2 />
                {{ t('playground.config') }}
              </Button>
            </SheetTrigger>
            <SheetContent class="w-full gap-0 sm:max-w-md">
              <SheetHeader class="border-b">
                <SheetTitle>{{ t('playground.runConfiguration') }}</SheetTitle>
                <SheetDescription>{{ t('playground.overridesApplyToThis') }}</SheetDescription>
              </SheetHeader>
              <dl class="grid grid-cols-[8rem_1fr] gap-x-3 gap-y-3 p-4">
                <dt class="text-muted-foreground">
                  {{ t('ui.version') }}
                </dt>
                <dd class="font-mono text-xs">
                  v7 (current)
                </dd>
                <dt class="text-muted-foreground">
                  {{ t('ui.model') }}
                </dt>
                <dd class="font-mono text-xs">
                  claude-sonnet-4-5
                </dd>
                <dt class="text-muted-foreground">
                  {{ t('ui.temperature') }}
                </dt>
                <dd>0.2</dd>
                <dt class="text-muted-foreground">
                  {{ t('playground.recursionLimit') }}
                </dt>
                <dd>25</dd>
                <dt class="text-muted-foreground">
                  {{ t('playground.interruptBefore') }}
                </dt>
                <dd class="font-mono text-xs">
                  human_review
                </dd>
                <dt class="text-muted-foreground">
                  {{ t('playground.streamMode') }}
                </dt>
                <dd class="font-mono text-xs">
                  messages, updates
                </dd>
              </dl>
            </SheetContent>
          </Sheet>
          <Button variant="outline" size="sm" as-child>
            <Link to="/conversations">
              <History />
              {{ t('playground.threads') }}
            </Link>
          </Button>
          <Button size="sm">
            <Plus />
            {{ t('ui.newThread') }}
          </Button>
        </div>
      </div>

      <TabsContent value="chat" class="flex min-h-0 flex-1">
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-6">
            <div class="flex gap-3">
              <span class="flex size-7 shrink-0 items-center justify-center rounded-md border text-xs font-medium">C</span>
              <p class="pt-1">
                {{ t('playground.hiIWasCharged') }}
              </p>
            </div>
            <div class="flex gap-3">
              <span class="flex size-7 shrink-0 items-center justify-center rounded-md bg-chart-1/15 text-chart-1">
                <Bot class="size-4" />
              </span>
              <div class="min-w-0 flex-1 space-y-1 pt-1">
                <p>
                  {{ t('playground.sorryAboutThatCould') }}
                </p>
                <p class="text-xs text-muted-foreground">
                  {{ t('playground.claudeSonnet45') }}
                </p>
              </div>
            </div>
            <div class="flex gap-3">
              <span class="flex size-7 shrink-0 items-center justify-center rounded-md border text-xs font-medium">C</span>
              <p class="pt-1">
                {{ t('playground.sureItIsInv') }}
              </p>
            </div>
            <div class="flex gap-3">
              <span class="flex size-7 shrink-0 items-center justify-center rounded-md bg-chart-1/15 text-chart-1">
                <Bot class="size-4" />
              </span>
              <div class="min-w-0 flex-1 space-y-3 pt-1">
                <details class="group w-fit rounded-md border bg-muted/40 text-xs">
                  <summary class="flex cursor-pointer list-none items-center gap-2 px-2.5 py-1.5 [&::-webkit-details-marker]:hidden">
                    <Wrench class="size-3.5 text-muted-foreground" />
                    <span class="font-mono">lookup_account</span>
                    <span class="text-muted-foreground">{{ t('playground.x412Ms') }}</span>
                    <ChevronDown class="size-3.5 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <div class="space-y-2 border-t px-2.5 py-2 font-mono">
                    <p><span class="text-muted-foreground">{{ t('playground.args') }}</span> { "invoice": "INV-2026-11-0832" }</p>
                    <p><span class="text-muted-foreground">{{ t('playground.result') }}</span> { "duplicate": true, "amount": 49.00 }</p>
                  </div>
                </details>
                <p>
                  {{ t('playground.iFoundItThe') }}
                </p>
                <div class="max-w-md overflow-hidden rounded-lg border">
                  <div class="flex items-center gap-2 border-b bg-muted/40 px-3 py-2">
                    <Wrench class="size-3.5 text-muted-foreground" />
                    <span class="font-mono text-xs">issue_refund</span>
                    <div class="ml-auto flex items-center gap-1">
                      <Button variant="outline" size="icon-xs" :aria-label="t('playground.rejectToolCall')">
                        <X />
                      </Button>
                      <Button size="icon-xs" :aria-label="t('playground.approveToolCall')">
                        <Check />
                      </Button>
                    </div>
                  </div>
                  <dl class="grid grid-cols-[6rem_1fr] gap-y-1 px-3 py-2 font-mono text-xs">
                    <dt class="text-muted-foreground">
                      invoice
                    </dt>
                    <dd>INV-2026-11-0832</dd>
                    <dt class="text-muted-foreground">
                      amount
                    </dt>
                    <dd>49.00 USD</dd>
                  </dl>
                </div>
                <div class="flex max-w-xl items-start gap-3 rounded-lg border border-orange-200 bg-orange-50 p-3">
                  <ShieldAlert class="mt-0.5 size-4 shrink-0 text-orange-700" />
                  <div class="flex-1">
                    <p class="font-medium">
                      {{ t('playground.waitingForAReviewer') }}
                    </p>
                    <p class="text-muted-foreground">
                      {{ t('playground.theRunIsPaused') }}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" as-child>
                    <Link to="/approvals">
                      {{ t('playground.open') }}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div class="sticky bottom-0 bg-background/90 px-4 pt-2 pb-4 backdrop-blur">
            <div class="mx-auto max-w-3xl rounded-xl border bg-card p-2 shadow-xs">
              <Textarea :placeholder="t('playground.sendAMessageAs')" class="min-h-12 resize-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent" />
              <div class="flex items-center gap-2 px-1">
                <Button variant="ghost" size="icon-sm" :aria-label="t('playground.attachAFile')">
                  <Paperclip />
                </Button>
                <Badge variant="outline" class="font-mono font-normal">
                  v7 · claude-sonnet-4-5
                </Badge>
                <span class="ml-auto text-xs text-muted-foreground">{{ t('playground.enterToSendShift') }}</span>
                <Button size="icon-sm" :aria-label="t('playground.send')">
                  <ArrowUp />
                </Button>
              </div>
            </div>
          </div>
        </div>
        <aside class="hidden w-64 shrink-0 border-l p-4 xl:block">
          <p class="mb-3 text-xs font-medium text-muted-foreground">
            {{ t('playground.inThisThread') }}
          </p>
          <ol class="space-y-2 border-l">
            <li class="-ml-px border-l-2 border-transparent pl-3 text-muted-foreground hover:text-foreground">
              {{ t('playground.chargedTwiceForNovember') }}
            </li>
            <li class="-ml-px border-l-2 border-primary pl-3">
              {{ t('playground.inv2026110832') }}
            </li>
          </ol>
          <div class="mt-6 space-y-2 text-xs">
            <p class="font-medium text-muted-foreground">
              {{ t('ui.run') }}
            </p>
            <div class="flex justify-between">
              <span class="text-muted-foreground">{{ t('ui.tokens') }}</span><span class="tabular-nums">4,234</span>
            </div>
            <div class="flex justify-between">
              <span class="text-muted-foreground">{{ t('ui.latency') }}</span><span class="tabular-nums">8.1s</span>
            </div>
            <div class="flex justify-between">
              <span class="text-muted-foreground">{{ t('ui.cost') }}</span><span class="tabular-nums">$0.021</span>
            </div>
            <Link to="/traces/$trace" :params="{ trace: '4b1e07c2' }" class="inline-block pt-1 text-primary hover:underline">
              {{ t('playground.openTrace') }}
            </Link>
          </div>
        </aside>
      </TabsContent>

      <TabsContent value="graph" class="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div class="flex flex-col border-b lg:border-r lg:border-b-0">
          <div class="flex items-center justify-end gap-2 p-3">
            <Button variant="outline" size="sm">
              <Database />
              {{ t('ui.memory') }}
            </Button>
            <Button variant="outline" size="sm">
              <ShieldAlert />
              {{ t('playground.interrupts') }}
            </Button>
          </div>
          <div class="mx-auto h-[26rem] w-full max-w-sm flex-1 px-6">
            <Graph active="human_review" />
          </div>
          <div class="m-3 space-y-3 rounded-xl border bg-card p-3">
            <div class="flex items-center justify-between">
              <span class="font-medium">{{ t('ui.input') }}</span>
              <Button variant="ghost" size="xs">
                {{ t('playground.viewRaw') }}
              </Button>
            </div>
            <div class="rounded-md border bg-muted/40 px-3 py-2 text-muted-foreground">
              {{ t('playground.messages1HumanMessage') }}
            </div>
            <div class="flex items-center justify-between">
              <Button variant="outline" size="sm">
                <Settings2 />
                {{ t('playground.agentSettings') }}
              </Button>
              <Button size="sm">
                <Play />
                {{ t('ui.run') }}
              </Button>
            </div>
          </div>
        </div>
        <div class="min-w-0">
          <div class="flex items-center gap-2 border-b px-4 py-2.5">
            <span class="font-medium">{{ t('ui.thread') }}</span>
            <span class="truncate font-mono text-xs text-muted-foreground">8f3c2a91-6d0e-4b5f-9a21-c07d2e3f8b14</span>
            <Button variant="ghost" size="icon-xs" class="ml-auto" :aria-label="t('playground.threadActions')">
              <EllipsisVertical />
            </Button>
          </div>
          <div class="space-y-4 p-4">
            <p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {{ t('playground.turn2') }}
            </p>
            <ol class="relative space-y-4 before:absolute before:inset-y-2 before:left-[0.6875rem] before:w-px before:bg-border">
              <li v-for="step in steps" :key="step.time" class="relative flex gap-3">
                <span class="relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border bg-background font-mono text-[10px] uppercase" :class="step.paused ? 'border-orange-400 text-orange-700' : ''">
                  {{ step.mark }}
                </span>
                <div class="min-w-0 flex-1 space-y-1.5">
                  <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span class="font-mono font-medium">{{ step.node }}</span>
                    <span class="text-xs text-muted-foreground tabular-nums">{{ step.time }}</span>
                    <button type="button" class="text-xs text-primary hover:underline">
                      {{ t('playground.viewState') }}
                    </button>
                    <button type="button" class="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                      <RotateCcw class="size-3" />
                      {{ t('playground.reRunFromHere') }}
                    </button>
                  </div>
                  <p class="text-muted-foreground">
                    {{ t(`playground.steps.${step.key}`, step.params) }}
                  </p>
                </div>
              </li>
            </ol>
            <div class="space-y-2 pt-2">
              <p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {{ t('playground.currentState') }}
              </p>
              <pre class="overflow-x-auto rounded-lg border bg-muted/40 p-3 font-mono text-xs leading-5">{{ state }}</pre>
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  </div>
</template>
