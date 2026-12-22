<script setup lang="ts">
  defineProps({
    titulo: { type: String, required: true },
    controla: { type: String, required: true },
  })

  const aberto = defineModel<boolean>({ required: true })
</script>

<template>
  <button
    type="button"
    :aria-expanded="aberto"
    :aria-controls="controla"
    class="group/seta -my-2 inline-flex cursor-pointer items-center gap-2 py-2 text-left transition-colors hover:text-primary"
    @click="aberto = !aberto">
    {{ titulo }}
    <Icon
      name="mdi:chevron-right"
      size="26"
      class="shrink-0 text-muted-medium transition-transform duration-500 ease-out motion-reduce:transition-none"
      :class="aberto ? 'rotate-90' : 'group-hover/seta:translate-x-1'" />
  </button>
</template>
