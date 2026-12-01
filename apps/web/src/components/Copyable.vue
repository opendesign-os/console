<script setup lang="ts">
import { Copy } from '@lucide/vue'
import { useI18n } from 'vue-i18n'

defineProps<{
  value: string
  label?: string
}>()

const { t } = useI18n()
</script>

<template>
  <span class="inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-md border bg-muted/50 py-0.5 pr-0.5 pl-2 font-mono text-xs">
    <span class="truncate">{{ value }}</span>
    <button type="button" class="flex size-5 shrink-0 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-foreground" :aria-label="t('copy.value', { label: label ?? t('copy.fallback') })">
      <Copy class="size-3" />
    </button>
  </span>
</template>
