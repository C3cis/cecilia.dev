import type { RouterConfig } from '@nuxt/schema'

const menosMovimento =
  import.meta.client && globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches

// Os links do menu para uma seção (/#skills) rolam a página com suavidade
export default {
  scrollBehaviorType: menosMovimento ? 'auto' : 'smooth',
} satisfies RouterConfig
