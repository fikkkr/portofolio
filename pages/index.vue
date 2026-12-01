<script setup>
useHead({
  title: 'Fikri Awalludin Rahmat — Student Developer',
  meta: [
    {
      name: 'description',
      content:
        'Portfolio Fikri Awalludin Rahmat — student developer di SMK Marhas Margahayu, Bandung. Build systems, understand them.',
    },
  ],
})

// ============ PROYEK ============
// Mengambil dari content/proyek/*.md (kalau @nuxt/content sudah terpasang).
// Kalau belum ada file .md-nya, ganti pakai array statis di bawah.
const { data: projects } = await useAsyncData('home-projects', () =>
  queryContent('proyek').sort({ order: 1 }).find()
)

// Fallback (kalau belum pakai @nuxt/content, uncomment dan hapus useAsyncData di atas)
// const projects = ref([
//   {
//     _path: '/proyek/komunitas',
//     title: 'KOMUNITAS — LKS Nasional 2026',
//     description: 'The system I built for LKS Nasional 2026 — shipped fast, fully TypeScript, Supabase as backend.',
//     stack: ['Bun', 'Hono', 'TypeScript', 'Supabase'],
//     demo: '#', repo: '#',
//   },
//   // ...
// ])

// ============ SKILL ============
const dailySkills = [
  'TypeScript', 'JavaScript', 'PHP', 'Laravel', 'Next.js',
  'React', 'Tailwind CSS', 'Git & GitHub', 'HTML/CSS',
]
const inProgressSkills = ['Nuxt', 'Vue', 'Bun', 'Hono', 'Supabase', 'Figma']
const touchedSkills = ['Docker (dasar)', 'Node.js backend', 'Python (dasar)']

// ============ PRESTASI ============
const achievements = [
  {
    title: 'LKS Nasional 2026',
    position: '[POSITION / RESULT]',
    description: 'Built KOMUNITAS — Bun, Hono, TypeScript, Supabase system.',
    year: '2026',
  },
  {
    title: 'Open Source — Auto CRUD v0.1.0-alpha',
    position: 'Merged PR into davingm/laravel',
    description: '+6,283 lines. Auto CRUD generator.',
    year: '2025',
  },
]

// ============ KONTAK ============
const EMAIL = 'fikri@example.com' // GANTI
const CV_URL = '/cv.pdf'
const contacts = [
  { label: 'Email', value: 'fikrimarhas11@gmail.com', href: `mailto:${EMAIL}` },
  { label: 'GitHub', value: 'fikkkr', href: 'https://github.com/fikkkr' },
  { label: 'LinkedIn', value: 'fikri-student', href: 'https://linkedin.com/in/fikri-student-754419448' },
  { label: 'Instagram', value: '@fikrrmt', href: 'https://instagram.com/fikrrmt' },
  { label: 'X / Twitter', value: '@wallsmm_', href: 'https://x.com/wallsmm_' },
]
</script>

<template>
  <div>
    <!-- ============================================
         SECTION 1 — PROFILE
    ============================================ -->
    <section
      id="profile"
      class="scroll-mt-20 min-h-[calc(100vh-4rem)] flex items-center"
    >
      <div class="max-w-5xl mx-auto px-4 py-16 w-full">
        <div class="grid md:grid-cols-3 gap-10 items-center">
          <div class="md:col-span-1 flex justify-center md:justify-start">
            <img
              src="/images/fikri.jpg"
              alt="Fikri Awalludin Rahmat"
              class="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover
                     ring-4 ring-neutral-200 dark:ring-neutral-800"
            />
          </div>

          <div class="md:col-span-2 space-y-4">
            <p class="text-sm font-medium text-neutral-500 dark:text-neutral-400">
              Student Developer · SMK Marhas Margahayu, Bandung
            </p>
            <h1 class="text-4xl md:text-5xl font-bold tracking-tight">
              Fikri Awalludin Rahmat.
            </h1>
            <p class="text-lg md:text-xl text-neutral-700 dark:text-neutral-300 max-w-2xl">
              I build systems that work — then I take them apart to understand
              <em>why</em> they work.
            </p>
            <div class="flex flex-wrap gap-3 pt-2">
              <a
                href="#proyek"
                class="px-5 py-2.5 bg-black text-white dark:bg-white dark:text-black
                       font-medium rounded-lg hover:opacity-80 transition"
              >
                Lihat Proyek →
              </a>
              <a
                :href="`mailto:${EMAIL}`"
                class="px-5 py-2.5 border border-neutral-300 dark:border-neutral-700
                       font-medium rounded-lg hover:bg-neutral-100
                       dark:hover:bg-neutral-800 transition"
              >
                Email Saya
              </a>
            </div>
            <p class="text-xs text-neutral-500 dark:text-neutral-400 pt-2">
              Baca proses belajarku di
              <NuxtLink
                to="https://blog-fikkkr.vercel.app"
                target="_blank"
                class="underline hover:text-black dark:hover:text-white"
              >
                blog-fikkkr
              </NuxtLink>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         SECTION 2 — TENTANG
    ============================================ -->
    <section
      id="tentang"
      class="scroll-mt-20 border-t border-neutral-200 dark:border-neutral-800"
    >
      <div class="max-w-5xl mx-auto px-4 py-20 space-y-12">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold tracking-tight">Tentang</h2>
        </div>

        <div class="space-y-4 text-neutral-700 dark:text-neutral-300 max-w-3xl">
          <p>
            I'm Fikri Awalludin Rahmat — most people call me Fik or Awall. A
            student at SMK Marhas Margahayu, Bandung, more interested in
            <strong>how things work</strong> than how things look impressive.
          </p>
          <p>
            My way of learning is simple:
            <strong>build, break, understand, rebuild</strong>. I take the thing
            apart, see why it broke, understand the cause, then build it again
            better. That's why my blog has as many failure notes as success
            notes — that's where the learning lives.
          </p>
          <p>
            Right now I'm focused on two worlds: the TypeScript ecosystem
            (Next.js, Hono, and now Nuxt) and PHP (Laravel). Short-term goal:
            <em>[ISI: magang / kelas industri / LKS berikutnya]</em>.
          </p>
        </div>

        <!-- Skill -->
        <div class="space-y-6">
          <h3 class="text-xl font-bold">Skill & Tech Stack</h3>
          <p class="text-sm text-neutral-500 dark:text-neutral-400 max-w-2xl">
            I don't believe in 90% skill bars. <strong>Daily</strong> = shipped to
            real projects; <strong>in progress</strong> = I'm building something
            with it right now.
          </p>

          <div class="space-y-5">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Harian
              </p>
              <div class="mt-2 flex flex-wrap gap-2">
                <span
                  v-for="s in dailySkills"
                  :key="s"
                  class="px-3 py-1 text-sm rounded-full
                         bg-black text-white dark:bg-white dark:text-black"
                >
                  {{ s }}
                </span>
              </div>
            </div>
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Sedang dalam proses
              </p>
              <div class="mt-2 flex flex-wrap gap-2">
                <span
                  v-for="s in inProgressSkills"
                  :key="s"
                  class="px-3 py-1 text-sm rounded-full
                         bg-neutral-200 text-neutral-800
                         dark:bg-neutral-800 dark:text-neutral-200"
                >
                  {{ s }}
                </span>
              </div>
            </div>
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Baru menyentuh
              </p>
              <div class="mt-2 flex flex-wrap gap-2">
                <span
                  v-for="s in touchedSkills"
                  :key="s"
                  class="px-3 py-1 text-sm rounded-full
                         border border-neutral-300 dark:border-neutral-700
                         text-neutral-600 dark:text-neutral-400"
                >
                  {{ s }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Prestasi -->
        <div class="space-y-6">
          <h3 class="text-xl font-bold">Prestasi</h3>
          <ul class="space-y-6 border-l-2 border-neutral-200 dark:border-neutral-800 pl-6">
            <li v-for="a in achievements" :key="a.title" class="relative">
              <span
                class="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full
                       bg-black dark:bg-white"
              ></span>
              <div class="flex flex-wrap items-baseline gap-x-3">
                <h4 class="font-semibold">{{ a.title }}</h4>
                <span class="text-sm text-neutral-500">{{ a.year }}</span>
              </div>
              <p class="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                {{ a.position }}
              </p>
              <p class="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                {{ a.description }}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ============================================
         SECTION 3 — PROYEK
    ============================================ -->
    <section
      id="proyek"
      class="scroll-mt-20 border-t border-neutral-200 dark:border-neutral-800
             bg-neutral-50 dark:bg-neutral-900/50"
    >
      <div class="max-w-5xl mx-auto px-4 py-20 space-y-10">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold tracking-tight">Proyek</h2>
          <p class="mt-2 text-neutral-600 dark:text-neutral-400">
            Hal-hal yang sudah dan sedang saya kerjakan.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <NuxtLink
            v-for="p in projects"
            :key="p._path"
            :to="p._path"
            class="group block rounded-xl border border-neutral-200 dark:border-neutral-800
                   bg-white dark:bg-neutral-900 p-6
                   hover:border-neutral-400 dark:hover:border-neutral-600
                   hover:shadow-lg transition-all"
          >
            <h3 class="text-lg font-bold group-hover:underline">
              {{ p.title }}
            </h3>
            <p class="mt-2 text-sm text-neutral-600 dark:text-neutral-400 line-clamp-3">
              {{ p.description }}
            </p>
            <div class="mt-4 flex flex-wrap gap-1.5">
              <span
                v-for="tech in p.stack || []"
                :key="tech"
                class="text-xs px-2 py-0.5 rounded
                       bg-neutral-100 dark:bg-neutral-800
                       text-neutral-700 dark:text-neutral-300"
              >
                {{ tech }}
              </span>
            </div>
            <p class="mt-4 text-sm font-medium group-hover:translate-x-1 transition-transform">
              Lihat case study →
            </p>
          </NuxtLink>
        </div>

        <p
          v-if="!projects || projects.length === 0"
          class="text-sm text-neutral-500 italic"
        >
          Belum ada proyek di-isi. Tambah file di
          <code class="px-1 py-0.5 bg-neutral-200 dark:bg-neutral-800 rounded">
            content/proyek/*.md
          </code>.
        </p>
      </div>
    </section>

    <!-- ============================================
         SECTION 4 — KONTAK
    ============================================ -->
    <section
      id="kontak"
      class="scroll-mt-20 border-t border-neutral-200 dark:border-neutral-800"
    >
      <div class="max-w-5xl mx-auto px-4 py-20 space-y-10">
        <div class="max-w-2xl">
          <h2 class="text-3xl md:text-4xl font-bold tracking-tight">
            Looking for someone who builds systems — and understands them?
          </h2>
          <p class="mt-4 text-neutral-700 dark:text-neutral-300">
            I'm open to internships, small freelance projects, and mentoring.
            The fastest way to reach me is email — I usually reply within 24
            hours.
          </p>
        </div>

        <a
          :href="`mailto:${EMAIL}`"
          class="inline-block px-6 py-3 bg-black text-white dark:bg-white dark:text-black
                 font-medium rounded-lg hover:opacity-80 transition"
        >
          Email Saya
        </a>

        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-3">
            Kontak & Sosial
          </p>
          <ul class="divide-y divide-neutral-200 dark:divide-neutral-800
                     border-y border-neutral-200 dark:border-neutral-800
                     max-w-2xl">
            <li
              v-for="c in contacts"
              :key="c.label"
              class="flex items-center justify-between py-3 gap-4"
            >
              <span class="text-sm text-neutral-500 w-28 shrink-0">
                {{ c.label }}
              </span>
              <a
                :href="c.href"
                target="_blank"
                rel="noopener"
                class="text-sm font-medium hover:underline break-all text-right"
              >
                {{ c.value }}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <a
            :href="CV_URL"
            target="_blank"
            rel="noopener"
            class="text-sm font-medium underline hover:text-black dark:hover:text-white"
          >
            Unduh CV (PDF) →
          </a>
        </div>
      </div>
    </section>
  </div>
</template>