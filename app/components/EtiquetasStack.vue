<script setup lang="ts">
  defineProps({
    itens: { type: Array as PropType<string[]>, required: true },
  })
</script>

<template>
  <ul class="flex flex-wrap gap-2">
    <li
      v-for="item in itens"
      :key="item"
      class="rounded-full border border-border bg-background-dark px-3 py-1 text-xs text-primary">
      {{ item }}
    </li>
  </ul>
</template>
