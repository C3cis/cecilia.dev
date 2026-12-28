<template>
  <div class="flex flex-col gap-20">
    <section
      v-for="grupo in gruposCbpf"
      :key="grupo.titulo"
      :class="{
        'md:grid md:grid-cols-2 md:items-center md:gap-6': grupo.projetos.length === 1,
      }">
      <div v-surge>
        <h3 class="font-serif text-4xl font-bold text-muted-medium italic">{{ grupo.titulo }}</h3>
        <p class="mt-2 max-w-[40ch] leading-relaxed text-muted-foreground">
          {{ grupo.descricao }}
        </p>
      </div>

      <!-- A segunda coluna desce um pouco, para os cartões ficarem desencontrados -->
      <ul
        class="mt-8 grid grid-cols-1 items-start gap-6"
        :class="
          grupo.projetos.length === 1
            ? 'md:mt-0'
            : 'md:grid-cols-2 md:pb-14 md:[&>li:nth-child(even)]:top-14'
        ">
        <ItemCbpf
          v-for="(projeto, i) in grupo.projetos"
          :key="projeto.nome"
          v-surge="i % 2"
          :projeto="projeto" />
      </ul>
    </section>
  </div>
</template>
