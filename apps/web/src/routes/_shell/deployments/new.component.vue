<script setup lang="ts">
import { Box, FolderGit2, Plug, Plus, Search, Trash2 } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Checkbox } from '@console/shadcn/components/checkbox'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@console/shadcn/components/input-group'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Switch } from '@console/shadcn/components/switch'
import { TagsInput, TagsInputInput, TagsInputItem, TagsInputItemDelete, TagsInputItemText } from '@console/shadcn/components/tags-input'
import { Page } from '@console/components'
import { Link } from '@tanstack/vue-router'
import Section from '../../../components/Section.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const sources = [
  { value: 'repo', icon: FolderGit2, checked: true },
  { value: 'image', icon: Box, checked: false },
  { value: 'connect', icon: Plug, checked: false },
]

const plans = [
  { value: 'development', checked: false },
  { value: 'production', checked: true },
]

const repos = [
  { name: 'northwind/support-agents', selected: true },
  { name: 'northwind/sales-copilot', selected: false },
  { name: 'northwind/research-graphs', selected: false },
  { name: 'northwind/ops-batch', selected: false },
]
</script>

<template>
  <Page :title="t('launch.title')" :description="t('launch.description')">
    <div class="rounded-xl border bg-card">
      <Section :title="t('ui.source')" :description="t('launch.whereTheServerCode')">
        <div class="grid gap-3 md:grid-cols-3">
          <label v-for="source in sources" :key="source.value" class="relative flex cursor-pointer flex-col gap-2 rounded-lg border p-3 hover:bg-muted/40 has-checked:border-primary has-checked:bg-primary/5">
            <input type="radio" name="source" :value="source.value" :checked="source.checked" class="peer sr-only">
            <component :is="source.icon" class="size-4" />
            <span class="font-medium">{{ t(`launch.sources.${source.value}.title`) }}</span>
            <span class="text-xs text-muted-foreground">{{ t(`launch.sources.${source.value}.text`) }}</span>
            <span class="absolute top-3 right-3 size-4 rounded-full border peer-checked:border-[5px] peer-checked:border-primary" />
          </label>
        </div>
      </Section>

      <Section :title="t('launch.repository')" :description="t('launch.nameTheDeploymentAnd')">
        <div class="flex flex-col gap-2 sm:flex-row">
          <Select default-value="northwind">
            <SelectTrigger class="w-full sm:w-48">
              <FolderGit2 class="size-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="northwind">
                northwind
              </SelectItem>
              <SelectItem value="mia-chen">
                mia-chen
              </SelectItem>
            </SelectContent>
          </Select>
          <InputGroup class="flex-1">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput default-value="northwind/support-agents" class="font-mono" />
          </InputGroup>
        </div>
        <ul class="divide-y rounded-lg border">
          <li v-for="repo in repos" :key="repo.name" class="flex items-center gap-3 px-3 py-2" :class="repo.selected ? 'bg-muted' : ''">
            <FolderGit2 class="size-4 text-muted-foreground" />
            <span class="flex-1 font-mono text-xs">{{ repo.name }}</span>
            <span class="text-xs text-muted-foreground">{{ t('launch.private') }}</span>
          </li>
        </ul>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2">
            <Label for="new-name">{{ t('ui.name') }} <span class="text-destructive">*</span></Label>
            <Input id="new-name" default-value="support-staging" class="font-mono" />
            <p class="text-xs text-muted-foreground">
              {{ t('launch.becomesSupportStagingAgentos') }}
            </p>
          </div>
          <div class="space-y-2">
            <Label for="new-branch">{{ t('ui.branch') }}</Label>
            <Input id="new-branch" default-value="main" class="font-mono" />
          </div>
        </div>
        <div class="space-y-2">
          <Label for="new-config">{{ t('ui.configFile') }}</Label>
          <Input id="new-config" default-value="zorvex.json" class="font-mono" />
          <p class="text-xs text-muted-foreground">
            {{ t('launch.listsTheGraphsTo') }}
          </p>
        </div>
        <label class="flex items-center gap-2">
          <Checkbox :default-value="true" />
          {{ t('launch.deployAgainAutomaticallyWhen') }}
        </label>
        <div class="space-y-2">
          <Label>{{ t('ui.resourceTags') }}</Label>
          <TagsInput :default-value="['team=support', 'env=staging']">
            <TagsInputItem v-for="tag in ['team=support', 'env=staging']" :key="tag" :value="tag">
              <TagsInputItemText class="font-mono" />
              <TagsInputItemDelete />
            </TagsInputItem>
            <TagsInputInput placeholder="key=value" />
          </TagsInput>
        </div>
      </Section>

      <Section :title="t('ui.deploymentType')" :description="t('launch.productionScalesWithTraffic')">
        <div class="grid gap-3 md:grid-cols-2">
          <label v-for="plan in plans" :key="plan.value" class="relative flex cursor-pointer flex-col gap-1 rounded-lg border p-3 hover:bg-muted/40 has-checked:border-primary has-checked:bg-primary/5">
            <input type="radio" name="plan" :value="plan.value" :checked="plan.checked" class="peer sr-only">
            <span class="font-medium">{{ t(`launch.plans.${plan.value}.title`) }}</span>
            <span class="text-xs text-muted-foreground">{{ t(`launch.plans.${plan.value}.text`) }}</span>
            <span class="pt-1 text-xs">{{ t(`launch.plans.${plan.value}.price`) }}</span>
            <span class="absolute top-3 right-3 size-4 rounded-full border peer-checked:border-[5px] peer-checked:border-primary" />
          </label>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2">
            <Label>{{ t('launch.region') }}</Label>
            <Select default-value="us-east-1">
              <SelectTrigger class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="us-east-1">
                  {{ t('ui.usEastVirginia') }}
                </SelectItem>
                <SelectItem value="eu-west-1">
                  {{ t('ui.euWestIreland') }}
                </SelectItem>
                <SelectItem value="ap-southeast-1">
                  {{ t('launch.asiaPacificSingapore') }}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <label class="flex items-center justify-between gap-3 self-end rounded-lg border p-2.5">
            <span>{{ t('ui.shareablePlaygroundLink') }}</span>
            <Switch />
          </label>
        </div>
      </Section>

      <Section :title="t('ui.environmentVariables')" :description="t('launch.modelKeysAndConnection')">
        <div class="space-y-2">
          <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto] items-center gap-2">
            <Input default-value="ANTHROPIC_API_KEY" class="font-mono text-xs" />
            <Input type="password" default-value="sk-ant-xxxxxxxxxxxx" class="font-mono text-xs" />
            <label class="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Switch :default-value="true" />
              {{ t('ui.secret') }}
            </label>
            <Button variant="ghost" size="icon-sm" :aria-label="t('launch.removeVariable')">
              <Trash2 />
            </Button>
          </div>
          <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto] items-center gap-2">
            <Input default-value="LOG_LEVEL" class="font-mono text-xs" />
            <Input default-value="info" class="font-mono text-xs" />
            <label class="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Switch />
              {{ t('ui.secret') }}
            </label>
            <Button variant="ghost" size="icon-sm" :aria-label="t('launch.removeVariable')">
              <Trash2 />
            </Button>
          </div>
        </div>
        <Button variant="outline" size="sm">
          <Plus />
          {{ t('ui.addVariable') }}
        </Button>
      </Section>

      <div class="flex flex-wrap items-center justify-end gap-3 border-t px-5 py-4">
        <span class="mr-auto text-xs text-muted-foreground">{{ t('launch.firstBuildTakesAbout') }}</span>
        <Button variant="ghost" as-child>
          <Link to="/deployments">
            {{ t('ui.cancel') }}
          </Link>
        </Button>
        <Button>{{ t('launch.createDeployment') }}</Button>
      </div>
    </div>
  </Page>
</template>
