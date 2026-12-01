<script setup lang="ts">
import { useI18n } from 'vue-i18n'

defineProps<{
  active?: string
}>()

const { t } = useI18n()

const boxes = [
  { id: 'load_context', x: 105, y: 78 },
  { id: 'call_model', x: 105, y: 158 },
  { id: 'tools', x: 15, y: 248 },
  { id: 'human_review', x: 195, y: 248 },
]
</script>

<template>
  <svg viewBox="0 0 360 430" class="h-full w-full font-mono text-[11px]" role="img" :aria-label="t('graph.label', { graph: 'support_hitl', nodes: 'start, load_context, call_model, tools, human_review, end' })">
    <defs>
      <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L8,4 L0,8 z" class="fill-muted-foreground" />
      </marker>
    </defs>
    <g class="fill-none stroke-muted-foreground/70" stroke-width="1.25">
      <path d="M180,40 L180,76" marker-end="url(#arrow)" />
      <path d="M180,112 L180,156" marker-end="url(#arrow)" />
      <path d="M150,192 C120,214 100,224 95,246" stroke-dasharray="4 3" marker-end="url(#arrow)" />
      <path d="M40,248 C20,205 55,175 103,175" marker-end="url(#arrow)" />
      <path d="M210,192 C240,214 260,224 265,246" stroke-dasharray="4 3" marker-end="url(#arrow)" />
      <path d="M195,265 L167,265" marker-end="url(#arrow)" />
      <path d="M180,192 L180,386" stroke-dasharray="4 3" marker-end="url(#arrow)" />
    </g>
    <circle cx="180" cy="30" r="10" class="fill-muted stroke-border" />
    <text x="196" y="34" class="fill-muted-foreground">start</text>
    <g v-for="box in boxes" :key="box.id">
      <rect
        :x="box.x"
        :y="box.y"
        width="150"
        height="34"
        rx="6"
        :class="active === box.id ? 'fill-primary/10 stroke-primary' : 'fill-card stroke-border'"
        stroke-width="1.25"
      />
      <text :x="box.x + 75" :y="box.y + 21" text-anchor="middle" :class="active === box.id ? 'fill-primary' : 'fill-foreground'">{{ box.id }}</text>
    </g>
    <circle cx="180" cy="400" r="10" class="fill-muted stroke-border" />
    <text x="196" y="404" class="fill-muted-foreground">end</text>
  </svg>
</template>
