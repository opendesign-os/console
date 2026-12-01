<script setup lang="ts">
import { CreditCard, Download } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Progress } from '@console/shadcn/components/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Page, Panel, Tag } from '@console/components'
import { invoices } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const meters = [
  { key: 'runs', used: '31,040', limit: '50,000', percent: 62 },
  { key: 'minutes', used: '182,400', limit: '250,000', percent: 73 },
  { key: 'retention', used: '18.2 GB', limit: '50 GB', percent: 36 },
  { key: 'seats', used: '5', limit: '10', percent: 50 },
]
</script>

<template>
  <Page :title="t('billing.title')" :description="t('billing.description')">
    <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section class="space-y-4 rounded-xl border bg-card p-5">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p class="text-xs text-muted-foreground">
              {{ t('billing.currentPlan') }}
            </p>
            <p class="text-lg font-semibold">
              {{ t('billing.team') }}
            </p>
            <p class="text-muted-foreground">
              {{ t('billing.x400PerMonthUsage') }}
            </p>
          </div>
          <div class="flex gap-2">
            <Button variant="outline" size="sm">
              {{ t('billing.comparePlans') }}
            </Button>
            <Button size="sm">
              {{ t('billing.upgradeToEnterprise') }}
            </Button>
          </div>
        </div>
        <div class="grid gap-5 border-t pt-4 sm:grid-cols-2">
          <div v-for="meter in meters" :key="meter.key" class="space-y-2">
            <div class="flex items-baseline justify-between gap-2">
              <span class="font-medium">{{ t(`billing.meters.${meter.key}.name`) }}</span>
              <span class="text-xs text-muted-foreground tabular-nums">{{ meter.used }} / {{ meter.limit }}</span>
            </div>
            <Progress :model-value="meter.percent" />
            <p class="text-xs text-muted-foreground">
              {{ t(`billing.meters.${meter.key}.note`) }}
            </p>
          </div>
        </div>
      </section>
      <aside class="space-y-4">
        <section class="space-y-2 rounded-xl border bg-card p-4">
          <p class="text-xs text-muted-foreground">
            {{ t('billing.estimatedThisCycle') }}
          </p>
          <p class="text-2xl font-semibold tabular-nums">
            $1,284.40
          </p>
          <p class="text-xs text-muted-foreground">
            {{ t('billing.x400Plan88440') }}
          </p>
        </section>
        <section class="flex items-center gap-3 rounded-xl border bg-card p-4">
          <CreditCard class="size-5 text-muted-foreground" />
          <div class="min-w-0 flex-1">
            <p>{{ t('billing.visaEnding4417') }}</p>
            <p class="text-xs text-muted-foreground">
              billing@northwind.dev
            </p>
          </div>
          <Button variant="ghost" size="sm">
            {{ t('billing.update') }}
          </Button>
        </section>
      </aside>
    </div>

    <Panel :title="t('billing.invoices')" flush>
      <Table>
        <TableHeader>
          <TableRow class="bg-muted/60 hover:bg-muted/60">
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('billing.invoice') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('billing.period') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('billing.amount') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-24" />
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="invoice in invoices" :key="invoice.id">
            <TableCell class="h-10 first:pl-5 last:pr-5 font-mono text-xs">
              {{ invoice.id }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">{{ invoice.period }}</TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ invoice.amount }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="invoice.tone" dot>{{ t(`status.${invoice.status}`, { date: invoice.due }) }}</Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right">
              <Button variant="ghost" size="xs">
                <Download />
                PDF
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Panel>
  </Page>
</template>
