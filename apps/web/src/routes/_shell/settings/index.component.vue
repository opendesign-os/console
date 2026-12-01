<script setup lang="ts">
import { Button } from '@console/shadcn/components/button'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Switch } from '@console/shadcn/components/switch'
import { Page } from '@console/components'
import Copyable from '../../../components/Copyable.vue'
import Section from '../../../components/Section.vue'
import { workspace } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <Page :title="t('general.title')" :description="t('general.description')">
    <div class="rounded-xl border bg-card">
      <Section :title="t('general.workspace')" :description="t('general.shownToMembersAnd')">
        <div class="flex items-center gap-4">
          <span class="flex size-12 items-center justify-center rounded-lg bg-primary font-semibold text-primary-foreground">{{ workspace.initials }}</span>
          <Button variant="outline" size="sm">
            {{ t('general.uploadLogo') }}
          </Button>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2">
            <Label for="ws-name">{{ t('ui.name') }}</Label>
            <Input id="ws-name" :default-value="workspace.name" />
          </div>
          <div class="space-y-2">
            <Label>{{ t('general.workspaceId') }}</Label>
            <Copyable :value="workspace.id" :label="t('general.workspaceId2')" class="h-9 w-full justify-between" />
          </div>
        </div>
      </Section>
      <Section :title="t('general.defaults')" :description="t('general.usedWhenSomeoneCreates')">
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2">
            <Label>{{ t('general.defaultRegion') }}</Label>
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
              </SelectContent>
            </Select>
          </div>
          <div class="space-y-2">
            <Label>{{ t('ui.timeZone') }}</Label>
            <Select default-value="America/New_York">
              <SelectTrigger class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="UTC">
                  UTC
                </SelectItem>
                <SelectItem value="America/New_York">
                  {{ t('ui.americaNewYork') }}
                </SelectItem>
                <SelectItem value="Europe/Berlin">
                  {{ t('ui.europeBerlin') }}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div class="space-y-2">
          <Label for="ws-retention">{{ t('general.keepThreadsAndTraces') }}</Label>
          <Select default-value="90">
            <SelectTrigger id="ws-retention" class="w-full sm:w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30">
                {{ t('general.x30Days') }}
              </SelectItem>
              <SelectItem value="90">
                {{ t('general.x90Days') }}
              </SelectItem>
              <SelectItem value="400">
                {{ t('general.x400Days') }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Section>
      <Section :title="t('general.security')" :description="t('general.appliesToEveryoneWho')">
        <label class="flex items-start justify-between gap-4 rounded-lg border p-3">
          <span>
            <span class="block font-medium">{{ t('general.requireTwoFactorSign') }}</span>
            <span class="block text-xs text-muted-foreground">{{ t('general.x1MemberHasNot') }}</span>
          </span>
          <Switch :default-value="true" />
        </label>
        <label class="flex items-start justify-between gap-4 rounded-lg border p-3">
          <span>
            <span class="block font-medium">{{ t('general.singleSignOn') }}</span>
            <span class="block text-xs text-muted-foreground">{{ t('general.samlOrOidcFrom') }}</span>
          </span>
          <Switch disabled />
        </label>
      </Section>
      <div class="flex justify-end gap-2 border-t px-5 py-4">
        <Button variant="ghost">
          {{ t('ui.discard') }}
        </Button>
        <Button>{{ t('general.saveChanges') }}</Button>
      </div>
    </div>
  </Page>
</template>
