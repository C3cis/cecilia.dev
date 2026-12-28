<script setup lang="ts">
  // Conta de zero até o valor quando aparece na tela. No HTML do servidor já vai o valor final.
  const props = defineProps({
    valor: { type: Number, required: true },
    sufixo: { type: String, default: '' },
  })

  const DURACAO = 1200
  const alvo = useTemplateRef<HTMLSpanElement>('alvo')
  const progresso = ref(1)
  const casas = computed(() => (Number.isInteger(props.valor) ? 0 : 1))
  const texto = computed(() =>
    (props.valor * progresso.value).toLocaleString('pt-BR', {
      minimumFractionDigits: casas.value,
      maximumFractionDigits: casas.value,
    }),
  )

  let observador: IntersectionObserver | undefined
  let quadro = 0

  function contar(): void {
    const inicio = performance.now()
    function passo(agora: number): void {
      const parte = Math.min(Math.max((agora - inicio) / DURACAO, 0), 1)
      progresso.value = 1 - (1 - parte) ** 3
      if (parte < 1) quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
  }

  onMounted(() => {
    if (!alvo.value || globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    observador = new IntersectionObserver(([entrada]) => {
      if (!entrada?.isIntersecting) return
      observador?.disconnect()
      contar()
    })
    observador.observe(alvo.value)
  })

  onBeforeUnmount(() => {
    observador?.disconnect()
    cancelAnimationFrame(quadro)
  })
</script>

<template>
  <span ref="alvo" class="tabular-nums">{{ texto }}{{ sufixo }}</span>
</template>
