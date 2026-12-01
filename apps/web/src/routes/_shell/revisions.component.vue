<script setup lang="ts">
import { CircleStop, GitBranch, GitCommitVertical, Plus, RotateCcw, ScrollText } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Checkbox } from '@console/shadcn/components/checkbox'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@console/shadcn/components/dialog'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import Stream from '../../components/Stream.vue'
import { build, deployment, revisions } from '../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <Page :title="t('revisions.title')" :description="t('revisions.description')">
    <template #actions>
      <Button variant="outline" size="sm" as-child>
        <Link to="/logs">
          <ScrollText />
          {{ t('revisions.serverLogs') }}
        </Link>
      </Button>
      <Dialog>
        <DialogTrigger as-child>
          <Button size="sm">
            <Plus />
            {{ t('revisions.newRevision') }}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{{ t('revisions.deployANewRevision') }}</DialogTitle>
            <DialogDescription>{{ t('revisions.buildsTheChosenCommit') }}</DialogDescription>
          </DialogHeader>
          <div class="space-y-4">
            <div class="space-y-2">
              <Label for="rev-branch">{{ t('revisions.branchOrCommit') }}</Label>
              <Input id="rev-branch" default-value="main" class="font-mono" />
            </div>
            <div class="space-y-2">
              <Label for="rev-config">{{ t('ui.configFile') }}</Label>
              <Input id="rev-config" default-value="zorvex.json" class="font-mono" />
            </div>
            <label class="flex items-center gap-2">
              <Checkbox />
              {{ t('revisions.rebuildWithoutCachedLayers') }}
            </label>
          </div>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="ghost">
                {{ t('ui.cancel') }}
              </Button>
            </DialogClose>
            <Button>{{ t('revisions.deploy') }}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </template>

    <div class="grid gap-4 rounded-xl border bg-card p-4 sm:grid-cols-2 xl:grid-cols-4">
      <div class="space-y-1">
        <p class="text-xs text-muted-foreground">
          {{ t('revisions.liveRevision') }}
        </p>
        <p class="flex items-center gap-2 font-mono font-medium">
          r-0412
          <Tag tone="green" dot>Live</Tag>
        </p>
      </div>
      <div class="space-y-1">
        <p class="text-xs text-muted-foreground">
          {{ t('ui.source') }}
        </p>
        <p class="flex items-center gap-1.5 font-mono text-xs">
          <GitBranch class="size-3.5" />
          {{ deployment.repo }}@{{ deployment.branch }}
        </p>
      </div>
      <div class="space-y-1">
        <p class="text-xs text-muted-foreground">
          {{ t('revisions.commit') }}
        </p>
        <p class="flex items-center gap-1.5 font-mono text-xs">
          <GitCommitVertical class="size-3.5" />
          a41c9e2 · Route refund questions to billing helper
        </p>
      </div>
      <div class="space-y-1">
        <p class="text-xs text-muted-foreground">
          {{ t('revisions.autoDeploy') }}
        </p>
        <p>
          {{ t('revisions.onPushToMain') }}
        </p>
      </div>
    </div>

    <div class="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow class="bg-muted/60 hover:bg-muted/60">
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('revisions.revision') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-[36%]">
              {{ t('revisions.commit') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.author') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('revisions.created') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('revisions.buildTime') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-28" />
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="revision in revisions" :key="revision.id" :data-state="revision.live ? 'selected' : undefined">
            <TableCell class="h-10 first:pl-5 last:pr-5 font-mono text-xs font-medium">
              {{ revision.id }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <span class="block truncate">{{ revision.message }}</span>
              <span class="block font-mono text-xs text-muted-foreground">{{ revision.commit }} · {{ revision.branch }}</span>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="revision.tone" dot>{{ t(`status.${revision.status}`) }}</Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">{{ revision.author }}</TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
              {{ revision.created }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ revision.duration }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right">
              <Button v-if="revision.rollback" variant="ghost" size="xs">
                <RotateCcw />
                {{ t('revisions.rollBack') }}
              </Button>
              <Button v-else-if="revision.interrupt" variant="ghost" size="xs">
                <CircleStop />
                {{ t('revisions.interrupt') }}
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <section class="overflow-hidden rounded-xl border bg-card">
      <Tabs default-value="build" class="gap-0">
        <div class="flex flex-wrap items-center gap-3 border-b px-4 py-2">
          <span class="font-mono font-medium">r-0412</span>
          <TabsList class="h-8">
            <TabsTrigger value="build" class="px-3">
              {{ t('revisions.buildLog') }}
            </TabsTrigger>
            <TabsTrigger value="server" class="px-3">
              {{ t('revisions.serverLog') }}
            </TabsTrigger>
          </TabsList>
          <span class="ml-auto text-xs text-muted-foreground">{{ t('revisions.builtIn3m12s') }}</span>
          <Select default-value="7d">
            <SelectTrigger size="sm" class="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">
                {{ t('ui.lastHour') }}
              </SelectItem>
              <SelectItem value="24h">
                {{ t('ui.last24Hours') }}
              </SelectItem>
              <SelectItem value="7d">
                {{ t('ui.last7Days') }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <TabsContent value="build" class="py-2">
          <Stream :lines="build" />
        </TabsContent>
        <TabsContent value="server" class="px-4 py-6 text-muted-foreground">
          {{ t('revisions.serverOutputForThis') }}
          <Link to="/logs" class="text-primary hover:underline">
            {{ t('ui.logs') }}
          </Link>.
        </TabsContent>
      </Tabs>
    </section>
  </Page>
</template>
