<template>
  <article class="group flex h-full flex-col rounded-lg border border-line bg-panel p-5 transition-colors hover:border-fog sm:p-6">
    <div class="flex items-baseline justify-between gap-3">
      <span class="font-mono text-xs text-dim">{{ String(project.featured).padStart(2, '0') }}</span>
      <span class="font-mono text-xs text-dim">{{ project.subtitle }}</span>
    </div>

    <h3 class="mt-3 text-lg font-semibold text-mist group-hover:text-accent">
      <NuxtLink :to="`/proyek/${project.slug}`">{{ project.name }}</NuxtLink>
    </h3>

    <p class="mt-2 flex-1 text-sm leading-relaxed text-fog">{{ project.tagline }}</p>

    <div class="mt-4 flex flex-wrap gap-1.5">
      <TechBadge v-for="t in project.stack" :key="t" :label="t" />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{ project: Project }>()
</script>