<script setup lang="ts">
import { Copy, EllipsisVertical, Plus, TriangleAlert } from '@lucide/vue'
import { Badge } from '@console/shadcn/components/badge'
import { Button } from '@console/shadcn/components/button'
import { Checkbox } from '@console/shadcn/components/checkbox'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@console/shadcn/components/dialog'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Page } from '@console/components'
import { deployments, keys } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const scopes = [
  { key: 'runs', on: true },
  { key: 'read', on: false },
  { key: 'manage', on: false },
  { key: 'deploy', on: false },
]
</script>

<template>
  <Page :title="t('keys.title')" :description="t('keys.description')">
    <template #actions>
      <Dialog>
        <DialogTrigger as-child>
          <Button size="sm">
            <Plus />
            {{ t('keys.createKey') }}
          </Button>
        </DialogTrigger>
        <DialogContent class="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{{ t('keys.createAnApiKey') }}</DialogTitle>
            <DialogDescription>{{ t('keys.giveItOnlyThe') }}</DialogDescription>
          </DialogHeader>
          <div class="space-y-4">
            <div class="space-y-2">
              <Label for="key-name">{{ t('ui.name') }}</Label>
              <Input id="key-name" :placeholder="t('keys.helpWidget')" />
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="space-y-2">
                <Label>{{ t('ui.deployment') }}</Label>
                <Select default-value="all">
                  <SelectTrigger class="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      {{ t('keys.allDeployments') }}
                    </SelectItem>
                    <SelectItem v-for="item in deployments" :key="item.id" :value="item.id" class="font-mono">
                      {{ item.name }}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div class="space-y-2">
                <Label>{{ t('keys.expires') }}</Label>
                <Select default-value="90">
                  <SelectTrigger class="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">
                      {{ t('keys.in30Days') }}
                    </SelectItem>
                    <SelectItem value="90">
                      {{ t('keys.in90Days') }}
                    </SelectItem>
                    <SelectItem value="never">
                      {{ t('ui.never') }}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <fieldset class="space-y-2">
              <legend class="mb-2 font-medium">
                {{ t('keys.scope') }}
              </legend>
              <label v-for="scope in scopes" :key="scope.key" class="flex items-center gap-2">
                <Checkbox :default-value="scope.on" />
                {{ t(`keys.access.${scope.key}`) }}
              </label>
            </fieldset>
            <div class="space-y-2 rounded-lg border border-orange-200 bg-orange-50 p-3">
              <p class="flex items-center gap-2 font-medium">
                <TriangleAlert class="size-4 text-orange-700" />
                {{ t('keys.copyItNow') }}
              </p>
              <div class="flex items-center gap-2 font-mono text-xs">
                <span class="truncate">aos_live_q81M··························</span>
                <Button variant="outline" size="icon-xs" :aria-label="t('keys.copyKey')">
                  <Copy />
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="ghost">
                {{ t('ui.cancel') }}
              </Button>
            </DialogClose>
            <Button>{{ t('keys.createKey') }}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </template>

    <div class="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow class="bg-muted/60 hover:bg-muted/60">
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.name') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('keys.key') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('keys.scope') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('keys.owner') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('keys.lastUsed') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('keys.expires') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="key in keys" :key="key.prefix">
            <TableCell class="h-10 first:pl-5 last:pr-5 font-medium">
              {{ key.name }}
              <span class="block text-xs font-normal text-muted-foreground">{{ t('keys.created', { date: key.created }) }}</span>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 font-mono text-xs">
              {{ key.prefix }}…
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Badge variant="outline" class="font-normal">
                {{ t(`keys.scopes.${key.scope}`, { target: key.target }) }}
              </Badge>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">{{ key.owner }}</TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
              {{ key.used }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5" :class="key.expired ? 'text-destructive' : 'text-muted-foreground'">
              {{ key.expired ? t('status.expired') : key.expires }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Button variant="ghost" size="icon-xs" :aria-label="t('ui.actionsFor', { name: key.name })">
                <EllipsisVertical />
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </Page>
</template>
