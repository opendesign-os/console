<script setup lang="ts">
defineProps<{
  lines: { time: string, level?: string, source?: string, step?: string, text: string }[]
}>()

const levels: Record<string, string> = {
  INFO: 'text-primary',
  WARN: 'text-orange-700',
  ERROR: 'text-destructive',
  DEBUG: 'text-muted-foreground',
}
</script>

<template>
  <div class="overflow-x-auto font-mono text-xs leading-6">
    <div v-for="(line, index) in lines" :key="index" class="flex min-w-max gap-3 px-5 hover:bg-muted/50" :class="line.level === 'ERROR' ? 'bg-red-50' : ''">
      <span class="w-6 shrink-0 text-right text-muted-foreground/60 select-none">{{ index + 1 }}</span>
      <span class="shrink-0 text-muted-foreground tabular-nums">{{ line.time }}</span>
      <span v-if="line.level" class="w-11 shrink-0 font-medium" :class="levels[line.level]">{{ line.level }}</span>
      <span v-if="line.source" class="w-20 shrink-0 truncate text-muted-foreground">{{ line.source }}</span>
      <span v-if="line.step" class="w-16 shrink-0 text-primary">{{ line.step }}</span>
      <span class="whitespace-pre">{{ line.text }}</span>
    </div>
  </div>
</template>
