
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T extends DefineComponent> = T & DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>>

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = (T & DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }>)


export const Child11: typeof import("../components/lessons/Child11.vue")['default']
export const Child13: typeof import("../components/lessons/Child13.vue")['default']
export const Child14: typeof import("../components/lessons/Child14.vue")['default']
export const Lesson1: typeof import("../components/lessons/Lesson1.vue")['default']
export const Lesson10: typeof import("../components/lessons/Lesson10.vue")['default']
export const Lesson11: typeof import("../components/lessons/Lesson11.vue")['default']
export const Lesson12: typeof import("../components/lessons/Lesson12.vue")['default']
export const Lesson13: typeof import("../components/lessons/Lesson13.vue")['default']
export const Lesson14: typeof import("../components/lessons/Lesson14.vue")['default']
export const Lesson15: typeof import("../components/lessons/Lesson15.vue")['default']
export const Lesson2: typeof import("../components/lessons/Lesson2.vue")['default']
export const Lesson3: typeof import("../components/lessons/Lesson3.vue")['default']
export const Lesson4: typeof import("../components/lessons/Lesson4.vue")['default']
export const Lesson5: typeof import("../components/lessons/Lesson5.vue")['default']
export const Lesson6: typeof import("../components/lessons/Lesson6.vue")['default']
export const Lesson7: typeof import("../components/lessons/Lesson7.vue")['default']
export const Lesson8: typeof import("../components/lessons/Lesson8.vue")['default']
export const Lesson9: typeof import("../components/lessons/Lesson9.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtImg: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtPage: typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const LazyChild11: LazyComponent<typeof import("../components/lessons/Child11.vue")['default']>
export const LazyChild13: LazyComponent<typeof import("../components/lessons/Child13.vue")['default']>
export const LazyChild14: LazyComponent<typeof import("../components/lessons/Child14.vue")['default']>
export const LazyLesson1: LazyComponent<typeof import("../components/lessons/Lesson1.vue")['default']>
export const LazyLesson10: LazyComponent<typeof import("../components/lessons/Lesson10.vue")['default']>
export const LazyLesson11: LazyComponent<typeof import("../components/lessons/Lesson11.vue")['default']>
export const LazyLesson12: LazyComponent<typeof import("../components/lessons/Lesson12.vue")['default']>
export const LazyLesson13: LazyComponent<typeof import("../components/lessons/Lesson13.vue")['default']>
export const LazyLesson14: LazyComponent<typeof import("../components/lessons/Lesson14.vue")['default']>
export const LazyLesson15: LazyComponent<typeof import("../components/lessons/Lesson15.vue")['default']>
export const LazyLesson2: LazyComponent<typeof import("../components/lessons/Lesson2.vue")['default']>
export const LazyLesson3: LazyComponent<typeof import("../components/lessons/Lesson3.vue")['default']>
export const LazyLesson4: LazyComponent<typeof import("../components/lessons/Lesson4.vue")['default']>
export const LazyLesson5: LazyComponent<typeof import("../components/lessons/Lesson5.vue")['default']>
export const LazyLesson6: LazyComponent<typeof import("../components/lessons/Lesson6.vue")['default']>
export const LazyLesson7: LazyComponent<typeof import("../components/lessons/Lesson7.vue")['default']>
export const LazyLesson8: LazyComponent<typeof import("../components/lessons/Lesson8.vue")['default']>
export const LazyLesson9: LazyComponent<typeof import("../components/lessons/Lesson9.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']>

export const componentNames: string[]
