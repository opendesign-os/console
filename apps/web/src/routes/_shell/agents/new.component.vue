<script setup lang="ts">
import { Workflow } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Checkbox } from '@console/shadcn/components/checkbox'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Switch } from '@console/shadcn/components/switch'
import { TagsInput, TagsInputInput, TagsInputItem, TagsInputItemDelete, TagsInputItemText } from '@console/shadcn/components/tags-input'
import { Textarea } from '@console/shadcn/components/textarea'
import { Page } from '@console/components'
import { Link } from '@tanstack/vue-router'
import Section from '../../../components/Section.vue'
import { graphs, models, tools } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <Page :title="t('create.title')" :description="t('create.description')">
    <div class="rounded-xl border bg-card">
      <Section :title="t('create.startFromAGraph')" :description="t('create.graphsComeFromZorvex')">
        <div class="grid gap-3 sm:grid-cols-2">
          <label v-for="graph in graphs" :key="graph.id" class="relative flex cursor-pointer gap-3 rounded-lg border p-3 hover:bg-muted/40 has-checked:border-primary has-checked:bg-primary/5">
            <input type="radio" name="graph" :value="graph.id" :checked="graph.selected" class="peer sr-only">
            <span class="flex size-8 shrink-0 items-center justify-center rounded-md border bg-muted">
              <Workflow class="size-4" />
            </span>
            <span class="min-w-0 space-y-0.5">
              <span class="block font-mono font-medium">{{ graph.id }}</span>
              <span class="block text-xs text-muted-foreground">{{ graph.description }}</span>
              <span class="block truncate font-mono text-xs text-muted-foreground">{{ graph.file }}</span>
            </span>
            <span class="absolute top-3 right-3 size-4 rounded-full border peer-checked:border-[5px] peer-checked:border-primary" />
          </label>
        </div>
      </Section>

      <Section :title="t('ui.identity')" :description="t('create.useANamePeople')">
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2">
            <Label for="agent-name">{{ t('ui.name') }}</Label>
            <Input id="agent-name" :placeholder="t('create.refundSpecialist')" />
          </div>
          <div class="space-y-2">
            <Label for="agent-id">{{ t('create.agentId') }}</Label>
            <Input id="agent-id" placeholder="refund-specialist" class="font-mono" />
          </div>
        </div>
        <div class="space-y-2">
          <Label for="agent-description">{{ t('ui.description') }}</Label>
          <Textarea id="agent-description" :placeholder="t('create.whatItHandlesAnd')" />
        </div>
        <div class="space-y-2">
          <Label>{{ t('ui.tags') }}</Label>
          <TagsInput :default-value="['support', 'billing']">
            <TagsInputItem v-for="tag in ['support', 'billing']" :key="tag" :value="tag">
              <TagsInputItemText />
              <TagsInputItemDelete />
            </TagsInputItem>
            <TagsInputInput :placeholder="t('create.addTag')" />
          </TagsInput>
        </div>
      </Section>

      <Section :title="t('create.modelAndInstructions')" :description="t('create.fieldsComeFromThe')">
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
            <Label for="agent-temperature">{{ t('ui.temperature') }}</Label>
            <Input id="agent-temperature" default-value="0.3" />
          </div>
        </div>
        <div class="space-y-2">
          <Label for="agent-prompt">{{ t('ui.systemPrompt') }}</Label>
          <Textarea id="agent-prompt" class="min-h-32 font-mono text-xs" :placeholder="t('create.youHandleRefundRequests')" />
        </div>
      </Section>

      <Section :title="t('ui.tools')" :description="t('create.pickWhichOfThe')">
        <div class="grid gap-2 sm:grid-cols-2">
          <label v-for="tool in tools" :key="tool.name" class="flex items-start gap-3 rounded-lg border p-3">
            <Checkbox :default-value="tool.enabled" class="mt-0.5" />
            <span class="min-w-0">
              <span class="block font-mono text-xs">{{ tool.name }}</span>
              <span class="block text-xs text-muted-foreground">{{ tool.description }}</span>
            </span>
          </label>
        </div>
        <label class="flex items-center justify-between gap-3 rounded-lg border p-3">
          <span>
            <span class="block font-medium">{{ t('create.startAsADraft') }}</span>
            <span class="block text-xs text-muted-foreground">{{ t('create.draftsWorkInThe') }}</span>
          </span>
          <Switch :default-value="true" />
        </label>
      </Section>

      <div class="flex justify-end gap-2 border-t px-5 py-4">
        <Button variant="ghost" as-child>
          <Link to="/agents">
            {{ t('ui.cancel') }}
          </Link>
        </Button>
        <Button>{{ t('create.createAgent') }}</Button>
      </div>
    </div>
  </Page>
</template>
