<script setup lang="ts">
import type { Tone } from '@console/components'
import { Activity, Bot, Plus, RefreshCw, SearchX, ServerCrash, Timer, TriangleAlert } from '@lucide/vue'
import { Metric, Page, Panel, Tag } from '@console/components'
import { Badge } from '@console/shadcn/components/badge'
import { Button } from '@console/shadcn/components/button'
import { Checkbox } from '@console/shadcn/components/checkbox'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Skeleton } from '@console/shadcn/components/skeleton'
import { Spinner } from '@console/shadcn/components/spinner'
import { Switch } from '@console/shadcn/components/switch'
import Notice from '../../components/Notice.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const colors = [
  { name: 'background', class: 'bg-background' },
  { name: 'card', class: 'bg-card' },
  { name: 'muted', class: 'bg-muted' },
  { name: 'border', class: 'bg-border' },
  { name: 'muted-foreground', class: 'bg-muted-foreground' },
  { name: 'foreground', class: 'bg-foreground' },
  { name: 'primary', class: 'bg-primary' },
  { name: 'good', class: 'bg-good' },
  { name: 'bad', class: 'bg-bad' },
  { name: 'chart-1…5', class: 'bg-linear-to-r from-chart-1 via-chart-3 to-chart-5' },
]

const type = [
  { key: 'page', class: 'text-lg font-semibold tracking-tight' },
  { key: 'panel', class: 'text-[15px] font-semibold tracking-tight' },
  { key: 'metric', class: 'text-2xl font-semibold tracking-tight tabular-nums' },
  { key: 'body', class: '' },
  { key: 'caption', class: 'text-xs text-muted-foreground' },
  { key: 'code', class: 'font-mono text-xs' },
]

const tags: { tone: Tone, status: string }[] = [
  { tone: 'green', status: 'healthy' },
  { tone: 'blue', status: 'building' },
  { tone: 'orange', status: 'input' },
  { tone: 'red', status: 'failed' },
  { tone: 'gray', status: 'draft' },
]
</script>

<template>
  <Page :title="t('kit.title')" :description="t('kit.description')">
    <Panel :title="t('kit.colorRoles')">
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div v-for="color in colors" :key="color.name" class="space-y-1.5">
          <div class="h-12 rounded-md border" :class="color.class" />
          <p class="font-mono text-xs text-muted-foreground">
            {{ color.name }}
          </p>
        </div>
      </div>
    </Panel>

    <div class="grid items-start gap-4 xl:grid-cols-2">
      <Panel :title="t('ui.type')" flush>
        <p v-for="item in type" :key="item.key" class="border-b px-5 py-3 last:border-b-0" :class="item.class">
          {{ t(`kit.type.${item.key}`) }}
        </p>
      </Panel>
      <Panel :title="t('kit.tagsAndBadges')">
        <div class="flex flex-wrap items-center gap-2">
          <Tag v-for="tag in tags" :key="tag.tone" :tone="tag.tone" dot>
            {{ t(`status.${tag.status}`) }}
          </Tag>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <Tag>12,480</Tag>
          <Tag tone="green">
            0.9%
          </Tag>
          <Tag tone="red">
            <Timer />
            31.2s
          </Tag>
          <Badge variant="outline">
            {{ t('ui.production') }}
          </Badge>
          <Badge variant="secondary" class="font-mono">
            support_hitl
          </Badge>
        </div>
      </Panel>
    </div>

    <Panel :title="t('kit.buttons')">
      <div class="flex flex-wrap items-center gap-2">
        <Button size="sm">
          <Plus />
          {{ t('kit.primary') }}
        </Button>
        <Button variant="outline" size="sm">
          {{ t('kit.outline') }}
        </Button>
        <Button variant="secondary" size="sm">
          {{ t('kit.secondary') }}
        </Button>
        <Button variant="ghost" size="sm">
          {{ t('kit.ghost') }}
        </Button>
        <Button variant="destructive" size="sm">
          {{ t('kit.destructive') }}
        </Button>
        <Button variant="link" size="sm">
          {{ t('kit.link') }}
        </Button>
        <Button size="sm" disabled>
          <Spinner />
          {{ t('kit.saving') }}
        </Button>
        <Button variant="outline" size="icon-sm" :aria-label="t('kit.refresh')">
          <RefreshCw />
        </Button>
      </div>
    </Panel>

    <Panel :title="t('kit.formControls')">
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div class="space-y-2">
          <Label for="kit-default">{{ t('kit.default') }}</Label>
          <Input id="kit-default" placeholder="support-staging" />
        </div>
        <div class="space-y-2">
          <Label for="kit-invalid">{{ t('kit.invalid') }}</Label>
          <Input id="kit-invalid" default-value="Support Staging" aria-invalid="true" />
          <p class="text-xs text-destructive">
            {{ t('kit.useLowercaseLettersNumbers') }}
          </p>
        </div>
        <div class="space-y-2">
          <Label for="kit-disabled">{{ t('kit.disabled') }}</Label>
          <Input id="kit-disabled" default-value="support-prod" disabled />
        </div>
        <div class="flex flex-col justify-end gap-3">
          <label class="flex items-center gap-2">
            <Checkbox :default-value="true" />
            {{ t('kit.checkbox') }}
          </label>
          <label class="flex items-center gap-2">
            <Switch :default-value="true" />
            {{ t('ui.switch') }}
          </label>
        </div>
      </div>
    </Panel>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric :label="t('ui.runs')" :icon="Activity" value="46.1K" :change="{ text: '8.3%', up: true, good: true, basis: t('kit.basis') }" />
      <Metric :label="t('ui.errorRate')" :icon="TriangleAlert" value="1.8" suffix="%" :change="{ text: '0.4%', up: true, good: false }" />
      <Metric :label="t('ui.p95Latency')" :icon="Timer" value="7.6" suffix="s" />
      <Metric :label="t('ui.agents')" :icon="Bot" value="8" :rows="[{ label: t('status.active'), value: '4', icon: Activity }, { label: t('status.draft'), value: '2', icon: Plus }]" />
    </div>

    <div class="grid items-start gap-4 lg:grid-cols-3">
      <Notice :icon="Bot" :title="t('kit.noAgentsYet')" :detail="t('kit.createOneFromA')">
        <Button size="sm">
          <Plus />
          {{ t('ui.newAgent') }}
        </Button>
      </Notice>
      <Panel :title="t('kit.loading')">
        <div class="grid grid-cols-2 gap-3">
          <Skeleton class="h-20" />
          <Skeleton class="h-20" />
        </div>
        <Skeleton class="h-8" />
        <Skeleton class="h-8 w-2/3" />
      </Panel>
      <div class="space-y-4">
        <Notice :icon="ServerCrash" :title="t('kit.supportProdIsNot')" :detail="t('kit.theLastCheckTimed')">
          <Button variant="outline" size="sm">
            <RefreshCw />
            {{ t('kit.tryAgain') }}
          </Button>
        </Notice>
        <p class="flex items-center gap-2 rounded-xl border px-4 py-3 text-muted-foreground">
          <SearchX class="size-4" />
          {{ t('kit.noConversationsMatchThese') }}
        </p>
      </div>
    </div>
  </Page>
</template>
