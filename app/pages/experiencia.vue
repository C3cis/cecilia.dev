<script setup lang="ts">
  useSeoMeta({ title: 'Experiência | Cecília Russano' })
</script>
<template>
  <section id="trajetoria" class="py-18">
    <div class="entrada text-center font-serif">
      <h3
        class="w-max rounded-full border border-primary px-6 py-1 text-lg text-primary no-underline">
        Trajetória
      </h3>

      <h1 class="mt-8 text-left text-4xl font-bold sm:text-5xl md:text-6xl">
        Experiência <span class="text-muted-medium italic">Profissional </span>
      </h1>

      <p class="mt-8 max-w-[65ch] text-left text-lg leading-relaxed text-muted-foreground">
        Com a mentoria da equipe do CBPF e projetos próprios, aprendi a transitar entre back-end,
        dados e front-end para entender o que acontece em cada parte do sistema.
      </p>
    </div>

    <div class="entrada mt-10 flex flex-wrap gap-x-10 gap-y-5 font-serif" style="--ordem: 2">
      <div class="flex items-center gap-3">
        <Contador :valor="2" class="text-4xl font-bold text-primary" />
        <p class="max-w-[9ch] text-sm leading-tight text-muted-foreground">Experiências</p>
      </div>
      <div class="flex items-center gap-3">
        <Contador :valor="6" class="text-4xl font-bold text-primary" />
        <p class="max-w-[13ch] text-sm leading-tight text-muted-foreground">Sistemas no CBPF</p>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-4xl font-bold text-primary">2026</span>
        <p class="max-w-[13ch] text-sm leading-tight text-muted-foreground">Início no CBPF</p>
      </div>
    </div>

    <!-- Timeline-->
    <div class="max-w-1xl relative mx-auto mt-16 pl-8 sm:pl-[2.64rem] lg:mt-24">
      <div v-surge:coluna class="absolute top-0 bottom-0 left-2 w-px bg-border" />

      <div class="flex flex-col gap-8">
        <div v-for="exp in experiencias" :key="exp.titulo" class="relative">
          <span
            v-surge:ponto="1"
            class="absolute top-10 -left-[1.85rem] h-3 w-3 rounded-full bg-primary sm:-left-10" />

          <CardTrajetoria v-surge v-bind="exp" />
        </div>
      </div>
    </div>

    <NuxtLink
      v-surge
      to="/#cbpf"
      class="mt-12 inline-flex items-center gap-2 rounded-full border border-muted-medium px-5 py-2 text-sm text-foreground transition duration-300 hover:bg-primary hover:text-primary-foreground motion-safe:hover:-translate-y-0.5">
      Ver os projetos do CBPF
      <Icon name="mdi:arrow-right" size="18" />
    </NuxtLink>
  </section>
  <!--
    <section id="blog" 
  class="py-18">
    <div class="text-center font-serif">
      <h3 class="w-max border border-primary text-primary rounded-full px-6 py-1 no-underline text-lg">Bastidores</h3>
      <h1 class="text-left text-6xl font-bold mt-8">Blog & Reflexões</h1>
      <p class="mt-8 text-lg text-secondary max-w-[65ch] text-left leading-relaxed">
        Textos sobre o que estou aprendendo, as dificuldades do dia a dia e os bastidores da minha jornada como dev júnior.
      </p>
    </div>

  </section>
  -->
</template>
