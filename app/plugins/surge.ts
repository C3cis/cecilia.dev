// v-surge: anima o elemento quando ele aparece na tela.
//   v-surge            sobe e aparece
//   v-surge:ponto      cresce no lugar
//   v-surge:linha      desenha da esquerda para a direita
//   v-surge:coluna     desenha de cima para baixo
// O valor é a ordem na fila: v-surge="2" espera os dois anteriores começarem.
const bloco: Keyframe[] = [
  { opacity: 0, transform: 'translateY(32px)' },
  { opacity: 1, transform: 'none' },
]
const efeitos: Record<string, Keyframe[]> = {
  ponto: [
    { opacity: 0, transform: 'scale(0.4)' },
    { opacity: 1, transform: 'scale(1.12)', offset: 0.7 },
    { opacity: 1, transform: 'none' },
  ],
  linha: [
    { transform: 'scaleX(0)', transformOrigin: 'left' },
    { transform: 'none', transformOrigin: 'left' },
  ],
  coluna: [
    { transform: 'scaleY(0)', transformOrigin: 'top' },
    { transform: 'none', transformOrigin: 'top' },
  ],
}

const INTERVALO = 110
const DURACAO = 750

export default defineNuxtPlugin((nuxtApp) => {
  const animacoes = new WeakMap<Element, () => void>()
  let observador: IntersectionObserver | undefined

  function observar(el: HTMLElement): void {
    observador ??= new IntersectionObserver(
      (entradas) => {
        for (const { isIntersecting, target } of entradas) {
          if (isIntersecting) {
            observador?.unobserve(target)
            animacoes.get(target)?.()
          }
        }
      },
      { rootMargin: '0px 0px -40px 0px' },
    )
    observador.observe(el)
  }

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('surge', {
    getSSRProps: () => ({}),
    mounted(el, { arg, value = 0 }) {
      if (globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      // Na primeira carga, o que já está na tela fica como veio do servidor, sem piscar.
      if (nuxtApp.isHydrating && el.getBoundingClientRect().top < globalThis.innerHeight) return

      el.style.opacity = '0'
      animacoes.set(el, () => {
        el.style.opacity = ''
        el.animate(efeitos[String(arg)] ?? bloco, {
          duration: DURACAO,
          delay: value * INTERVALO,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'backwards',
        })
      })
      observar(el)
    },
    beforeUnmount(el) {
      observador?.unobserve(el)
    },
  })
})
