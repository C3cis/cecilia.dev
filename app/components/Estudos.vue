<script setup lang="ts">
  defineProps({
    titulo: { type: String, required: true },
    foco: { type: String, required: true },
    icone: { type: String, required: true },
    agora: { type: Boolean, required: true },
    ordem: { type: Number, required: true },
  })
</script>
<template>
  <li
    class="group/etapa relative flex w-60 shrink-0 snap-start flex-col gap-6 pr-6 sm:w-auto sm:flex-1 sm:shrink sm:pr-4 md:pr-6">
    <!-- Liga esta etapa à próxima -->
    <span
      v-surge:linha="ordem * 2 + 1"
      aria-hidden="true"
      class="absolute top-7 right-0 left-14 border-t-2 group-last/etapa:hidden"
      :class="agora ? 'border-primary' : 'border-dashed border-muted-medium/60'" />

    <span v-surge:ponto="ordem * 2" class="relative size-14">
      <span
        v-if="agora"
        aria-hidden="true"
        class="pulso absolute inset-0 rounded-full bg-primary" />
      <span
        class="relative flex size-full items-center justify-center rounded-full text-3xl transition-transform duration-300 group-hover/etapa:scale-110 motion-reduce:transition-none"
        :class="
          agora
            ? 'bg-primary text-primary-foreground'
            : 'border-2 border-dashed border-muted-medium bg-background-dark text-primary'
        ">
        <Icon :name="icone" aria-hidden="true" />
      </span>
    </span>

    <div v-surge="ordem * 2">
      <span
        class="text-xs font-semibold tracking-wide uppercase"
        :class="agora ? 'text-secondary-medium' : 'text-muted-foreground'">
        {{ agora ? 'Agora' : 'A seguir' }}
      </span>
      <h3 class="mt-1 font-serif text-xl font-bold text-foreground lg:text-2xl">{{ titulo }}</h3>
      <p class="mt-2 max-w-[32ch] text-sm leading-relaxed text-muted-foreground">{{ foco }}</p>
    </div>
  </li>
</template>
