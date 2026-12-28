<script setup lang="ts">
  const navLinks = [
    { name: 'Início', to: '/#hero' },
    { name: 'Skills', to: '/#skills' },
    { name: 'Experiência', to: '/experiencia' },
    { name: 'Cursos', to: '/formacao' },
    { name: 'Projetos', to: '/#projetos' },
  ]

  const aberto = ref(false)
  const route = useRoute()

  watch(
    () => route.fullPath,
    () => {
      aberto.value = false
    },
  )
</script>

<template>
  <header
    class="relative inset-x-0 top-0 z-50 border-b-2 border-border lg:absolute"
    @keydown.esc="aberto = false">
    <div
      class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 px-6 py-4 md:flex-nowrap md:py-5">
      <NuxtLink to="/" class="shrink-0 font-serif text-lg">My Portfolio.</NuxtLink>

      <button
        type="button"
        class="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-foreground md:hidden"
        aria-controls="menu-principal"
        :aria-expanded="aberto"
        :aria-label="aberto ? 'Fechar menu' : 'Abrir menu'"
        @click="aberto = !aberto">
        <Icon :name="aberto ? 'mdi:close' : 'mdi:menu'" size="26" />
      </button>

      <nav
        id="menu-principal"
        aria-label="Principal"
        class="w-full flex-col pt-3 pb-2 md:flex md:w-auto md:flex-1 md:flex-row md:items-center md:justify-end md:gap-6 md:p-0 lg:gap-10"
        :class="aberto ? 'flex' : 'hidden'">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="border-t border-border py-3 font-serif text-base text-foreground transition hover:text-muted-medium motion-reduce:after:transition-none md:relative md:border-0 md:py-0 md:text-[15px] md:after:absolute md:after:inset-x-0 md:after:-bottom-1 md:after:h-px md:after:origin-left md:after:scale-x-0 md:after:bg-muted-medium md:after:transition-transform md:after:duration-300 md:hover:after:scale-x-100"
          @click="aberto = false">
          {{ link.name }}
        </NuxtLink>
        <NuxtLink
          to="/#contatos"
          class="mt-3 rounded-full border border-primary px-4 py-2.5 text-center text-sm font-medium text-primary transition hover:bg-secondary md:mt-0 md:py-2 md:text-xs"
          @click="aberto = false">
          Contatos
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
