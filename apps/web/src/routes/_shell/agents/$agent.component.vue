<script setup lang="ts">
import { ChevronDown, CircleCheck, Copy, CopyPlus, DollarSign, EllipsisVertical, Hash, MessagesSquare, Pause, RotateCcw, SquareTerminal, Timer, Trash2, Waypoints } from '@lucide/vue'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@console/shadcn/components/alert-dialog'
import { Badge } from '@console/shadcn/components/badge'
import { Button } from '@console/shadcn/components/button'
import { Checkbox } from '@console/shadcn/components/checkbox'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@console/shadcn/components/dropdown-menu'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Switch } from '@console/shadcn/components/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Textarea } from '@console/shadcn/components/textarea'
import { Chart, Metric, Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import Copyable from '../../../components/Copyable.vue'
import Section from '../../../components/Section.vue'
import Snippet from '../../../components/Snippet.vue'
import { conversations, daily, models, prompt, tools, versions } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const activity = [
  { key: 'runs', label: 'Succeeded', color: 'var(--good)' },
  { key: 'errors', label: 'Failed', color: 'var(--bad)' },
]


const usage = [
  { name: 'search_help_center', calls: '14,210', avg: '0.33s', errors: '0.1%', tone: 'green' as const },
  { name: 'lookup_account', calls: '8,902', avg: '0.41s', errors: '0.4%', tone: 'green' as const },
  { name: 'create_ticket', calls: '3,117', avg: '0.88s', errors: '1.9%', tone: 'orange' as const },
  { name: 'issue_refund', calls: '611', avg: 'waits', errors: '0%', tone: 'green' as const },
  { name: 'send_email', calls: '540', avg: '1.20s', errors: '4.6%', tone: 'red' as const },
]

const sources = [
  { name: 'Help Center', on: true },
  { name: 'Policies', on: true },
  { name: 'Sales playbook', on: false },
]

const curl = `curl -X POST https://support-prod.agentos.run/threads/runs/wait \\
  -H "x-api-key: $AGENTOS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "assistant_id": "support-assistant",
    "input": { "messages": [{ "role": "user", "content": "Where is my invoice?" }] }
  }'`

const python = `from zorvex_sdk import get_client

client = get_client(url="https://support-prod.agentos.run")
thread = await client.threads.create()
async for chunk in client.runs.stream(
    thread["thread_id"],
    "support-assistant",
    input={"messages": [{"role": "user", "content": "Where is my invoice?"}]},
):
    print(chunk.event, chunk.data)`
</script>

<template>
  <Page :title="t('agent.title')">
    <template #actions>
      <Badge variant="outline" class="gap-1 font-mono font-normal">
        ID
        <Copy class="size-3" />
      </Badge>
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="outline" size="xs" class="font-mono font-normal">
            v7 · current
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" class="w-72">
          <DropdownMenuItem v-for="version in versions" :key="version.id" class="items-start gap-2">
            <span class="font-mono text-xs">{{ version.id }}</span>
            <span class="min-w-0 flex-1 truncate text-xs text-muted-foreground">{{ version.note }}</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Badge variant="secondary" class="font-mono font-normal">
        support_hitl
      </Badge>
      <Tag tone="green" dot>{{ t('agent.active') }}</Tag>
      <Button variant="outline" size="sm">
        <CopyPlus />
        {{ t('agent.duplicate') }}
      </Button>
      <Button size="sm" as-child>
        <Link to="/playground">
          <SquareTerminal />
          {{ t('agent.openInPlayground') }}
        </Link>
      </Button>
      <AlertDialog>
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="outline" size="icon-sm" :aria-label="t('ui.moreActions')">
              <EllipsisVertical />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" class="w-48">
            <DropdownMenuItem>
              <Hash />
              {{ t('agent.copyAgentId') }}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Pause />
              {{ t('agent.pauseAgent') }}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <AlertDialogTrigger as-child>
              <DropdownMenuItem variant="destructive">
                <Trash2 />
                {{ t('agent.deleteAgent') }}
              </DropdownMenuItem>
            </AlertDialogTrigger>
          </DropdownMenuContent>
        </DropdownMenu>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{{ t('agent.deleteSupportAssistant') }}</AlertDialogTitle>
            <AlertDialogDescription>
              {{ t('agent.newRunsStopRight') }}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{{ t('agent.keepAgent') }}</AlertDialogCancel>
            <AlertDialogAction class="bg-destructive text-white hover:bg-destructive/90">
              {{ t('ui.delete') }}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </template>

    <div class="-mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
      <Link to="/conversations" class="inline-flex items-center gap-1.5 text-primary hover:underline">
        <MessagesSquare class="size-3.5" />
        {{ t('ui.conversations') }}
      </Link>
      <span>{{ t('agent.last2MinAgo') }}</span>
      <span class="text-border">|</span>
      <Link to="/traces" class="inline-flex items-center gap-1.5 text-primary hover:underline">
        <Waypoints class="size-3.5" />
        {{ t('ui.traces') }}
      </Link>
      <span class="text-border">|</span>
      <span>{{ t('agent.ownerMiaChen') }}</span>
    </div>

    <p class="-mt-2 max-w-3xl text-muted-foreground">
      {{ t('agent.answersFirstLineSupport') }}
    </p>

    <Tabs default-value="overview" class="gap-5">
      <TabsList>
        <TabsTrigger value="overview" class="px-3">
          {{ t('agent.overview') }}
        </TabsTrigger>
        <TabsTrigger value="configuration" class="px-3">
          {{ t('ui.configuration') }}
        </TabsTrigger>
        <TabsTrigger value="versions" class="px-3">
          {{ t('agent.versions') }} <span class="text-xs text-muted-foreground">7</span>
        </TabsTrigger>
        <TabsTrigger value="conversations" class="px-3">
          {{ t('ui.conversations') }}
        </TabsTrigger>
        <TabsTrigger value="api" class="px-3">
          API
        </TabsTrigger>
      </TabsList>

      <TabsContent value="overview" class="space-y-6">
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Metric :label="t('agent.conversations7Days')" :icon="MessagesSquare" value="4,212" :change="{ text: '12.4%', up: true, good: true }" />
          <Metric :label="t('ui.successRate')" :icon="CircleCheck" value="97.2%" :change="{ text: '0.8%', up: false, good: false }" />
          <Metric :label="t('ui.p50Latency')" :icon="Timer" value="2.4s" :change="{ text: '0.3s', up: false, good: true }" />
          <Metric :label="t('agent.cost7Days')" :icon="DollarSign" value="$96.40" :change="{ text: '4.1%', up: true, good: false }" />
        </div>
        <div class="grid gap-4 lg:grid-cols-2">
          <div class="space-y-3 rounded-xl border bg-card p-4">
            <div class="flex items-baseline justify-between">
              <span class="font-medium">{{ t('ui.runs') }}</span>
              <span class="text-xs text-muted-foreground">{{ t('agent.x14Days') }}</span>
            </div>
            <Chart :data="daily" x="label" :series="activity" :height="192" />
          </div>
          <div class="space-y-3 rounded-xl border bg-card p-4">
            <div class="flex items-baseline justify-between">
              <span class="font-medium">{{ t('ui.latency') }}</span>
              <span class="text-xs text-muted-foreground">{{ t('agent.x14Days') }}</span>
            </div>
            <Chart :data="daily" x="label" :series="[{ key: 'p50', label: 'p50', color: 'var(--chart-1)' }, { key: 'p95', label: 'p95', color: 'var(--chart-2)' }]" :height="192" />
          </div>
        </div>
        <div class="overflow-hidden rounded-xl border bg-card">
          <div class="border-b px-4 py-3 font-medium">
            {{ t('agent.toolCalls') }} <span class="ml-1 text-xs font-normal text-muted-foreground">{{ t('agent.x7Days') }}</span>
          </div>
          <Table>
            <TableHeader>
              <TableRow class="bg-muted/60 hover:bg-muted/60">
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.tool') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
                  {{ t('ui.calls') }}
                </TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
                  {{ t('ui.avgDuration') }}
                </TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.errorRate') }}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="row in usage" :key="row.name">
                <TableCell class="h-10 first:pl-5 last:pr-5 font-mono text-xs">
                  {{ row.name }}
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
                  {{ row.calls }}
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
                  {{ row.avg }}
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <Tag :tone="row.tone">
                    {{ row.errors }}
                  </Tag>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </TabsContent>

      <TabsContent value="configuration">
        <div class="rounded-xl border bg-card">
          <Section :title="t('ui.identity')" :description="t('agent.shownInThePlayground')">
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="space-y-2">
                <Label for="name">{{ t('ui.name') }}</Label>
                <Input id="name" default-value="Support Assistant" />
              </div>
              <div class="space-y-2">
                <Label>{{ t('ui.graph') }}</Label>
                <Input default-value="support_hitl" disabled class="font-mono" />
              </div>
            </div>
            <div class="space-y-2">
              <Label for="description">{{ t('ui.description') }}</Label>
              <Textarea id="description" default-value="Answers first-line support questions from the help center and hands off to a person when a refund or account change is needed." />
            </div>
          </Section>
          <Section :title="t('ui.model')" :description="t('agent.fieldsComeFromThe')">
            <div class="grid gap-4 sm:grid-cols-3">
              <div class="space-y-2 sm:col-span-2">
                <Label>{{ t('ui.model') }}</Label>
                <Select default-value="claude-sonnet-4-5">
                  <SelectTrigger class="w-full font-mono">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem v-for="model in models" :key="model" :value="model" class="font-mono">
                      {{ model }}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div class="space-y-2">
                <Label for="temperature">{{ t('ui.temperature') }}</Label>
                <Input id="temperature" default-value="0.2" class="tabular-nums" />
              </div>
            </div>
            <div class="space-y-2">
              <Label for="prompt">{{ t('ui.systemPrompt') }}</Label>
              <Textarea id="prompt" :default-value="prompt" class="min-h-36 font-mono text-xs leading-5" />
              <p class="text-xs text-muted-foreground">
                {{ t('agent.variablesSuchAsAre') }}
              </p>
            </div>
          </Section>
          <Section :title="t('ui.tools')" :description="t('agent.theGraphRegistersThese')">
            <div class="divide-y rounded-lg border">
              <label v-for="tool in tools" :key="tool.name" class="flex items-center gap-3 px-3 py-2.5">
                <div class="min-w-0 flex-1">
                  <p class="font-mono text-xs">{{ tool.name }}</p>
                  <p class="truncate text-xs text-muted-foreground">{{ tool.description }}</p>
                </div>
                <Switch :default-value="tool.enabled" />
              </label>
            </div>
          </Section>
          <Section :title="t('agent.knowledgeAndReview')" :description="t('agent.whatTheAgentSearches')">
            <div class="flex flex-wrap gap-4">
              <label v-for="source in sources" :key="source.name" class="flex items-center gap-2">
                <Checkbox :default-value="source.on" />
                {{ source.name }}
              </label>
            </div>
            <label class="flex items-start gap-3 rounded-lg border p-3">
              <Switch :default-value="true" class="mt-0.5" />
              <span class="space-y-0.5">
                <span class="block font-medium">{{ t('agent.askAPersonBefore') }}</span>
                <span class="block text-xs text-muted-foreground">{{ t('agent.issueRefundAndSend') }}</span>
              </span>
            </label>
          </Section>
          <div class="flex justify-end gap-2 border-t px-5 py-4">
            <Button variant="ghost">
              {{ t('ui.discard') }}
            </Button>
            <Button>{{ t('agent.saveAsV8') }}</Button>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="versions">
        <div class="overflow-hidden rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow class="bg-muted/60 hover:bg-muted/60">
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-20">
                  {{ t('ui.version') }}
                </TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.change') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.author') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('agent.saved') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-40" />
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="version in versions" :key="version.id">
                <TableCell class="h-10 first:pl-5 last:pr-5 font-mono text-xs">
                  {{ version.id }}
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <span class="flex items-center gap-2">
                    {{ version.note }}
                    <Tag v-if="version.current" tone="green" dot>{{ t('ui.current') }}</Tag>
                  </span>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">{{ version.author }}</TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
                  {{ version.created }}
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 text-right">
                  <Button v-if="!version.current" variant="ghost" size="xs">
                    <RotateCcw />
                    {{ t('agent.makeCurrent') }}
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </TabsContent>

      <TabsContent value="conversations">
        <div class="overflow-hidden rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow class="bg-muted/60 hover:bg-muted/60">
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.thread') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.firstMessage') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
                  {{ t('ui.messages') }}
                </TableHead>
                <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.updated') }}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="row in conversations" :key="row.id">
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <Link to="/conversations/$thread" :params="{ thread: row.id }" class="font-mono text-xs text-primary hover:underline">
                    {{ row.id }}
                  </Link>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 max-w-96 truncate">
                  {{ row.preview }}
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5">
                  <Tag :tone="row.tone" dot>{{ t(`status.${row.status}`) }}</Tag>
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
                  {{ row.messages }}
                </TableCell>
                <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
                  {{ row.updated }}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </TabsContent>

      <TabsContent value="api" class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div class="min-w-0 space-y-4">
          <Snippet :title="t('agent.curlWaitForThe')" :code="curl" />
          <Snippet :title="t('agent.pythonStreamEvents')" :code="python" />
        </div>
        <aside class="space-y-4">
          <div class="space-y-1.5">
            <p class="text-xs text-muted-foreground">
              {{ t('agent.assistantId') }}
            </p>
            <Copyable value="support-assistant" :label="t('agent.assistantId2')" />
          </div>
          <div class="space-y-1.5">
            <p class="text-xs text-muted-foreground">
              {{ t('agent.baseUrl') }}
            </p>
            <Copyable value="https://support-prod.agentos.run" :label="t('agent.baseUrl2')" />
          </div>
          <p class="text-xs text-muted-foreground">
            {{ t('agent.requestsNeedAnApi') }}
            <Link to="/settings/keys" class="text-primary hover:underline">
              {{ t('agent.settingsApiKeys') }}
            </Link>.
          </p>
        </aside>
      </TabsContent>
    </Tabs>
  </Page>
</template>
