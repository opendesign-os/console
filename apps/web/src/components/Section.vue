<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <section class="grid gap-x-10 gap-y-4 border-b px-5 py-6 last:border-b-0 lg:grid-cols-[15rem_minmax(0,1fr)]">
    <div class="space-y-1">
      <h2 class="text-[15px] font-semibold tracking-tight">
        {{ title }}
      </h2>
      <p v-if="description" class="text-muted-foreground">
        {{ description }}
      </p>
    </div>
    <div class="min-w-0 space-y-5">
      <slot />
    </div>
  </section>
</template>
