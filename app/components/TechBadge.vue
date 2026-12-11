<template>
  <span class="inline-flex rounded border border-line bg-panel px-2 py-0.5 font-mono text-xs text-fog">
    {{ label }}
  </span>
</template>

<script setup lang="ts">
defineProps<{ label: string }>()
</script>