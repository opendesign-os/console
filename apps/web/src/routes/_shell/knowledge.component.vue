<script setup lang="ts">
import { Check, ChevronsUpDown, EllipsisVertical, FileText, Globe, Plus, RefreshCw, Search, Sheet as Spreadsheet, Type, Upload } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@console/shadcn/components/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@console/shadcn/components/dropdown-menu'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@console/shadcn/components/input-group'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Textarea } from '@console/shadcn/components/textarea'
import { Page, Tag } from '@console/components'
import { bases, documents } from '../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <Page :title="t('knowledge.title')" :description="t('knowledge.description')">
    <template #actions>
      <Button variant="outline" size="sm">
        <RefreshCw />
        {{ t('knowledge.syncSources') }}
      </Button>
      <Dialog>
        <DialogTrigger as-child>
          <Button size="sm">
            <Plus />
            {{ t('knowledge.addContent') }}
          </Button>
        </DialogTrigger>
        <DialogContent class="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{{ t('knowledge.addContentToHelp') }}</DialogTitle>
            <DialogDescription>{{ t('knowledge.contentIsSplitInto') }}</DialogDescription>
          </DialogHeader>
          <Tabs default-value="file" class="gap-4">
            <TabsList class="w-full">
              <TabsTrigger value="file">
                {{ t('knowledge.file') }}
              </TabsTrigger>
              <TabsTrigger value="url">
                {{ t('knowledge.webPage') }}
              </TabsTrigger>
              <TabsTrigger value="text">
                {{ t('ui.text') }}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="file">
              <div class="flex flex-col items-center gap-2 rounded-lg border border-dashed px-6 py-10 text-center">
                <Upload class="size-5 text-muted-foreground" />
                <p class="font-medium">
                  {{ t('knowledge.dropFilesHereOr') }}
                </p>
                <p class="text-xs text-muted-foreground">
                  {{ t('knowledge.pdfDocxCsvMarkdown') }}
                </p>
              </div>
            </TabsContent>
            <TabsContent value="url" class="space-y-2">
              <Label for="knowledge-url">{{ t('knowledge.address') }}</Label>
              <Input id="knowledge-url" placeholder="https://help.northwind.dev/billing" />
              <p class="text-xs text-muted-foreground">
                {{ t('knowledge.linkedPagesOnThe') }}
              </p>
            </TabsContent>
            <TabsContent value="text" class="space-y-2">
              <Label for="knowledge-text">{{ t('ui.text') }}</Label>
              <Textarea id="knowledge-text" class="min-h-28" :placeholder="t('knowledge.pasteAPolicyOr')" />
            </TabsContent>
          </Tabs>
          <div class="space-y-2">
            <Label for="knowledge-meta">{{ t('ui.metadata') }}</Label>
            <Input id="knowledge-meta" placeholder="team=support, locale=en" class="font-mono" />
          </div>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="ghost">
                {{ t('ui.cancel') }}
              </Button>
            </DialogClose>
            <Button>{{ t('knowledge.addToKnowledge') }}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </template>

    <div class="flex flex-wrap items-end gap-4">
      <div class="space-y-1">
        <p class="text-xs text-muted-foreground">
          {{ t('knowledge.knowledgeBase') }}
        </p>
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="outline" size="sm" class="min-w-56 justify-between">
              {{ t('knowledge.helpCenter') }}
              <ChevronsUpDown class="text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" class="w-80">
            <DropdownMenuLabel class="text-xs font-normal text-muted-foreground">
              {{ t('knowledge.knowledgeBases') }}
            </DropdownMenuLabel>
            <DropdownMenuItem v-for="base in bases" :key="base.id" class="items-start gap-2 py-2">
              <span class="min-w-0 flex-1">
                <span class="block font-medium">{{ base.name }}</span>
                <span class="block font-mono text-xs text-muted-foreground">{{ base.store }}</span>
              </span>
              <Check v-if="base.selected" class="mt-0.5 size-4" />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Plus />
              {{ t('knowledge.newKnowledgeBase') }}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <dl class="flex flex-wrap gap-x-6 gap-y-1 pb-1.5">
        <div class="flex gap-1.5">
          <dt class="text-muted-foreground">
            {{ t('knowledge.documents') }}
          </dt>
          <dd class="font-medium tabular-nums">
            312
          </dd>
        </div>
        <div class="flex gap-1.5">
          <dt class="text-muted-foreground">
            {{ t('knowledge.chunks') }}
          </dt>
          <dd class="font-medium tabular-nums">
            8,940
          </dd>
        </div>
        <div class="flex gap-1.5">
          <dt class="text-muted-foreground">
            {{ t('knowledge.embedder') }}
          </dt>
          <dd class="font-mono text-xs leading-5">
            text-embedding-3-small
          </dd>
        </div>
        <div class="flex gap-1.5">
          <dt class="text-muted-foreground">
            {{ t('knowledge.usedBy') }}
          </dt>
          <dd>{{ t('knowledge.supportAssistantOnboardingGuide') }}</dd>
        </div>
      </dl>
      <InputGroup class="ml-auto h-8 w-full sm:w-64">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput :placeholder="t('knowledge.searchDocuments')" />
      </InputGroup>
    </div>

    <div class="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow class="bg-muted/60 hover:bg-muted/60">
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-[34%]">
              {{ t('ui.name') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.type') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.source') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('knowledge.chunks') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 text-right">
              {{ t('knowledge.size') }}
            </TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.updated') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="doc in documents" :key="doc.name">
            <TableCell class="h-10 first:pl-5 last:pr-5 font-medium">
              {{ doc.name }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <span class="inline-flex items-center gap-1.5 text-muted-foreground">
                <Globe v-if="doc.type === 'URL'" class="size-3.5" />
                <Spreadsheet v-else-if="doc.type === 'CSV'" class="size-3.5" />
                <Type v-else-if="doc.type === 'Text'" class="size-3.5" />
                <FileText v-else class="size-3.5" />
                {{ t(`knowledge.types.${doc.type}`) }}
              </span>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 max-w-56 truncate text-muted-foreground">
              {{ t(`knowledge.origin.${doc.origin}`, { source: doc.source }) }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="doc.tone" dot>{{ t(`status.${doc.status}`) }}</Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ doc.chunks }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-right tabular-nums">
              {{ doc.size }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
              {{ doc.updated }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Button variant="ghost" size="icon-xs" :aria-label="t('ui.actionsFor', { name: doc.name })">
                <EllipsisVertical />
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <section class="space-y-3">
      <h2 class="text-[15px] font-semibold tracking-tight">
        {{ t('knowledge.tryASearch') }}
      </h2>
      <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div class="space-y-2">
          <InputGroup>
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput default-value="refund a duplicate charge" />
          </InputGroup>
          <p class="text-xs text-muted-foreground">
            {{ t('knowledge.top3Of24') }}
          </p>
        </div>
        <ol class="space-y-2">
          <li class="rounded-xl border bg-card p-3">
            <p class="flex justify-between text-xs text-muted-foreground">
              <span>{{ t('knowledge.refundsAndDuplicateCharges') }}</span><span class="tabular-nums">0.91</span>
            </p>
            <p class="mt-1">
              {{ t('knowledge.ifACustomerWas') }}
            </p>
          </li>
          <li class="rounded-xl border bg-card p-3">
            <p class="flex justify-between text-xs text-muted-foreground">
              <span>{{ t('knowledge.planComparison2026Csv') }}</span><span class="tabular-nums">0.74</span>
            </p>
            <p class="mt-1">
              {{ t('knowledge.businessYearlyRefundsWithin') }}
            </p>
          </li>
        </ol>
      </div>
    </section>
  </Page>
</template>
