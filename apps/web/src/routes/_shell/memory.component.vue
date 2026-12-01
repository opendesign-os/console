<script setup lang="ts">
import { Pencil, Plus, Search, Trash2 } from '@lucide/vue'
import { Badge } from '@console/shadcn/components/badge'
import { Button } from '@console/shadcn/components/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@console/shadcn/components/dialog'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@console/shadcn/components/input-group'
import { Input } from '@console/shadcn/components/input'
import { Label } from '@console/shadcn/components/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Textarea } from '@console/shadcn/components/textarea'
import { Page } from '@console/components'
import { Link } from '@tanstack/vue-router'
import { memories, namespaces, people } from '../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const value = `{
  "plan": "Business",
  "seats": 18,
  "billing": "yearly",
  "preferred_channel": "email",
  "updated_by": "support-assistant"
}`
</script>

<template>
  <Page :title="t('memory.title')" :description="t('memory.description')">
    <template #actions>
      <Dialog>
        <DialogTrigger as-child>
          <Button size="sm">
            <Plus />
            {{ t('memory.addMemory') }}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{{ t('memory.addAMemory') }}</DialogTitle>
            <DialogDescription>{{ t('memory.agentsReadItThe') }}</DialogDescription>
          </DialogHeader>
          <div class="space-y-4">
            <div class="space-y-2">
              <Label for="memory-user">{{ t('memory.user') }}</Label>
              <Input id="memory-user" default-value="cus_4821" class="font-mono" />
            </div>
            <div class="space-y-2">
              <Label for="memory-text">{{ t('ui.memory') }}</Label>
              <Textarea id="memory-text" :placeholder="t('memory.prefersAPhoneCall')" />
            </div>
            <div class="space-y-2">
              <Label for="memory-topics">{{ t('memory.topics') }}</Label>
              <Input id="memory-topics" :placeholder="t('memory.billingPreferences')" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="ghost">
                {{ t('ui.cancel') }}
              </Button>
            </DialogClose>
            <Button>{{ t('memory.saveMemory') }}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </template>

    <Tabs default-value="users" class="gap-4">
      <TabsList>
        <TabsTrigger value="users" class="px-3">
          {{ t('memory.userMemories') }}
        </TabsTrigger>
        <TabsTrigger value="store" class="px-3">
          {{ t('memory.storeBrowser') }}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="users" class="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <div class="space-y-2">
          <InputGroup class="h-8">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput :placeholder="t('memory.findAUser')" />
          </InputGroup>
          <ul class="overflow-hidden rounded-xl border bg-card">
            <li v-for="person in people" :key="person.id" class="flex items-center gap-2 border-b px-3 py-2.5 last:border-b-0" :class="person.selected ? 'bg-muted' : 'hover:bg-muted/50'">
              <span class="min-w-0 flex-1 truncate font-mono text-xs">{{ person.label }}</span>
              <span class="text-xs text-muted-foreground tabular-nums">{{ person.memories }}</span>
            </li>
          </ul>
        </div>
        <div class="min-w-0 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <p>
              <span class="font-mono">cus_4821</span>
              <span class="text-muted-foreground"> {{ t('memory.x12MemoriesLastUpdated') }}</span>
            </p>
            <div class="flex flex-wrap gap-1.5">
              <Badge variant="outline" class="font-normal">
                billing
              </Badge>
              <Badge variant="outline" class="font-normal">
                refund
              </Badge>
              <Badge variant="outline" class="font-normal">
                preferences
              </Badge>
            </div>
          </div>
          <ul class="divide-y rounded-xl border bg-card">
            <li v-for="memory in memories" :key="memory.text" class="group flex gap-4 p-4">
              <div class="min-w-0 flex-1 space-y-2">
                <p>
                  {{ memory.text }}
                </p>
                <div class="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <Badge v-for="topic in memory.topics" :key="topic" variant="secondary" class="font-normal">
                    {{ topic }}
                  </Badge>
                  <span>{{ memory.agent }}</span>
                  <span>·</span>
                  <Link to="/conversations/$thread" :params="{ thread: memory.thread }" class="font-mono text-primary hover:underline">
                    {{ memory.thread }}
                  </Link>
                  <span>·</span>
                  <span>{{ memory.updated }}</span>
                </div>
              </div>
              <div class="flex items-start gap-1 opacity-60 group-hover:opacity-100">
                <Button variant="ghost" size="icon-xs" :aria-label="t('memory.editMemory')">
                  <Pencil />
                </Button>
                <Button variant="ghost" size="icon-xs" :aria-label="t('memory.deleteMemory')">
                  <Trash2 />
                </Button>
              </div>
            </li>
          </ul>
        </div>
      </TabsContent>

      <TabsContent value="store" class="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <ul class="overflow-hidden rounded-xl border bg-card">
          <li v-for="space in namespaces" :key="space.path" class="flex items-center gap-2 border-b px-3 py-2.5 last:border-b-0" :class="space.selected ? 'bg-muted' : ''">
            <span class="min-w-0 flex-1 truncate font-mono text-xs">{{ space.path }}</span>
            <span class="text-xs text-muted-foreground tabular-nums">{{ space.items }}</span>
          </li>
        </ul>
        <div class="grid min-w-0 gap-4 xl:grid-cols-2">
          <div class="overflow-hidden rounded-xl border bg-card">
            <div class="grid grid-cols-[1fr_6rem] border-b px-3 py-2 text-xs text-muted-foreground">
              <span>{{ t('ui.key') }}</span><span>{{ t('ui.updated') }}</span>
            </div>
            <div class="grid grid-cols-[1fr_6rem] bg-muted px-3 py-2">
              <span class="font-mono text-xs">profile</span><span class="text-xs text-muted-foreground">{{ t('memory.x2MinAgo') }}</span>
            </div>
            <div class="grid grid-cols-[1fr_6rem] border-t px-3 py-2">
              <span class="font-mono text-xs">open_refund</span><span class="text-xs text-muted-foreground">{{ t('memory.x2MinAgo') }}</span>
            </div>
            <div class="grid grid-cols-[1fr_6rem] border-t px-3 py-2">
              <span class="font-mono text-xs">admin_contact</span><span class="text-xs text-muted-foreground">{{ t('memory.nov28') }}</span>
            </div>
          </div>
          <div class="space-y-2">
            <p class="text-xs text-muted-foreground">
              {{ t('memory.memoriesCus4821Profile') }}
            </p>
            <pre class="overflow-x-auto rounded-lg border bg-muted/40 p-3 font-mono text-xs leading-5">{{ value }}</pre>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  </Page>
</template>
