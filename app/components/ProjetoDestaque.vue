<script setup lang="ts">
  import type { Projeto } from '~/utils/projetosDesen'

  const props = defineProps({
    projeto: { type: Object as PropType<Projeto>, required: true },
  })

  const aberto = ref(false)
  const id = useId()
  const abreTela = computed(() => Boolean(props.projeto.estrutura && props.projeto.imagem))

  function alternar(evento: MouseEvent): void {
    if (abreTela.value && cliqueNoCard(evento)) aberto.value = !aberto.value
  }
</script>

<template>
  <article
    class="group/card grid grid-cols-1 gap-6 rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/20 transition-colors duration-300 hover:border-muted-medium sm:p-8 md:grid-cols-12 md:gap-8 lg:gap-12"
    :class="{ 'cursor-pointer': abreTela }"
    @click="alternar">
    <div class="max-w-sm md:col-span-4 md:max-w-none">
      <dl
        v-if="projeto.estrutura"
        class="flex aspect-video flex-col justify-center gap-2 rounded-xl border border-border bg-background-dark px-5 py-4">
        <div
          v-for="item in projeto.estrutura"
          :key="item.camada"
          class="flex items-baseline justify-between gap-3 text-sm">
          <dt class="font-serif text-foreground">{{ item.camada }}</dt>
          <dd class="text-right text-xs text-muted-foreground">{{ item.funcao }}</dd>
        </div>
      </dl>

      <PreviaTela v-else-if="projeto.imagem" :src="projeto.imagem" :titulo="projeto.titulo" />
    </div>

    <div class="md:col-span-8">
      <div class="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div>
          <p class="text-sm text-muted-medium">{{ projeto.tipo }}</p>
          <h3 class="mt-1 font-serif text-2xl font-bold text-foreground">
            <BotaoSeta
              v-if="projeto.estrutura && projeto.imagem"
              v-model="aberto"
              :titulo="projeto.titulo"
              :controla="id" />
            <template v-else>{{ projeto.titulo }}</template>
          </h3>
        </div>

        <a
          :href="projeto.linkGit"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full border border-muted-medium px-4 py-2 text-sm text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
          <Icon name="mdi:github" size="18" />
          Ver código
          <span class="sr-only">de {{ projeto.titulo }}</span>
        </a>
      </div>

      <p class="mt-3 max-w-[65ch] leading-relaxed text-foreground/90">{{ projeto.resumo }}</p>

      <ul class="mt-4 flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
        <li v-for="destaque in projeto.destaques" :key="destaque" class="flex gap-3">
          <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-medium" />
          {{ destaque }}
        </li>
      </ul>

      <EtiquetasStack :itens="projeto.stack" class="mt-5" />

      <PainelTela
        v-if="projeto.estrutura && projeto.imagem"
        :id="id"
        :aberto="aberto"
        :src="projeto.imagem"
        :titulo="projeto.titulo"
        @click.stop />
    </div>
  </article>
</template>
