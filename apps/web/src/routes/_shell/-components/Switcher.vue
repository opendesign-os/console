<script setup lang="ts">
import { Check, ChevronsUpDown, Plug, Plus, Server } from '@lucide/vue'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@console/shadcn/components/dropdown-menu'
import { Link } from '@tanstack/vue-router'
import { useI18n } from 'vue-i18n'
import Dot from '../../../components/Dot.vue'
import { deployment, deployments } from '../../../samples'

const { t } = useI18n()
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <button type="button" class="flex h-9 w-full items-center gap-2 rounded-lg border bg-card px-2.5 text-left text-[13px] shadow-xs outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:bg-muted/60" :aria-label="t('shell.switcher.title')">
        <Server class="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span class="min-w-0 flex-1 truncate font-mono font-medium">{{ deployment.name }}</span>
        <Dot tone="green" class="size-1.5" />
        <ChevronsUpDown class="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
      </button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" class="w-72">
      <DropdownMenuLabel class="text-xs font-normal text-muted-foreground">
        {{ t('shell.switcher.title') }}
      </DropdownMenuLabel>
      <DropdownMenuItem v-for="item in deployments" :key="item.id" class="gap-2.5 py-2">
        <Dot :tone="item.tone" class="size-2" />
        <span class="grid min-w-0 flex-1 leading-tight">
          <span class="truncate font-mono text-[13px]">{{ item.name }}</span>
          <span class="truncate text-xs text-muted-foreground">{{ t(`env.${item.env}`) }} · {{ item.url }}</span>
        </span>
        <Check v-if="item.current" class="size-4" />
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem as-child>
        <Link to="/deployments">
          <Server />
          {{ t('shell.switcher.all') }}
        </Link>
      </DropdownMenuItem>
      <DropdownMenuItem as-child>
        <Link to="/deployments/new">
          <Plus />
          {{ t('shell.switcher.create') }}
        </Link>
      </DropdownMenuItem>
      <DropdownMenuItem as-child>
        <Link to="/deployments/new">
          <Plug />
          {{ t('shell.switcher.connect') }}
        </Link>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
