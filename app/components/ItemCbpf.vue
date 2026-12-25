<script setup lang="ts">
  import type { ProjetoCbpf } from '~/utils/projetosCbpf'

  const props = defineProps({
    projeto: { type: Object as PropType<ProjetoCbpf>, required: true },
  })

  const aberto = ref(false)
  const id = useId()

  function alternar(evento: MouseEvent): void {
    if (props.projeto.imagem && cliqueNoCard(evento)) aberto.value = !aberto.value
  }
</script>

<template>
  <li
    class="group/card relative rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/20 transition-colors duration-300 hover:border-muted-medium sm:p-8"
    :class="{ 'cursor-pointer': projeto.imagem }"
    @click="alternar">
    <h4 class="font-serif text-2xl font-bold text-foreground">
      <BotaoSeta v-if="projeto.imagem" v-model="aberto" :titulo="projeto.nome" :controla="id" />
      <template v-else>{{ projeto.nome }}</template>
    </h4>

    <p class="mt-1 text-foreground/90">{{ projeto.resumo }}</p>
    <p class="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
      {{ projeto.participacao }}
    </p>
    <EtiquetasStack :itens="projeto.stack" class="mt-5" />

    <PainelTela
      v-if="projeto.imagem"
      :id="id"
      :aberto="aberto"
      :src="projeto.imagem"
      :titulo="projeto.nome"
      :link="projeto.link"
      @click.stop />
  </li>
</template>
