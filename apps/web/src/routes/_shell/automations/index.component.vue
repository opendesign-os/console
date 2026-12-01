<script setup lang="ts">
import { ChevronDown, CircleCheck, Clock, ExternalLink, Play, Plus, Power, Repeat, Search, X } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@console/shadcn/components/input-group'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@console/shadcn/components/sheet'
import { Switch } from '@console/shadcn/components/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Textarea } from '@console/shadcn/components/textarea'
import { Metric, Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import { agents, automations, history, payload } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <Page :title="t('automations.title')" :description="t('automations.description')">
    <template #actions>
      <Sheet>
        <SheetTrigger as-child>
          <Button size="sm">
            <Plus />
            {{ t('automations.newAutomation') }}
          </Button>
        </SheetTrigger>
        <SheetContent class="w-full gap-0 sm:max-w-lg">
          <SheetHeader class="border-b">
            <SheetTitle>{{ t('automations.newAutomation') }}</SheetTitle>
            <SheetDescription>{{ t('automations.pickAnAgentWhen') }}</SheetDescription>
          </SheetHeader>
          <div class="flex-1 space-y-5 overflow-y-auto p-4">
            <div class="space-y-2">
              <Label for="auto-name">{{ t('ui.name') }}</Label>
              <Input id="auto-name" :placeholder="t('automations.weeklyChurnReview')" />
            </div>
            <div class="space-y-2">
              <Label>{{ t('ui.agent') }}</Label>
              <Select default-value="data-analyst">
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
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="space-y-2">
                <Label for="auto-cron">{{ t('automations.cronExpression') }}</Label>
                <Input id="auto-cron" default-value="0 9 * * 1" class="font-mono" />
                <p class="text-xs text-muted-foreground">
                  {{ t('automations.mondaysAt0900') }}
                </p>
              </div>
              <div class="space-y-2">
                <Label>{{ t('ui.timeZone') }}</Label>
                <Select default-value="Europe/Berlin">
                  <SelectTrigger class="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="UTC">
                      UTC
                    </SelectItem>
                    <SelectItem value="Europe/Berlin">
                      {{ t('ui.europeBerlin') }}
                    </SelectItem>
                    <SelectItem value="America/New_York">
                      {{ t('ui.americaNewYork') }}
                    </SelectItem>
                    <SelectItem value="Asia/Singapore">
                      {{ t('automations.asiaSingapore') }}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div class="space-y-2">
              <Label for="auto-message">{{ t('automations.messageSentToThe') }}</Label>
              <Textarea id="auto-message" default-value="Compare last week's churned accounts with the week before and list the three biggest reasons." />
            </div>
            <label class="flex items-center justify-between gap-3 rounded-lg border p-3">
              <span>
                <span class="block font-medium">{{ t('automations.startEnabled') }}</span>
                <span class="block text-xs text-muted-foreground">{{ t('automations.offSavesItAs') }}</span>
              </span>
              <Switch :default-value="true" />
            </label>
          </div>
          <SheetFooter class="flex-row justify-end border-t">
            <SheetClose as-child>
              <Button variant="ghost">
                {{ t('ui.cancel') }}
              </Button>
            </SheetClose>
            <Button>{{ t('automations.createAutomation') }}</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </template>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric :label="t('ui.enabled')" :icon="Power" :value="t('automations.enabledOf', { on: 4, total: 6 })" :suffix="t('automations.x2Paused')" />
      <Metric :label="t('automations.runsThisMonth')" :icon="Repeat" value="5,335" :change="{ text: '9.2%', up: true, good: true }" />
      <Metric :label="t('ui.successRate')" :icon="CircleCheck" value="97.8%" :change="{ text: '0.4%', up: false, good: false }" />
      <Metric :label="t('automations.nextRun')" :icon="Clock" :value="t('automations.inMinutes', { minutes: 12 })" :suffix="t('automations.feedbackDigest')" />
    </div>

    <div class="grid gap-4 2xl:grid-cols-[minmax(0,1fr)_28rem]">
      <div class="min-w-0 space-y-3">
        <div class="flex flex-wrap items-center gap-2">
          <InputGroup class="h-8 w-full sm:w-64">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput :placeholder="t('automations.searchAutomations')" />
          </InputGroup>
          <Select default-value="all">
            <SelectTrigger size="sm" class="w-40">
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
          <span class="ml-auto text-xs text-muted-foreground">{{ t('automations.x6Automations') }}</span>
        </div>
        <div class="overflow-hidden rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow class="bg-muted/60 hover:bg-muted/60">
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-16">
                  {{ t('ui.enabled') }}
                </TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.name') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.schedule') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('automations.nextRun') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('automations.lastRun') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
                  {{ t('automations.success') }}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="item in automations" :key="item.id" :data-state="item.selected ? 'selected' : undefined">
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <Switch :default-value="item.enabled" :aria-label="t('automations.enable', { name: item.name })" />
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <Link to="/automations/$automation" :params="{ automation: item.id }" class="font-medium hover:underline">
                    {{ item.name }}
                  </Link>
                  <span class="block text-xs text-muted-foreground">{{ item.agent }}</span>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <span class="font-mono text-xs">{{ item.schedule }}</span>
                  <span class="block text-xs text-muted-foreground">{{ t(`cadence.${item.human}`, { at: item.at, every: item.every }) }}</span>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
                  {{ item.next }}
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <Tag :tone="item.tone" dot>{{ item.lastAt }}</Tag>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
                  {{ item.success }}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      <aside class="min-w-0 rounded-xl border bg-card">
        <div class="flex items-start gap-3 border-b p-4">
          <div class="min-w-0 flex-1">
            <p class="font-medium">
              {{ t('ui.leadFollowUp') }}
            </p>
            <p class="text-xs text-muted-foreground">
              {{ t('automations.salesAssistantWeekdaysAt') }}
            </p>
          </div>
          <Button variant="outline" size="icon-sm" :aria-label="t('ui.runNow')">
            <Play />
          </Button>
          <Button variant="outline" size="icon-sm" as-child>
            <Link to="/automations/$automation" :params="{ automation: 'lead-follow-up' }" :aria-label="t('automations.openFullPage')">
              <ExternalLink />
            </Link>
          </Button>
          <Button variant="ghost" size="icon-sm" :aria-label="t('automations.closePanel')">
            <X />
          </Button>
        </div>
        <Tabs default-value="runs" class="p-4">
          <TabsList>
            <TabsTrigger value="details" class="px-3">
              {{ t('ui.details') }}
            </TabsTrigger>
            <TabsTrigger value="runs" class="px-3">
              {{ t('ui.runs') }} <span class="text-xs text-muted-foreground">5</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="details" class="space-y-3 pt-2">
            <dl class="grid grid-cols-[7rem_1fr] gap-y-2">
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
                {{ t('ui.thread') }}
              </dt>
              <dd>{{ t('automations.newThreadPerRun') }}</dd>
              <dt class="text-muted-foreground">
                {{ t('automations.createdBy') }}
              </dt>
              <dd>{{ t('automations.leoParkOct02') }}</dd>
            </dl>
            <pre class="overflow-x-auto rounded-md border bg-muted/40 p-3 font-mono text-xs leading-5">{{ payload }}</pre>
          </TabsContent>
          <TabsContent value="runs" class="space-y-2 pt-2">
            <details v-for="run in history" :key="run.id" class="group rounded-md border" :open="run.open">
              <summary class="flex cursor-pointer list-none items-center gap-2 px-3 py-2 [&::-webkit-details-marker]:hidden">
                <ChevronDown class="size-3.5 text-muted-foreground transition-transform group-open:rotate-180" />
                <span class="font-mono text-xs">{{ run.id }}</span>
                <span class="text-xs text-muted-foreground">{{ run.started }}</span>
                <Tag :tone="run.tone" class="ml-auto">
                  {{ t(`status.${run.status}`) }}
                </Tag>
              </summary>
              <div class="space-y-2 border-t px-3 py-2.5 text-xs">
                <p class="text-muted-foreground">
                  {{ t('ui.input') }}
                </p>
                <p class="rounded bg-muted/50 px-2 py-1.5">
                  {{ t('automations.qualifyYesterdaySInbound') }}
                </p>
                <p class="text-muted-foreground">
                  {{ t('ui.output') }}
                </p>
                <p class="rounded bg-muted/50 px-2 py-1.5">
                  {{ t('automations.qualified7Of19') }}
                </p>
                <Link to="/conversations/$thread" :params="{ thread: run.thread }" class="inline-block text-primary hover:underline">
                  {{ t('automations.threadTokens', { thread: run.thread, duration: run.duration, tokens: run.tokens }) }}
                </Link>
              </div>
            </details>
          </TabsContent>
        </Tabs>
      </aside>
    </div>
  </Page>
</template>
