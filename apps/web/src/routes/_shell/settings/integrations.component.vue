<script setup lang="ts">
import { Activity, Bell, Bot, Cpu, FolderGit2, MessageCircle, Plus } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Page, Tag } from '@console/components'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const groups = [
  {
    key: 'source',
    items: [
      { key: 'github', name: 'GitHub', icon: FolderGit2, connected: true, detail: 'repositories', count: 4 },
      { key: 'gitlab', name: 'GitLab', icon: FolderGit2, connected: false, detail: '' },
    ],
  },
  {
    key: 'models',
    items: [
      { key: 'anthropic', name: 'Anthropic', icon: Bot, connected: true, detail: 'ending', suffix: '3f9a' },
      { key: 'openai', name: 'OpenAI', icon: Cpu, connected: true, detail: 'ending', suffix: 'b21c' },
    ],
  },
  {
    key: 'alerts',
    items: [
      { key: 'slack', name: 'Slack', icon: MessageCircle, connected: true, detail: 'channel', channel: '#support-oncall' },
      { key: 'pagerduty', name: 'PagerDuty', icon: Bell, connected: false, detail: '' },
      { key: 'opentelemetry', name: 'OpenTelemetry', icon: Activity, connected: false, detail: '' },
    ],
  },
]
</script>

<template>
  <Page :title="t('integrations.title')" :description="t('integrations.description')">
    <section v-for="group in groups" :key="group.key" class="space-y-3">
      <h2 class="text-[15px] font-semibold tracking-tight">
        {{ t(`integrations.groups.${group.key}`) }}
      </h2>
      <div class="grid gap-3 md:grid-cols-2">
        <article v-for="item in group.items" :key="item.name" class="flex items-start gap-3 rounded-xl border bg-card p-4">
          <span class="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted">
            <component :is="item.icon" class="size-4" />
          </span>
          <div class="min-w-0 flex-1 space-y-1">
            <p class="flex items-center gap-2 font-medium">
              {{ item.name }}
              <Tag v-if="item.connected" tone="green" dot>{{ t('integrations.connected') }}</Tag>
            </p>
            <p class="text-xs text-muted-foreground">
              {{ t(`integrations.items.${item.key}`) }}
            </p>
            <p v-if="item.detail" class="font-mono text-xs">
              {{ t(`integrations.details.${item.detail}`, item) }}
            </p>
          </div>
          <Button v-if="item.connected" variant="outline" size="sm">
            {{ t('integrations.manage') }}
          </Button>
          <Button v-else size="sm">
            <Plus />
            {{ t('ui.connect') }}
          </Button>
        </article>
      </div>
    </section>
  </Page>
</template>
