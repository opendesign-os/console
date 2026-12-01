// Renders every route on the server in both languages and reports errors, Vue warnings and missing messages.
// Usage: node replica/test/smoke.mjs [--english]   (--english lists English-looking text left on the zh-CN pages)
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const web = resolve('apps/web')
const entry = `import { datetimeFormats, messages, numberFormats } from '@console/i18n'
import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/vue-router'
import { createSSRApp, h } from 'vue'
import { createI18n } from 'vue-i18n'
import { renderToString } from 'vue/server-renderer'
import { routeTree } from '../src/routeTree.gen'

// useLanguage() falls back to zh-CN on the server, so the catalog under test is loaded under both locale keys.
export async function render(url, language) {
  const problems = []
  const catalog = messages[language]
  const i18n = createI18n({
    legacy: false,
    locale: 'zh-CN',
    fallbackLocale: 'zh-CN',
    messages: { 'zh-CN': catalog, 'en-US': catalog },
    numberFormats,
    datetimeFormats,
    missingWarn: false,
    fallbackWarn: false,
    missing: (_, key) => { problems.push('missing: ' + key) },
  })
  const router = createRouter({ routeTree, history: createMemoryHistory({ initialEntries: [url] }), isServer: true })
  await router.load()
  const app = createSSRApp({ render: () => h(RouterProvider, { router }) })
  app.use(i18n)
  app.config.errorHandler = error => problems.push('error: ' + (error?.stack ?? error))
  app.config.warnHandler = message => problems.push('warn: ' + message)
  const html = await renderToString(app)
  return { html, problems, matched: router.state.matches.at(-1)?.routeId, status: router.state.statusCode }
}
`

const urls = ['/', '/playground', '/agents', '/agents/new', '/agents/support-assistant', '/conversations', '/conversations/8f3c2a91', '/approvals', '/automations', '/automations/lead-follow-up', '/memory', '/knowledge', '/monitoring', '/traces', '/traces/4b1e07c2', '/evaluations', '/logs', '/revisions', '/configuration', '/developer', '/deployments', '/deployments/new', '/settings', '/settings/members', '/settings/keys', '/settings/integrations', '/settings/billing', '/design', '/does-not-exist']
const languages = ['zh-CN', 'en-US']
const english = process.argv.includes('--english')

const text = html => html.replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
const prose = /\b(?:the|and|for|with|from|your|this|that|are|was|when|before|after|into|per|of|to|in|on|by|or|an|is)\b/i

mkdirSync(resolve(web, '.smoke'), { recursive: true })
writeFileSync(resolve(web, '.smoke/entry.js'), entry)
const { createServer } = await import(pathToFileURL(resolve(web, 'node_modules/vite/dist/node/index.js')).href)
// Own dependency cache: sharing node_modules/.vite with a running `pnpm dev` rewrites its pre-bundled files and breaks the open page.
const vite = await createServer({ root: web, configFile: resolve(web, 'vite.config.ts'), cacheDir: resolve(web, 'node_modules/.vite-smoke'), server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error' })
let failed = 0
const leftovers = new Map()
try {
  const { render } = await vite.ssrLoadModule('/.smoke/entry.js')
  for (const language of languages) {
    console.log(`\n== ${language}`)
    for (const url of urls) {
      try {
        const { html, problems, matched, status } = await render(url, language)
        const unique = [...new Set(problems)]
        const verdict = unique.some(item => item.startsWith('error') || item.startsWith('missing')) ? 'FAIL' : unique.length ? 'WARN' : 'OK'
        if (verdict === 'FAIL')
          failed++
        const nav = [...html.matchAll(/<a [^>]*data-status="active"[^>]*>[\s\S]*?<span[^>]*>([^<]+)<\/span>/g)].map(match => match[1].trim()).join(',')
        const area = html.match(/<a [^>]*aria-label="([^"]+)"[^>]*aria-current="true"/)?.[1] ?? '-'
        const crumbs = text(html.match(/<ol[^>]*data-slot="breadcrumb-list"[\s\S]*?<\/ol>/)?.[0] ?? '')
        console.log(`${verdict.padEnd(4)} ${String(status).padEnd(4)} ${url.padEnd(28)} ${String(matched).padEnd(34)} area=${area.padEnd(13)} nav=${(nav || '-').padEnd(14)} crumbs=${crumbs}`)
        for (const item of unique.slice(0, 6))
          console.log('      ', item.split('\n').slice(0, 3).join(' | ').slice(0, 300))
        if (english && language === 'zh-CN') {
          const body = html.replace(/<(pre|code|script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<!--.*?-->/g, '')
          for (const match of body.matchAll(/>([^<]+)</g)) {
            const value = match[1].replace(/&#39;/g, '\'').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
            if (/[A-Za-z]{2,}/.test(value) && prose.test(value) && !/[一-鿿]/.test(value))
              leftovers.set(value, [...(leftovers.get(value) ?? []), url])
          }
        }
      }
      catch (error) {
        failed++
        console.log(`FAIL ${url} threw: ${String(error?.stack ?? error).split('\n').slice(0, 4).join(' | ')}`)
      }
    }
  }
}
finally {
  await vite.close()
  rmSync(resolve(web, '.smoke'), { recursive: true, force: true })
}
if (english) {
  console.log(`\n== English-looking text on zh-CN pages (${leftovers.size})`)
  for (const [value, where] of leftovers)
    console.log(`  ${value.slice(0, 140)}  [${[...new Set(where)].join(' ')}]`)
}
process.exit(failed ? 1 : 0)
