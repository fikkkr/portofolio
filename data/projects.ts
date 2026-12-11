export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  slug: string
  name: string
  subtitle: string
  stack: string[]
  tagline: string
  status: string
  featured: number
  sections: {
    problem: string
    built: string
    how: string
    learned: string
  }
  stats?: { value: string; label: string }[]
  links: ProjectLink[]
}

export const projects: Project[] = [
  {
    slug: 'laravel-auto-crud',
    name: 'Laravel Auto CRUD',
    subtitle: 'Open source contribution · v0.1.0-alpha',
    stack: ['Laravel', 'PHP', 'Artisan Console'],
    tagline: 'An Auto CRUD generator that scaffolds from the database schema — 6,283 lines of code.',
    status: 'Merged into davingm/laravel',
    featured: 2,
    sections: {
      problem:
        'The davingm/laravel repo brings Nuxt-like conventions to Laravel. Its devtools package needed a way to stop developers from hand-writing CRUD boilerplate for every new table.',
      built:
        'An Auto CRUD generator: it reads the database schema through a Schema Inspector, then produces a complete create / read / update / delete flow from it.',
      how:
        'The generator inspects the schema first, maps each table to its CRUD surface, and emits code that follows the repo conventions — not mine.',
      learned:
        "Reading someone else's codebase, structuring a PR that can be reviewed, and writing code that must match the repo owner's style.",
    },
    stats: [
      { value: '+6,283', label: 'lines added' },
      { value: '-632', label: 'lines removed' },
      { value: 'v0.1.0-alpha', label: 'release' },
    ],
    links: [
      { label: 'View the PR', url: 'https://github.com/fikkkr/laravel' },
      { label: 'Upstream repo', url: 'https://github.com/davingm/laravel' },
    ],
  },
  {
    slug: 'komunitas',
    name: 'KOMUNITAS',
    subtitle: 'LKS Nasional 2026',
    stack: ['Bun', 'Hono', 'TypeScript', 'Supabase'],
    tagline: 'The system I built for LKS Nasional 2026 — shipped fast, fully TypeScript, with Supabase as the backend.',
    status: 'Built for LKS Nasional 2026',
    featured: 1,
    sections: {
      problem:
        "The challenge was not just 'does it work' but 'does it work under competition-deadline pressure'.",
      built:
        'A working system assembled, tested, and demo-ready within the competition window. // TODO: isi [FEATURE 1-3] aslimu',
      how:
        "Bun for its fast startup, Hono for lightweight type-safety, and Supabase so I wouldn't build auth + database from scratch while the clock was running out.",
      learned:
        'Deadlines teach you to pick boring, reliable tools — and to treat "done" as a feature, not a compromise.',
    },
    links: [
      { label: 'GitHub', url: 'https://github.com/fikkkr' },
    ],
  },
  // absensi-pesantren & personal-dev-space: isi pola yang sama,
  // teksnya tinggal salin dari draft di download/portofolio-nuxt-konten.md
]