<script setup lang="ts">
import type { Tone } from '@console/components'
import { dots } from '../display'

defineProps<{ tone: Tone }>()
</script>

<template>
  <span class="shrink-0 rounded-full" :class="dots[tone]" aria-hidden="true" />
</template>
