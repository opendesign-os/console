<script setup lang="ts">
import { useLanguage } from '@console/composables'
import { Outlet } from '@tanstack/vue-router'
import { TanStackRouterDevtools } from '@tanstack/vue-router-devtools'

useLanguage()
</script>

<template>
  <Outlet />
  <TanStackRouterDevtools position="bottom-right" />
</template>
