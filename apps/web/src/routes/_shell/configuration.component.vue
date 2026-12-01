<script setup lang="ts">
import { Eye, FolderGit2, Plus, Trash2 } from '@lucide/vue'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@console/shadcn/components/alert-dialog'
import { Badge } from '@console/shadcn/components/badge'
import { Button } from '@console/shadcn/components/button'
import { Checkbox } from '@console/shadcn/components/checkbox'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Switch } from '@console/shadcn/components/switch'
import { Page } from '@console/components'
import Copyable from '../../components/Copyable.vue'
import Section from '../../components/Section.vue'
import { deployment, variables } from '../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <Page :title="t('configuration.title')" :description="t('configuration.description')">
    <div class="rounded-xl border bg-card">
      <Section :title="t('ui.general')" :description="t('configuration.theNameIsPart')">
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2">
            <Label>{{ t('ui.name') }}</Label>
            <Input :default-value="deployment.name" disabled class="font-mono" />
          </div>
          <div class="space-y-2">
            <Label for="cfg-tags">{{ t('ui.resourceTags') }}</Label>
            <Input id="cfg-tags" default-value="team=support, cost-center=cx" class="font-mono" />
          </div>
        </div>
        <div class="space-y-1.5">
          <p class="font-medium">
            {{ t('ui.apiUrl') }}
          </p>
          <Copyable :value="deployment.url" :label="t('ui.apiUrl')" />
        </div>
      </Section>

      <Section :title="t('ui.source')" :description="t('configuration.revisionsBuildFromThis')">
        <div class="flex flex-wrap items-center gap-3 rounded-lg border p-3">
          <FolderGit2 class="size-5" />
          <div class="min-w-0 flex-1">
            <p class="font-mono">
              {{ deployment.repo }}
            </p>
            <p class="text-xs text-muted-foreground">
              {{ t('configuration.connectedThroughTheNorthwind') }}
            </p>
          </div>
          <Button variant="outline" size="sm">
            {{ t('ui.change') }}
          </Button>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2">
            <Label for="cfg-branch">{{ t('ui.branch') }}</Label>
            <Input id="cfg-branch" :default-value="deployment.branch" class="font-mono" />
          </div>
          <div class="space-y-2">
            <Label for="cfg-file">{{ t('ui.configFile') }}</Label>
            <Input id="cfg-file" :default-value="deployment.config" class="font-mono" />
          </div>
        </div>
        <label class="flex items-center gap-2">
          <Checkbox :default-value="true" />
          {{ t('configuration.deployANewRevision', { branch: deployment.branch }) }}
        </label>
      </Section>

      <Section :title="t('configuration.previewDeployments')" :description="t('configuration.eachPullRequestGets')">
        <label class="flex items-start justify-between gap-4 rounded-lg border p-3">
          <span>
            <span class="block font-medium">{{ t('configuration.createPreviewsForPull') }}</span>
            <span class="block text-xs text-muted-foreground">{{ t('configuration.previewsAreRemovedWhen') }}</span>
          </span>
          <Switch :default-value="true" />
        </label>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2">
            <Label for="cfg-base">{{ t('configuration.baseBranch') }}</Label>
            <Input id="cfg-base" default-value="main" class="font-mono" />
          </div>
          <div class="space-y-2">
            <Label>{{ t('configuration.buildPreviewsFor') }}</Label>
            <Select default-value="labeled">
              <SelectTrigger class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="every">
                  {{ t('configuration.everyPullRequest') }}
                </SelectItem>
                <SelectItem value="labeled">
                  {{ t('configuration.pullRequestsWithA') }}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div class="space-y-2">
            <Label for="cfg-label">{{ t('configuration.label') }}</Label>
            <Input id="cfg-label" default-value="preview" class="font-mono" />
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-2">
              <Label for="cfg-idle">{{ t('configuration.idleHours') }}</Label>
              <Input id="cfg-idle" default-value="24" />
            </div>
            <div class="space-y-2">
              <Label for="cfg-limit">{{ t('configuration.atMost') }}</Label>
              <Input id="cfg-limit" default-value="5" />
            </div>
          </div>
        </div>
      </Section>

      <Section :title="t('configuration.runtime')" :description="t('configuration.productionScalesBetweenThe')">
        <div class="space-y-2">
          <Label>{{ t('ui.deploymentType') }}</Label>
          <Select default-value="production">
            <SelectTrigger class="h-auto w-full py-2 text-left">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="development">
                {{ t('configuration.development1Worker1') }}
              </SelectItem>
              <SelectItem value="production">
                {{ t('configuration.productionAutoscalingWorkersDaily') }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          <div class="space-y-2">
            <Label for="cfg-min">{{ t('configuration.minWorkers') }}</Label>
            <Input id="cfg-min" default-value="2" />
          </div>
          <div class="space-y-2">
            <Label for="cfg-max">{{ t('configuration.maxWorkers') }}</Label>
            <Input id="cfg-max" default-value="8" />
          </div>
          <div class="space-y-2">
            <Label for="cfg-jobs">{{ t('configuration.jobsPerWorker') }}</Label>
            <Input id="cfg-jobs" default-value="12" />
          </div>
        </div>
      </Section>

      <Section :title="t('ui.environmentVariables')" :description="t('configuration.secretsAreEncryptedAnd')">
        <div class="overflow-hidden rounded-lg border">
          <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_5rem_2.25rem] gap-2 border-b bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
            <span>{{ t('ui.key') }}</span><span>{{ t('configuration.value') }}</span><span>{{ t('ui.secret') }}</span><span />
          </div>
          <div v-for="item in variables" :key="item.key" class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_5rem_2.25rem] items-center gap-2 border-b px-3 py-2 last:border-b-0">
            <Input :default-value="item.key" class="h-8 font-mono text-xs" />
            <div class="flex items-center gap-1">
              <Input :default-value="item.value" class="h-8 font-mono text-xs" :disabled="item.secret" />
              <Button v-if="item.secret" variant="ghost" size="icon-xs" :aria-label="t('configuration.replaceSecret')">
                <Eye />
              </Button>
            </div>
            <Switch :default-value="item.secret" :aria-label="t('configuration.isSecret', { key: item.key })" />
            <Button variant="ghost" size="icon-xs" :aria-label="t('configuration.remove', { key: item.key })">
              <Trash2 />
            </Button>
          </div>
        </div>
        <div class="flex gap-2">
          <Button variant="outline" size="sm">
            <Plus />
            {{ t('ui.addVariable') }}
          </Button>
          <Button variant="ghost" size="sm">
            {{ t('configuration.importEnv') }}
          </Button>
        </div>
      </Section>

      <Section :title="t('ui.access')" :description="t('configuration.whoCanCallThis')">
        <label class="flex items-start justify-between gap-4 rounded-lg border p-3">
          <span>
            <span class="block font-medium">{{ t('configuration.requireAnApiKey') }}</span>
            <span class="block text-xs text-muted-foreground">{{ t('configuration.requestsWithoutXApi') }}</span>
          </span>
          <Switch :default-value="true" />
        </label>
        <label class="flex items-start justify-between gap-4 rounded-lg border p-3">
          <span>
            <span class="block font-medium">{{ t('ui.shareablePlaygroundLink') }}</span>
            <span class="block text-xs text-muted-foreground">{{ t('configuration.anyoneInTheWorkspace') }}</span>
          </span>
          <Switch />
        </label>
        <div class="space-y-2">
          <Label for="cfg-domain">{{ t('configuration.customDomain') }}</Label>
          <div class="flex gap-2">
            <Input id="cfg-domain" default-value="agents.northwind.dev" class="font-mono" />
            <Badge variant="outline" class="h-9 shrink-0 gap-1.5 px-3 font-normal text-good">
              {{ t('configuration.verified') }}
            </Badge>
          </div>
        </div>
      </Section>

      <Section :title="t('configuration.dangerZone')" :description="t('configuration.deletingRemovesWorkersThe')">
        <div class="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive/30 p-3">
          <span>
            {{ t('ui.delete') }} <span class="font-mono">{{ deployment.name }}</span> {{ t('configuration.andEverythingItStores') }}
          </span>
          <AlertDialog>
            <AlertDialogTrigger as-child>
              <Button variant="destructive" size="sm">
                <Trash2 />
                {{ t('configuration.deleteDeployment') }}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{{ t('configuration.deleteSupportProd') }}</AlertDialogTitle>
                <AlertDialogDescription>
                  {{ t('configuration.x8Agents18412') }}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <Input placeholder="support-prod" class="font-mono" />
              <AlertDialogFooter>
                <AlertDialogCancel>{{ t('ui.cancel') }}</AlertDialogCancel>
                <AlertDialogAction class="bg-destructive text-white hover:bg-destructive/90">
                  {{ t('configuration.deleteForever') }}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Section>

      <div class="flex justify-end gap-2 border-t px-5 py-4">
        <Button variant="ghost">
          {{ t('configuration.discardChanges') }}
        </Button>
        <Button>{{ t('configuration.saveAndRedeploy') }}</Button>
      </div>
    </div>
  </Page>
</template>
