import type { Messages } from '@console/i18n'
import type { Area, Screen } from './routes/_shell/-components/menu'
import { datetimeFormats, messages, numberFormats } from '@console/i18n'
import { createRouter, RouterProvider } from '@tanstack/vue-router'
import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import { routeTree } from './routeTree.gen'
import './styles.css'

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  scrollRestoration: true,
})

declare module '@tanstack/vue-router' {
  interface Register {
    router: typeof router
  }

  interface StaticDataRouteOption {
    area?: Area
    page?: Screen
  }
}

declare module 'vue-i18n' {
  export interface DefineLocaleMessage extends Messages {}
}

const i18n = createI18n({ legacy: false, locale: 'zh-CN', fallbackLocale: 'zh-CN', messages, numberFormats, datetimeFormats })

createApp(RouterProvider, { router })
  .use(i18n)
  .mount('#app')
