<script setup lang="ts">
  import type { Skill } from '~/utils/skills'

  defineProps({
    skill: { type: Object as PropType<Skill>, required: true },
  })
</script>

<template>
  <div
    class="group/skill flex items-start gap-4 rounded-3xl bg-secondary-foreground p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-background-dark/15 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
    <span
      class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-background-dark text-primary transition-transform duration-300 group-hover/skill:-rotate-6 motion-reduce:transition-none"
      aria-hidden="true">
      <Icon :name="skill.icone" size="24" />
    </span>
    <div>
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span class="text-lg font-bold text-background-dark">{{ skill.name }}</span>
        <span
          v-if="skill.aprendendo"
          class="rounded-full border border-muted px-2.5 py-0.5 font-sans text-xs text-muted">
          Aprendendo
        </span>
      </p>
      <p class="mt-1 font-sans text-sm leading-relaxed text-muted">{{ skill.feito }}</p>
    </div>
  </div>
</template>
