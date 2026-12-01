<script setup lang="ts">
import { Check, Clock, PencilLine, Settings2, Wrench, X } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Tabs, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Textarea } from '@console/shadcn/components/textarea'
import { Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const pending = [
  {
    id: 'ap_301',
    agent: 'Support Assistant',
    initials: 'SA',
    color: 'bg-chart-1/15 text-chart-1',
    thread: '8f3c2a91',
    tool: 'issue_refund',
    waiting: 12,
    ask: 'Hi, I was charged twice for November. Can you refund the second charge?',
    args: [{ key: 'invoice', value: 'INV-2026-11-0832' }, { key: 'amount', value: '49.00 USD' }, { key: 'reason', value: 'duplicate charge' }],
    timeline: [{ key: 'paused', node: 'human_review', time: '10:41:48' }, { key: 'posted', channel: '#support-leads', time: '10:41:49' }],
  },
  {
    id: 'ap_300',
    agent: 'Support Assistant',
    initials: 'SA',
    color: 'bg-chart-1/15 text-chart-1',
    thread: 'b51f8c77',
    tool: 'close_account',
    waiting: 21,
    ask: 'Please close my account and delete our data.',
    args: [{ key: 'customer', value: 'cus_9054' }, { key: 'delete_data', value: 'true' }, { key: 'export_first', value: 'true' }],
    timeline: [{ key: 'paused', node: 'human_review', time: '10:20:31' }, { key: 'reminded', who: 'Leo Park', time: '10:35:00' }],
  },
  {
    id: 'ap_299',
    agent: 'Sales Assistant',
    initials: 'SL',
    color: 'bg-chart-2/15 text-chart-2',
    thread: 'e6c3027a',
    tool: 'send_email',
    waiting: 48,
    ask: 'Do you offer discounts for nonprofits?',
    args: [{ key: 'to', value: 'ops@greenleaf.org' }, { key: 'template', value: 'nonprofit-offer' }, { key: 'discount', value: '30%' }],
    timeline: [{ key: 'paused', node: 'send_email', time: '09:53:12' }],
  },
]

const rules = [
  { agent: 'Support Assistant', tools: 'issue_refund, close_account', reviewers: 'Support leads' },
  { agent: 'Billing Helper', tools: 'issue_refund', reviewers: 'Finance' },
  { agent: 'Sales Assistant', tools: 'send_email', reviewers: '' },
]
</script>

<template>
  <Page :title="t('approvals.title')" :description="t('approvals.description')">
    <template #actions>
      <Button variant="outline" size="sm" as-child>
        <Link to="/agents/$agent" :params="{ agent: 'support-assistant' }">
          <Settings2 />
          {{ t('approvals.reviewRules') }}
        </Link>
      </Button>
    </template>

    <Tabs default-value="pending">
      <TabsList>
        <TabsTrigger value="pending" class="gap-1.5 px-2.5">
          {{ t('approvals.pending') }} <span class="text-xs text-muted-foreground">3</span>
        </TabsTrigger>
        <TabsTrigger value="approved" class="gap-1.5 px-2.5">
          {{ t('approvals.approved') }} <span class="text-xs text-muted-foreground">128</span>
        </TabsTrigger>
        <TabsTrigger value="rejected" class="gap-1.5 px-2.5">
          {{ t('approvals.rejected') }} <span class="text-xs text-muted-foreground">9</span>
        </TabsTrigger>
      </TabsList>
    </Tabs>

    <div class="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <div class="min-w-0 space-y-4">
        <article v-for="item in pending" :key="item.id" class="overflow-hidden rounded-xl border bg-card">
          <header class="flex flex-wrap items-center gap-x-3 gap-y-1 border-b px-4 py-3">
            <span class="flex size-7 items-center justify-center rounded-md text-[11px] font-semibold" :class="item.color">{{ item.initials }}</span>
            <span class="font-medium">{{ item.agent }}</span>
            <Link to="/conversations/$thread" :params="{ thread: item.thread }" class="font-mono text-xs text-primary hover:underline">
              {{ item.thread }}
            </Link>
            <span class="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock class="size-3.5" />
              {{ t('approvals.waiting', { minutes: item.waiting }) }}
            </span>
            <Tag tone="orange" dot>{{ t('approvals.pending') }}</Tag>
          </header>
          <div class="grid gap-4 p-4 md:grid-cols-2">
            <div class="space-y-2">
              <p class="text-xs text-muted-foreground">
                {{ t('approvals.customerAsked') }}
              </p>
              <blockquote class="border-l-2 pl-3">
                {{ item.ask }}
              </blockquote>
            </div>
            <div class="space-y-2">
              <p class="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Wrench class="size-3.5" />
                {{ t('approvals.wantsToCall') }} <span class="font-mono text-foreground">{{ item.tool }}</span>
              </p>
              <dl class="grid grid-cols-[7rem_1fr] gap-y-1 rounded-md border bg-muted/40 px-3 py-2 font-mono text-xs">
                <template v-for="arg in item.args" :key="arg.key">
                  <dt class="text-muted-foreground">
                    {{ arg.key }}
                  </dt>
                  <dd class="truncate">
                    {{ arg.value }}
                  </dd>
                </template>
              </dl>
            </div>
            <ol class="space-y-1 border-t pt-3 text-xs text-muted-foreground md:col-span-2">
              <li v-for="event in item.timeline" :key="event.time" class="flex gap-3">
                <span class="font-mono tabular-nums">{{ event.time }}</span>
                <span>{{ t(`approvals.events.${event.key}`, event) }}</span>
              </li>
            </ol>
          </div>
          <footer class="flex flex-wrap items-center gap-2 border-t bg-muted/20 px-4 py-3">
            <Textarea :placeholder="t('approvals.noteForTheRun')" class="min-h-9 flex-1 py-1.5" />
            <Button variant="outline" size="sm">
              <X />
              {{ t('approvals.reject') }}
            </Button>
            <Button variant="ghost" size="sm">
              <PencilLine />
              {{ t('approvals.editArguments') }}
            </Button>
            <Button size="sm">
              <Check />
              {{ t('approvals.approveAndResume') }}
            </Button>
          </footer>
        </article>
      </div>

      <aside class="space-y-3">
        <h2 class="text-[15px] font-semibold tracking-tight">
          {{ t('approvals.whoReviewsWhat') }}
        </h2>
        <ul class="divide-y rounded-xl border bg-card">
          <li v-for="rule in rules" :key="rule.agent" class="space-y-1 p-3">
            <p class="font-medium">
              {{ rule.agent }}
            </p>
            <p class="font-mono text-xs text-muted-foreground">
              {{ rule.tools }}
            </p>
            <p class="text-xs text-muted-foreground">
              {{ t('approvals.reviewers', { reviewers: rule.reviewers || t('approvals.anyAdmin') }) }}
            </p>
          </li>
        </ul>
        <p class="text-xs text-muted-foreground">
          {{ t('approvals.rulesLiveInEach') }}
        </p>
      </aside>
    </div>
  </Page>
</template>
