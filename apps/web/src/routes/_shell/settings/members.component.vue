<script setup lang="ts">
import { EllipsisVertical, Search, ShieldCheck, UserPlus } from '@lucide/vue'
import { Avatar, AvatarFallback } from '@console/shadcn/components/avatar'
import { Button } from '@console/shadcn/components/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@console/shadcn/components/dialog'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@console/shadcn/components/input-group'
import { Label } from '@console/shadcn/components/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@console/shadcn/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@console/shadcn/components/table'
import { Textarea } from '@console/shadcn/components/textarea'
import { Page, Tag } from '@console/components'
import { members } from '../../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const roles = ['owner', 'admin', 'developer', 'viewer']
</script>

<template>
  <Page :title="t('members.title')" :description="t('members.description')">
    <template #actions>
      <InputGroup class="h-8 w-52 shadow-none">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput :placeholder="t('members.searchMembers')" class="text-[13px]" />
      </InputGroup>
      <Dialog>
        <DialogTrigger as-child>
          <Button size="sm">
            <UserPlus />
            {{ t('members.invite') }}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{{ t('members.invitePeople') }}</DialogTitle>
            <DialogDescription>{{ t('members.theyGetAnEmail') }}</DialogDescription>
          </DialogHeader>
          <div class="space-y-4">
            <div class="space-y-2">
              <Label for="invite-emails">{{ t('members.emailAddresses') }}</Label>
              <Textarea id="invite-emails" placeholder="ana@northwind.dev, raj@northwind.dev" />
            </div>
            <div class="space-y-2">
              <Label>{{ t('members.role') }}</Label>
              <Select default-value="developer">
                <SelectTrigger class="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem v-for="role in roles" :key="role" :value="role">
                    {{ t(`role.${role}`) }}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="ghost">
                {{ t('ui.cancel') }}
              </Button>
            </DialogClose>
            <Button>{{ t('members.sendInvites') }}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </template>

    <div class="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow class="bg-muted/60 hover:bg-muted/60">
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('members.member') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('members.role') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('ui.status') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('members.twoFactor') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5">{{ t('members.lastActive') }}</TableHead>
            <TableHead class="h-9 text-xs font-normal text-muted-foreground first:pl-5 last:pr-5 w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="member in members" :key="member.email">
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <span class="flex items-center gap-3">
                <Avatar class="size-8">
                  <AvatarFallback class="text-xs">
                    {{ member.initials }}
                  </AvatarFallback>
                </Avatar>
                <span class="min-w-0">
                  <span class="block truncate font-medium">{{ member.name }}</span>
                  <span class="block truncate text-xs text-muted-foreground">{{ member.email }}</span>
                </span>
              </span>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Select :default-value="member.role">
                <SelectTrigger size="sm" class="w-32" :aria-label="t('members.roleOf', { name: member.name })">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem v-for="role in roles" :key="role" :value="role">
                    {{ t(`role.${role}`) }}
                  </SelectItem>
                </SelectContent>
              </Select>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Tag :tone="member.tone" dot>{{ t(`members.states.${member.status}`) }}</Tag>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <span v-if="member.mfa" class="inline-flex items-center gap-1 text-xs text-good">
                <ShieldCheck class="size-3.5" />
                {{ t('members.on') }}
              </span>
              <span v-else class="text-xs text-muted-foreground">{{ t('members.off') }}</span>
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5 text-muted-foreground">
              {{ member.last }}
            </TableCell>
            <TableCell class="h-10 first:pl-5 last:pr-5">
              <Button variant="ghost" size="icon-xs" :aria-label="t('ui.actionsFor', { name: member.name })">
                <EllipsisVertical />
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <section class="space-y-3">
      <h2 class="text-[15px] font-semibold tracking-tight">
        {{ t('members.roles') }}
      </h2>
      <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div v-for="role in roles" :key="role" class="space-y-1 rounded-xl border bg-card p-3">
          <p class="font-medium">
            {{ t(`role.${role}`) }}
          </p>
          <p class="text-xs text-muted-foreground">
            {{ t(`members.about.${role}`) }}
          </p>
        </div>
      </div>
    </section>
  </Page>
</template>
