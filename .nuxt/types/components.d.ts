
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

interface _GlobalComponents {
      'Child11': typeof import("../../components/lessons/Child11.vue")['default']
    'Child13': typeof import("../../components/lessons/Child13.vue")['default']
    'Child14': typeof import("../../components/lessons/Child14.vue")['default']
    'Lesson1': typeof import("../../components/lessons/Lesson1.vue")['default']
    'Lesson10': typeof import("../../components/lessons/Lesson10.vue")['default']
    'Lesson11': typeof import("../../components/lessons/Lesson11.vue")['default']
    'Lesson12': typeof import("../../components/lessons/Lesson12.vue")['default']
    'Lesson13': typeof import("../../components/lessons/Lesson13.vue")['default']
    'Lesson14': typeof import("../../components/lessons/Lesson14.vue")['default']
    'Lesson15': typeof import("../../components/lessons/Lesson15.vue")['default']
    'Lesson2': typeof import("../../components/lessons/Lesson2.vue")['default']
    'Lesson3': typeof import("../../components/lessons/Lesson3.vue")['default']
    'Lesson4': typeof import("../../components/lessons/Lesson4.vue")['default']
    'Lesson5': typeof import("../../components/lessons/Lesson5.vue")['default']
    'Lesson6': typeof import("../../components/lessons/Lesson6.vue")['default']
    'Lesson7': typeof import("../../components/lessons/Lesson7.vue")['default']
    'Lesson8': typeof import("../../components/lessons/Lesson8.vue")['default']
    'Lesson9': typeof import("../../components/lessons/Lesson9.vue")['default']
    'NuxtWelcome': typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']
    'NuxtLayout': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
    'NuxtErrorBoundary': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
    'ClientOnly': typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']
    'DevOnly': typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']
    'ServerPlaceholder': typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']
    'NuxtLink': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']
    'NuxtLoadingIndicator': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
    'NuxtTime': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
    'NuxtRouteAnnouncer': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
    'NuxtImg': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
    'NuxtPicture': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
    'NuxtPage': typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']
    'NoScript': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']
    'Link': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']
    'Base': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']
    'Title': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']
    'Meta': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']
    'Style': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']
    'Head': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']
    'Html': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']
    'Body': typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']
    'NuxtIsland': typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']
    'NuxtRouteAnnouncer': typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']
      'LazyChild11': LazyComponent<typeof import("../../components/lessons/Child11.vue")['default']>
    'LazyChild13': LazyComponent<typeof import("../../components/lessons/Child13.vue")['default']>
    'LazyChild14': LazyComponent<typeof import("../../components/lessons/Child14.vue")['default']>
    'LazyLesson1': LazyComponent<typeof import("../../components/lessons/Lesson1.vue")['default']>
    'LazyLesson10': LazyComponent<typeof import("../../components/lessons/Lesson10.vue")['default']>
    'LazyLesson11': LazyComponent<typeof import("../../components/lessons/Lesson11.vue")['default']>
    'LazyLesson12': LazyComponent<typeof import("../../components/lessons/Lesson12.vue")['default']>
    'LazyLesson13': LazyComponent<typeof import("../../components/lessons/Lesson13.vue")['default']>
    'LazyLesson14': LazyComponent<typeof import("../../components/lessons/Lesson14.vue")['default']>
    'LazyLesson15': LazyComponent<typeof import("../../components/lessons/Lesson15.vue")['default']>
    'LazyLesson2': LazyComponent<typeof import("../../components/lessons/Lesson2.vue")['default']>
    'LazyLesson3': LazyComponent<typeof import("../../components/lessons/Lesson3.vue")['default']>
    'LazyLesson4': LazyComponent<typeof import("../../components/lessons/Lesson4.vue")['default']>
    'LazyLesson5': LazyComponent<typeof import("../../components/lessons/Lesson5.vue")['default']>
    'LazyLesson6': LazyComponent<typeof import("../../components/lessons/Lesson6.vue")['default']>
    'LazyLesson7': LazyComponent<typeof import("../../components/lessons/Lesson7.vue")['default']>
    'LazyLesson8': LazyComponent<typeof import("../../components/lessons/Lesson8.vue")['default']>
    'LazyLesson9': LazyComponent<typeof import("../../components/lessons/Lesson9.vue")['default']>
    'LazyNuxtWelcome': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
    'LazyNuxtLayout': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
    'LazyNuxtErrorBoundary': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
    'LazyClientOnly': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']>
    'LazyDevOnly': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']>
    'LazyServerPlaceholder': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
    'LazyNuxtLink': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
    'LazyNuxtLoadingIndicator': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
    'LazyNuxtTime': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
    'LazyNuxtRouteAnnouncer': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
    'LazyNuxtImg': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
    'LazyNuxtPicture': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
    'LazyNuxtPage': LazyComponent<typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']>
    'LazyNoScript': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
    'LazyLink': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']>
    'LazyBase': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']>
    'LazyTitle': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']>
    'LazyMeta': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']>
    'LazyStyle': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']>
    'LazyHead': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']>
    'LazyHtml': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']>
    'LazyBody': LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']>
    'LazyNuxtIsland': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']>
    'LazyNuxtRouteAnnouncer': LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
