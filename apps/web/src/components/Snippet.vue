<script setup lang="ts">
import { Copy } from '@lucide/vue'
import { useI18n } from 'vue-i18n'

defineProps<{
  code: string
  title?: string
}>()

const { t } = useI18n()
</script>

<template>
  <figure class="overflow-hidden rounded-lg border bg-muted/40">
    <figcaption v-if="title" class="flex h-9 items-center justify-between border-b px-3 text-xs text-muted-foreground">
      <span class="font-mono">{{ title }}</span>
      <button type="button" class="flex items-center gap-1 rounded px-1.5 py-1 hover:bg-accent hover:text-foreground" :aria-label="t('copy.code')">
        <Copy class="size-3" />
        {{ t('copy.label') }}
      </button>
    </figcaption>
    <pre class="overflow-x-auto p-3 font-mono text-xs leading-5"><code>{{ code }}</code></pre>
  </figure>
</template>
