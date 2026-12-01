<template>
  <div v-if="project" class="mx-auto max-w-3xl px-4 py-16 sm:px-6">
    <NuxtLink to="/#proyek" class="font-mono text-xs text-dim hover:text-accent">
      ← Semua proyek
    </NuxtLink>

    <header class="mt-6 border-b border-line pb-8">
      <p class="font-mono text-xs uppercase tracking-widest text-accent">
        {{ project.subtitle }}
      </p>
      <h1 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {{ project.name }}
      </h1>
      <p class="mt-4 leading-relaxed text-fog">{{ project.tagline }}</p>
      <div class="mt-5 flex flex-wrap gap-1.5">
        <TechBadge v-for="t in project.stack" :key="t" :label="t" />
      </div>
      <p class="mt-5 inline-flex rounded border border-line bg-panel px-3 py-1.5 font-mono text-xs text-fog">
        {{ project.status }}
      </p>
    </header>

    <div v-if="project.stats" class="mt-8 grid grid-cols-3 gap-3">
      <div
        v-for="s in project.stats"
        :key="s.label"
        class="rounded-lg border border-line bg-panel p-4 text-center"
      >
        <p class="font-mono text-lg font-semibold text-accent">{{ s.value }}</p>
        <p class="mt-1 font-mono text-xs text-dim">{{ s.label }}</p>
      </div>
    </div>

    <div class="mt-10 space-y-10">
      <section v-for="block in blocks" :key="block.title">
        <h2 class="font-mono text-xs uppercase tracking-widest text-dim">{{ block.title }}</h2>
        <p class="mt-3 leading-relaxed text-fog">{{ block.text }}</p>
      </section>
    </div>

    <footer class="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
      <a
        v-for="link in project.links"
        :key="link.label"
        :href="link.url"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-md border border-line bg-panel px-4 py-2.5 text-sm hover:border-fog"
      >{{ link.label }} ↗</a>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { projects } from '~/data/projects'

const route = useRoute()
const project = projects.find((p) => p.slug === route.params.slug)

if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Proyek tidak ditemukan', fatal: true })
}

const blocks = [
  { title: 'Problem', text: project.sections.problem },
  { title: 'What I built', text: project.sections.built },
  { title: 'How it works', text: project.sections.how },
  { title: 'What I learned', text: project.sections.learned },
]

useSeoMeta({
  title: `${project.name} — Fikri Awalludin Rahmat`,
  description: project.tagline,
})
</script>