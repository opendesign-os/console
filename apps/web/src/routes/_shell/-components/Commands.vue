<script setup lang="ts">
import { Bot } from '@lucide/vue'
import { CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@console/shadcn/components/command'
import { useNavigate } from '@tanstack/vue-router'
import { useI18n } from 'vue-i18n'
import { agents } from '../../../samples'
import { useActions, useAreas } from './menu'

const emit = defineEmits<{ done: [] }>()

const { t } = useI18n()
const navigate = useNavigate()
const areas = useAreas()
const actions = useActions()

function go(link: object) {
  emit('done')
  void navigate(link as Parameters<typeof navigate>[0])
}
</script>

<template>
  <CommandInput :placeholder="t('shell.palette')" />
  <CommandList>
    <CommandEmpty>
      {{ t('shell.nothing') }}
    </CommandEmpty>
    <CommandGroup v-for="area in areas" :key="area.key" :heading="area.label">
      <template v-for="section in area.sections" :key="section.key">
        <CommandItem v-for="entry in section.entries" :key="entry.key" :value="`${area.key} ${entry.key} ${entry.label}`" @select="go(entry.link)">
          <component :is="entry.icon" />
          {{ entry.label }}
        </CommandItem>
      </template>
    </CommandGroup>
    <CommandGroup :heading="t('shell.agents')">
      <CommandItem v-for="agent in agents" :key="agent.id" :value="agent.name" @select="go({ to: '/agents/$agent', params: { agent: agent.id } })">
        <Bot />
        {{ agent.name }}
      </CommandItem>
    </CommandGroup>
    <CommandGroup :heading="t('shell.quick')">
      <CommandItem v-for="item in actions" :key="item.key" :value="`quick ${item.key} ${item.label}`" @select="go(item.link)">
        <component :is="item.icon" />
        {{ item.label }}
      </CommandItem>
    </CommandGroup>
  </CommandList>
</template>
