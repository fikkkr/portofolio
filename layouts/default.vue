<script setup>
const route = useRoute()

const activeSection = ref('profile')
const sectionIds = ['profile', 'tentang', 'proyek', 'kontak']

let observer

onMounted(() => {
  if (route.path !== '/') return

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      })
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  )

  sectionIds.forEach((id) => {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  })
})

onBeforeUnmount(() => observer?.disconnect())

const navItems = [
  { id: 'profile', label: 'Profil' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'kontak', label: 'Kontak' },
]
</script>

<template>
  <div class="min-h-screen bg-white text-neutral-900
              dark:bg-neutral-950 dark:text-neutral-100
              transition-colors duration-200">
    <!-- Header sticky -->
    <header
      class="sticky top-0 z-40 border-b border-neutral-200 dark:border-neutral-800
             bg-white/80 dark:bg-neutral-950/80 backdrop-blur"
    >
      <div class="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <NuxtLink to="/" class="font-bold tracking-tight">
          Fikkkr
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-6 text-sm">
          <NuxtLink
            v-for="item in navItems"
            :key="item.id"
            :to="`/#${item.id}`"
            class="transition-colors hover:text-black dark:hover:text-white"
            :class="
              activeSection === item.id && route.path === '/'
                ? 'text-black dark:text-white font-semibold'
                : 'text-neutral-500 dark:text-neutral-400'
            "
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>

    <main>
      <slot />
    </main>

    <footer
      class="border-t border-neutral-200 dark:border-neutral-800
             py-8 text-sm text-neutral-500 dark:text-neutral-400"
    >
      <div
        class="max-w-5xl mx-auto px-4 flex flex-col md:flex-row
               items-center justify-between gap-4"
      >
        <p>© {{ new Date().getFullYear() }} Fikri Awalludin Rahmat</p>
        <p class="text-xs">
          Dibuat dengan Nuxt & Tailwind 
        </p>
      </div>
    </footer>
  </div>
</template>