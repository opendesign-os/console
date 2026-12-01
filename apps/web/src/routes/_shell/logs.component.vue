<script setup lang="ts">
import { ArrowDownToLine, Download, Search } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@console/shadcn/components/input-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Switch } from '@console/shadcn/components/switch'
import { ToggleGroup, ToggleGroupItem } from '@console/shadcn/components/toggle-group'
import { Page } from '@console/components'
import Stream from '../../components/Stream.vue'
import { logs } from '../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <Page :title="t('logs.title')" :description="t('logs.description')">
    <template #actions>
      <Select default-value="r-0412">
        <SelectTrigger size="sm" class="w-48 font-mono">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="r-0412" class="font-mono">
            r-0412 · live
          </SelectItem>
          <SelectItem value="r-0411" class="font-mono">
            r-0411
          </SelectItem>
          <SelectItem value="r-0409" class="font-mono">
            r-0409
          </SelectItem>
        </SelectContent>
      </Select>
      <Button variant="outline" size="sm">
        <Download />
        {{ t('logs.download') }}
      </Button>
    </template>

    <div class="flex flex-wrap items-center gap-2">
      <ToggleGroup type="multiple" :default-value="['INFO', 'WARN', 'ERROR']" variant="outline" size="sm">
        <ToggleGroupItem value="DEBUG" class="px-3 text-xs">
          {{ t('logs.debug') }}
        </ToggleGroupItem>
        <ToggleGroupItem value="INFO" class="px-3 text-xs">
          {{ t('ui.info') }}
        </ToggleGroupItem>
        <ToggleGroupItem value="WARN" class="px-3 text-xs">
          {{ t('logs.warning') }}
        </ToggleGroupItem>
        <ToggleGroupItem value="ERROR" class="px-3 text-xs">
          {{ t('logs.error') }}
        </ToggleGroupItem>
      </ToggleGroup>
      <Select default-value="all">
        <SelectTrigger size="sm" class="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">
            {{ t('logs.allSources') }}
          </SelectItem>
          <SelectItem value="api">
            api
          </SelectItem>
          <SelectItem value="worker">
            workers
          </SelectItem>
          <SelectItem value="scheduler">
            scheduler
          </SelectItem>
          <SelectItem value="queue">
            queue
          </SelectItem>
        </SelectContent>
      </Select>
      <Select default-value="1h">
        <SelectTrigger size="sm" class="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="15m">
            {{ t('logs.last15Minutes') }}
          </SelectItem>
          <SelectItem value="1h">
            {{ t('ui.lastHour') }}
          </SelectItem>
          <SelectItem value="24h">
            {{ t('ui.last24Hours') }}
          </SelectItem>
        </SelectContent>
      </Select>
      <InputGroup class="h-8 w-full sm:w-72">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput :placeholder="t('logs.filterTextRunId')" class="font-mono text-xs" />
      </InputGroup>
      <label class="ml-auto flex items-center gap-2">
        <Switch :default-value="true" />
        {{ t('logs.liveTail') }}
      </label>
    </div>

    <div class="overflow-hidden rounded-xl border bg-card">
      <div class="flex items-center gap-2 border-b px-3 py-2 text-xs text-muted-foreground">
        <span class="relative flex size-2">
          <span class="absolute inline-flex size-full animate-ping rounded-full bg-good opacity-60" />
          <span class="relative inline-flex size-2 rounded-full bg-good" />
        </span>
        {{ t('logs.streamingFrom3Workers') }}
        <span class="ml-auto tabular-nums">{{ t('logs.x12Of48210') }}</span>
      </div>
      <div class="py-2">
        <Stream :lines="logs" />
      </div>
      <div class="flex justify-center border-t py-2">
        <Button variant="ghost" size="sm">
          <ArrowDownToLine />
          {{ t('logs.loadOlderLines') }}
        </Button>
      </div>
    </div>
  </Page>
</template>
