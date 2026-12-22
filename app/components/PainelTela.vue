<script setup lang="ts">
  const props = defineProps({
    aberto: { type: Boolean, required: true },
    src: { type: String, required: true },
    titulo: { type: String, required: true },
    link: { type: String, default: undefined },
  })

  const painel = useTemplateRef<HTMLDivElement>('painel')

  // Quando termina de desenrolar, rola a página só o necessário para a imagem aparecer inteira
  function mostrarPainel(evento: TransitionEvent): void {
    if (!props.aberto || evento.propertyName !== 'grid-template-rows') return
    const semMovimento = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches
    painel.value?.scrollIntoView({ behavior: semMovimento ? 'auto' : 'smooth', block: 'nearest' })
  }
</script>

<template>
  <div
    ref="painel"
    :inert="!aberto"
    class="grid scroll-my-6 transition-[grid-template-rows] duration-700 ease-in-out motion-reduce:transition-none"
    :class="aberto ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
    @transitionend.self="mostrarPainel">
    <div class="overflow-hidden">
      <div
        class="max-w-md pt-5 transition-transform duration-700 ease-in-out motion-reduce:transition-none"
        :class="aberto ? 'translate-y-0' : '-translate-y-full'">
        <PreviaTela :src="src" :titulo="titulo" />
        <a
          v-if="link"
          :href="link"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-3 inline-flex items-center gap-1.5 text-sm text-foreground underline underline-offset-4 hover:text-primary">
          Abrir site
          <Icon name="mdi:open-in-new" size="16" />
        </a>
      </div>
    </div>
  </div>
</template>
