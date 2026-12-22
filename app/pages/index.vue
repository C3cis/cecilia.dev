<script setup lang="ts">
  useSeoMeta({
    title: 'Cecília Russano | Desenvolvedora Full Stack',
    description: 'Portfólio de Cecília Russano: projetos com Nuxt, Vue, Go e PostgreSQL.',
  })

  const activeTab = ref<SkillTab>('frontend')
</script>

<template>
  <section
    id="hero"
    class="grid grid-cols-1 items-center gap-10 py-6 md:min-h-[70vh] md:grid-cols-2 md:gap-12 md:py-10 lg:gap-24 xl:gap-45">
    <div class="order-2 md:order-1">
      <h3
        class="w-max rounded-full border border-primary px-4 py-1 font-serif text-primary no-underline">
        Olá eu sou
      </h3>

      <h1 class="mt-6 max-w-[10ch] text-5xl font-bold lg:mt-8 lg:text-7xl">
        <span class="text-muted-medium italic">Full Stack </span>
        Developer Junior
      </h1>

      <p
        class="mt-6 mb-8 max-w-[65ch] border-b-3 border-border pb-8 text-left font-serif leading-relaxed text-muted-foreground lg:mt-8 lg:mb-10">
        Estudo Sistemas de Informação no SENAC e sou bolsista no CBPF, onde desenvolvo e modernizo
        sistemas web com Nuxt, Go e PostgreSQL, da interface ao banco de dados.
      </p>

      <div class="flex items-center gap-4">
        <NuxtLink
          to="#projetos"
          class="rounded-full border border-muted-medium px-4 py-1.5 text-sm text-muted-medium hover:bg-primary">
          Ver Projetos
        </NuxtLink>

        <a
          href="https://github.com/C3cis"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-center rounded-full border border-muted-medium p-2 text-muted-medium transition-colors hover:bg-primary hover:text-primary-foreground">
          <Icon name="mdi:github" size="20" />
          <span class="sr-only">GitHub</span>
        </a>

        <a
          href="https://www.linkedin.com/in/cecilia-russano-aponte-76769b367"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-center rounded-full border border-muted-medium p-2 text-muted-medium transition-colors hover:bg-primary hover:text-primary-foreground">
          <Icon name="mdi:linkedin" size="20" />
          <span class="sr-only">LinkedIn</span>
        </a>

        <a
          href="mailto:ceciliaponte0124@gmail.com"
          class="flex items-center justify-center rounded-full border border-muted-medium p-2 text-muted-medium transition-colors hover:bg-primary hover:text-primary-foreground">
          <Icon name="mdi:email" size="20" />
          <span class="sr-only">E-mail</span>
        </a>
      </div>
    </div>

    <div class="order-1 md:order-2">
      <img
        src="/cat.jpeg"
        alt="Imagem Principal"
        class="h-60 w-full rounded-2xl object-cover object-[center_70%] sm:h-80 md:h-[460px] lg:h-[540px]" />
    </div>
  </section>

  <section id="skills" class="full-bleed bg-light-soft py-20">
    <div class="mx-auto max-w-5xl px-6">
      <div class="text-center font-serif text-sm text-background-dark">
        <p>O QUE EU FAÇO</p>
        <h1 class="mt-5 text-4xl font-bold">Minhas Skills</h1>
      </div>

      <div class="mt-10 flex flex-row flex-wrap justify-center gap-4 font-sans">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          type="button"
          class="rounded-xl border px-4 py-2 transition-colors"
          :class="
            activeTab === tab.key
              ? 'border-background-dark bg-background-dark text-primary-medium'
              : 'border-primary bg-muted-medium text-primary-medium hover:bg-muted'
          "
          @click="activeTab = tab.key">
          {{ tab.label }}
        </button>
      </div>
      <div class="mt-10 grid grid-cols-1 gap-4 font-serif sm:grid-cols-2 lg:grid-cols-3">
        <CardSkills v-for="skill in skillsData[activeTab]" :key="skill.name" :skill="skill" />
      </div>
    </div>
  </section>

  <section id="projetos" class="scroll-mt-8 py-24">
    <h2 class="font-serif text-4xl font-bold text-foreground md:text-5xl">
      Projetos <span class="text-muted-medium italic">pessoais</span>
    </h2>
    <p class="mt-4 max-w-[60ch] leading-relaxed text-muted-foreground">
      Um projeto de estudo e um da faculdade, com o código no meu GitHub.
    </p>

    <div class="mt-12 flex flex-col gap-6">
      <ProjetoDestaque v-for="projeto in projetos" :key="projeto.titulo" :projeto="projeto" />
    </div>
  </section>

  <section id="cbpf" class="scroll-mt-8 pb-24">
    <h2 class="font-serif text-4xl font-bold text-foreground md:text-5xl">
      Trabalho <span class="text-muted-medium italic">no CBPF</span>
    </h2>
    <p class="mt-4 mb-12 max-w-[60ch] leading-relaxed text-muted-foreground">
      Sistemas em que atuo junto com a equipe web. O código é da instituição, então aqui conto o que
      cada um faz e qual foi a minha parte.
    </p>

    <ProjetosCbpf />
  </section>

  <section
    id="contatos"
    class="full-bleed relative overflow-hidden bg-gradient-to-br from-primary/40 via-muted to-primary/30 py-20 text-center">
    <div class="mx-auto max-w-3xl px-6">
      <h2
        class="px-8 font-serif text-3xl leading-tight font-bold text-foreground sm:text-4xl md:text-5xl">
        Bora transformar ideia em
        <span class="text-primary italic">código</span>
      </h2>

      <p class="mx-auto mt-6 max-w-xl text-sm text-muted-foreground">
        Estou aberta a oportunidades, freelas e colaborações. Me chama!
      </p>

      <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="mailto:ceciliaponte0124@gmail.com"
          class="inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-3 font-semibold text-foreground transition-colors hover:bg-muted">
          <Icon name="mdi:email-outline" class="h-5 w-5" />
          Enviar
        </a>

        <a
          href="https://www.linkedin.com/in/cecilia-russano-aponte-76769b367"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-3 font-semibold text-foreground transition-colors hover:bg-muted">
          <Icon name="mdi:linkedin" class="h-5 w-5" />
          LinkedIn
        </a>
      </div>
    </div>
  </section>
</template>
