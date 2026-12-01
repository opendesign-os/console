<script setup lang="ts">
import { BookOpen, Copy, KeyRound, Plug, Wrench } from '@lucide/vue'
import { Button } from '@console/shadcn/components/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@console/shadcn/components/tabs'
import { Page } from '@console/components'
import { Link } from '@tanstack/vue-router'
import Copyable from '../../components/Copyable.vue'
import Snippet from '../../components/Snippet.vue'
import { deployment } from '../../samples'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const facts = [
  { key: 'version', value: 'Zorvex 0.9.4' },
  { key: 'protocol', value: 'Agent Server API' },
  { key: 'transport', value: 'Streamable HTTP' },
  { key: 'auth', value: 'x-api-key' },
]

const tools = [
  { name: 'list_agents' },
  { name: 'run_agent' },
  { name: 'stream_run' },
  { name: 'resume_run' },
  { name: 'list_threads' },
  { name: 'get_thread_state' },
]

const curl = `curl ${deployment.url}/assistants/search \\
  -H "x-api-key: $AGENTOS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "limit": 10 }'`

const typescript = `import { Client } from "@zorvex/sdk"

const client = new Client({ apiUrl: "${deployment.url}", apiKey: process.env.AGENTOS_API_KEY })
const thread = await client.threads.create()
const result = await client.runs.wait(thread.thread_id, "support-assistant", {
  input: { messages: [{ role: "user", content: "Where is my invoice?" }] },
})`

const mcp = `{
  "mcpServers": {
    "support-prod": {
      "url": "${deployment.url}/mcp",
      "headers": { "x-api-key": "$AGENTOS_API_KEY" }
    }
  }
}`
</script>

<template>
  <Page :title="t('developer.title')" :description="t('developer.description')">
    <template #actions>
      <Button variant="outline" size="sm">
        <BookOpen />
        {{ t('developer.apiReference') }}
      </Button>
      <Button size="sm" as-child>
        <Link to="/settings/keys">
          <KeyRound />
          {{ t('developer.createApiKey') }}
        </Link>
      </Button>
    </template>

    <section class="overflow-hidden rounded-xl border bg-card">
      <div class="flex flex-wrap items-center gap-3 p-4">
        <span class="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Plug class="size-4" />
        </span>
        <div class="min-w-0 flex-1 space-y-1">
          <p class="flex items-center gap-2 font-medium">
            {{ deployment.name }}
            <span class="size-2 rounded-full bg-good" />
          </p>
          <div class="flex flex-wrap gap-2">
            <Copyable :value="deployment.url" :label="t('ui.apiUrl')" />
            <Copyable :value="`${deployment.url}/mcp`" :label="t('ui.mcpUrl')" />
            <Copyable :value="`${deployment.url}/docs`" :label="t('developer.openapiDocsUrl')" />
          </div>
        </div>
      </div>
      <dl class="grid border-t sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
        <div v-for="fact in facts" :key="fact.key" class="space-y-1 border-b p-4 lg:border-b-0">
          <dt class="text-xs text-muted-foreground">
            {{ t(`developer.facts.${fact.key}`) }}
          </dt>
          <dd>
            {{ fact.value }}
          </dd>
        </div>
      </dl>
    </section>

    <section class="space-y-3">
      <h2 class="text-[15px] font-semibold tracking-tight">
        {{ t('developer.quickStart') }}
      </h2>
      <Tabs default-value="curl" class="gap-3">
        <TabsList>
          <TabsTrigger value="curl" class="px-3">
            {{ t('developer.curl') }}
          </TabsTrigger>
          <TabsTrigger value="ts" class="px-3">
            {{ t('developer.typescript') }}
          </TabsTrigger>
          <TabsTrigger value="mcp" class="px-3">
            {{ t('developer.mcpClient') }}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="curl">
          <Snippet :title="t('developer.listAgents')" :code="curl" />
        </TabsContent>
        <TabsContent value="ts">
          <Snippet :title="t('developer.runAndWait')" :code="typescript" />
        </TabsContent>
        <TabsContent value="mcp">
          <Snippet title="mcp.json" :code="mcp" />
        </TabsContent>
      </Tabs>
    </section>

    <section class="space-y-3">
      <h2 class="flex items-baseline gap-2 text-[15px] font-semibold tracking-tight">
        {{ t('developer.mcpTools') }} <span class="text-xs font-normal text-muted-foreground">{{ t('developer.exposedAtMcp') }}</span>
      </h2>
      <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <article v-for="tool in tools" :key="tool.name" class="flex flex-col rounded-xl border bg-card">
          <div class="flex-1 space-y-1.5 p-3">
            <p class="flex items-center gap-2 font-mono">
              <Wrench class="size-3.5 text-muted-foreground" />
              {{ tool.name }}
              <button type="button" class="text-muted-foreground hover:text-foreground" :aria-label="t('developer.copy', { name: tool.name })">
                <Copy class="size-3.5" />
              </button>
            </p>
            <p class="text-xs text-muted-foreground">
              {{ t(`developer.tools.${tool.name}`) }}
            </p>
          </div>
          <div class="border-t px-3 py-2">
            <Button variant="ghost" size="xs">
              {{ t('developer.inspectSchema') }}
            </Button>
          </div>
        </article>
      </div>
    </section>
  </Page>
</template>
