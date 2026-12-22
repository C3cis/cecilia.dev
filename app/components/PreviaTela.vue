<script setup lang="ts">
  defineProps({
    src: { type: String, required: true },
    titulo: { type: String, required: true },
  })

  const janela = useTemplateRef<HTMLDialogElement>('janela')
</script>

<template>
  <button
    type="button"
    :aria-label="`Ampliar a tela de ${titulo}`"
    class="group/previa relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-border"
    @click="janela?.showModal()">
    <img
      :src="src"
      :alt="`Tela de ${titulo}`"
      width="1440"
      height="900"
      loading="lazy"
      class="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover/previa:scale-105 motion-reduce:transition-none" />
    <span
      class="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-background-dark text-foreground">
      <Icon name="mdi:arrow-expand" size="16" />
    </span>
  </button>

  <dialog
    ref="janela"
    :aria-label="`Tela de ${titulo}`"
    class="m-auto w-[min(92vw,1100px)] overflow-visible rounded-xl bg-transparent backdrop:bg-black/80"
    @click="janela?.close()">
    <img :src="src" :alt="`Tela de ${titulo}`" class="w-full rounded-xl" loading="lazy" />
    <button
      type="button"
      aria-label="Fechar"
      class="absolute -top-3 -right-3 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background-dark text-foreground">
      <Icon name="mdi:close" size="22" />
    </button>
  </dialog>
</template>
