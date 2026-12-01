<script setup lang="ts">
import { ArrowLeftRight, Bot, Columns3, EllipsisVertical, Globe, Info, Laptop, LayoutGrid, List, Plug, Plus, Search, Timer } from '@lucide/vue'
import { Badge } from '@console/shadcn/components/badge'
import { Button } from '@console/shadcn/components/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@console/shadcn/components/dialog'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@console/shadcn/components/input-group'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Page, Tag } from '@console/components'
import { Link } from '@tanstack/vue-router'
import { deployments } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <Page :title="t('deployments.title')" :description="t('deployments.description')">
    <template #actions>
      <Dialog>
        <DialogTrigger as-child>
          <Button variant="outline" size="sm">
            <Plug />
            {{ t('deployments.connectAServer') }}
          </Button>
        </DialogTrigger>
        <DialogContent class="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{{ t('deployments.connectARunningServer') }}</DialogTitle>
            <DialogDescription>{{ t('deployments.pointTheConsoleAt') }}</DialogDescription>
          </DialogHeader>
          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-3">
              <label class="flex cursor-pointer items-start gap-3 rounded-lg border p-3 has-checked:border-primary has-checked:bg-primary/5">
                <input type="radio" name="where" value="local" checked class="sr-only">
                <Laptop class="mt-0.5 size-4" />
                <span>
                  <span class="block font-medium">{{ t('deployments.thisMachine') }}</span>
                  <span class="block text-xs text-muted-foreground">{{ t('deployments.localhostForDevelopment') }}</span>
                </span>
              </label>
              <label class="flex cursor-pointer items-start gap-3 rounded-lg border p-3 has-checked:border-primary has-checked:bg-primary/5">
                <input type="radio" name="where" value="remote" class="sr-only">
                <Globe class="mt-0.5 size-4" />
                <span>
                  <span class="block font-medium">{{ t('deployments.remote') }}</span>
                  <span class="block text-xs text-muted-foreground">{{ t('deployments.yourCloudOrData') }}</span>
                </span>
              </label>
            </div>
            <div class="space-y-2">
              <Label for="connect-url">{{ t('deployments.endpoint') }}</Label>
              <Input id="connect-url" default-value="http://127.0.0.1:2026" class="font-mono" />
              <p class="text-xs text-muted-foreground">
                {{ t('deployments.theConsoleChecksOk') }}
              </p>
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="space-y-2">
                <Label for="connect-name">{{ t('ui.name') }}</Label>
                <Input id="connect-name" placeholder="local" class="font-mono" />
              </div>
              <div class="space-y-2">
                <Label for="connect-tags">{{ t('ui.tags') }}</Label>
                <Input id="connect-tags" :placeholder="t('deployments.devLaptop')" />
              </div>
            </div>
            <div class="space-y-2">
              <Label for="connect-key">{{ t('deployments.apiKey') }} <span class="font-normal text-muted-foreground">{{ t('deployments.optional') }}</span></Label>
              <Input id="connect-key" type="password" :placeholder="t('deployments.onlyIfTheServer')" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="ghost">
                {{ t('ui.cancel') }}
              </Button>
            </DialogClose>
            <Button>{{ t('ui.connect') }}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Button size="sm" as-child>
        <Link to="/deployments/new">
          <Plus />
          {{ t('ui.newDeployment') }}
        </Link>
      </Button>
    </template>

    <Tabs default-value="table" class="gap-4">
      <div class="flex flex-wrap items-center gap-2">
        <InputGroup class="h-8 w-full sm:w-64">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput :placeholder="t('deployments.searchByNameOr')" />
        </InputGroup>
        <Select default-value="all">
          <SelectTrigger size="sm" class="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              {{ t('deployments.allEnvironments') }}
            </SelectItem>
            <SelectItem value="production">
              {{ t('ui.production') }}
            </SelectItem>
            <SelectItem value="development">
              {{ t('deployments.development') }}
            </SelectItem>
            <SelectItem value="self-hosted">
              {{ t('deployments.selfHosted') }}
            </SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm">
          <Columns3 />
          {{ t('ui.columns') }}
        </Button>
        <span class="hidden items-center gap-1 text-xs text-muted-foreground lg:inline-flex">
          <Info class="size-3.5" />
          {{ t('ui.metricsCoverTheLast') }}
        </span>
        <TabsList class="ml-auto h-8">
          <TabsTrigger value="table" class="px-2" :aria-label="t('deployments.tableView')">
            <List />
          </TabsTrigger>
          <TabsTrigger value="cards" class="px-2" :aria-label="t('deployments.cardView')">
            <LayoutGrid />
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="table" class="overflow-hidden rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow class="bg-muted/60 hover:bg-muted/60">
              <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">
                {{ t('ui.deployment') }} <span class="ml-1 rounded bg-muted px-1.5 py-0.5 text-foreground tabular-nums">6</span>
              </TableHead>
              <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
              <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('deployments.environment') }}</TableHead>
              <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.source') }}</TableHead>
              <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
                {{ t('ui.agents') }}
              </TableHead>
              <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
                {{ t('ui.runs') }}
              </TableHead>
              <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.errorRate') }}</TableHead>
              <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">p50</TableHead>
              <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.updated') }}</TableHead>
              <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-24" />
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="item in deployments" :key="item.id">
              <TableCell class="h-10 first:pl-5 last:pr-5">
                <Link to="/" class="block hover:underline">
                  <span class="block font-mono text-[13px] font-medium">{{ item.name }}</span>
                  <span class="block font-mono text-xs text-muted-foreground">{{ item.url }}</span>
                </Link>
              </TableCell>
              <TableCell class="h-10 first:pl-5 last:pr-5">
                <Tag :tone="item.tone" dot>{{ t(`status.${item.status}`) }}</Tag>
              </TableCell>
              <TableCell class="h-10 first:pl-5 last:pr-5">
                <Badge variant="outline" class="font-normal">
                  {{ t(`env.${item.env}`) }}
                </Badge>
              </TableCell>
              <TableCell class="h-10 first:pl-5 last:pr-5">
                <span class="block font-mono text-xs">{{ item.selfHosted ? t('deployments.connected') : item.source }}</span>
                <span class="block font-mono text-xs text-muted-foreground">{{ item.ref }} · {{ item.revision }}</span>
              </TableCell>
              <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
                {{ item.agents }}
              </TableCell>
              <TableCell class="h-10 first:pl-5 last:pr-5 text-right">
                <Tag>{{ item.runs }}</Tag>
              </TableCell>
              <TableCell class="h-10 first:pl-5 last:pr-5">
                <Tag :tone="item.errorTone">
                  {{ item.errorRate }}
                </Tag>
              </TableCell>
              <TableCell class="h-10 first:pl-5 last:pr-5">
                <Tag :tone="item.p50Tone">
                  <Timer />
                  {{ item.p50 }}
                </Tag>
              </TableCell>
              <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
                {{ item.updated }}
              </TableCell>
              <TableCell class="h-10 first:pl-5 last:pr-5 text-right">
                <span v-if="item.current" class="text-xs text-muted-foreground">{{ t('ui.current') }}</span>
                <Button v-else variant="ghost" size="xs">
                  <ArrowLeftRight />
                  {{ t('ui.switch') }}
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TabsContent>

      <TabsContent value="cards" class="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <article v-for="item in deployments" :key="item.id" class="flex flex-col rounded-xl border bg-card">
          <div class="flex items-start gap-3 p-4">
            <span class="flex size-8 shrink-0 items-center justify-center rounded-md border bg-muted">
              <Laptop v-if="item.selfHosted" class="size-4" />
              <Globe v-else class="size-4" />
            </span>
            <div class="min-w-0 flex-1">
              <p class="truncate font-mono font-medium">
                {{ item.name }}
              </p>
              <p class="truncate font-mono text-xs text-muted-foreground">
                {{ item.url }}
              </p>
            </div>
            <Tag :tone="item.tone" dot>{{ t(`status.${item.status}`) }}</Tag>
          </div>
          <div class="flex flex-wrap gap-2 px-4 pb-4">
            <Badge variant="outline" class="font-normal">
              {{ t(`env.${item.env}`) }}
            </Badge>
            <Badge variant="secondary" class="gap-1 font-normal">
              <Bot />
              {{ t('deployments.agentCount', item.agents) }}
            </Badge>
            <Badge variant="secondary" class="font-normal">
              {{ t('deployments.runCount', { count: item.runs }) }}
            </Badge>
          </div>
          <div class="mt-auto flex items-center gap-2 border-t px-4 py-2.5">
            <Button variant="ghost" size="xs" as-child>
              <Link to="/configuration">
                {{ t('ui.configure') }}
              </Link>
            </Button>
            <Button variant="ghost" size="icon-xs" :aria-label="t('deployments.moreActionsFor', { name: item.name })">
              <EllipsisVertical />
            </Button>
            <span v-if="item.current" class="ml-auto text-xs text-muted-foreground">{{ t('deployments.currentDeployment') }}</span>
            <Button v-else variant="outline" size="xs" class="ml-auto">
              {{ t('deployments.switchTo') }}
            </Button>
          </div>
        </article>
      </TabsContent>
    </Tabs>
  </Page>
</template>
