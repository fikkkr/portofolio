Draft Konten & Struktur — Website Portofolio (Nuxt)
Pemilik: Fikri Awalludin Rahmat (Fik / Awall)
Role split: blog-fikkkr.vercel.app = proses belajar (learning in public) · web porto = hasil & kemampuan (bukti kerja)
Konvensi bahasa: UI & label = Indonesia · deskripsi proyek, About & pitch = English (teks yang tampil di web sudah sesuai konvensi ini)
Semua teks di bawah siap copy-paste. Bagian [...] adalah placeholder yang harus kamu isi sendiri (daftar lengkap ada di akhir file).

1. Struktur Halaman (Nuxt)
text
portfolio/
├─ pages/
│  ├─ index.vue              # Home: Hero + Proyek unggulan + Prestasi mini + Kontak singkat
│  ├─ proyek/
│  │  ├─ index.vue           # Daftar semua proyek (grid kartu)
│  │  └─ [slug].vue          # Detail 1 proyek (case study penuh)
│  ├─ tentang.vue            # About + Skill + Prestasi lengkap
│  └─ kontak.vue             # Kontak + link sosial
├─ components/
│  ├─ ProjectCard.vue        # Kartu proyek di grid
│  ├─ TechBadge.vue          # Badge tech stack
│  └─ SectionTitle.vue
└─ content/
   └─ proyek/                # 1 file .md per proyek (Nuxt Content)
      ├─ komunitas.md
      ├─ laravel-auto-crud.md
      ├─ absensi-pesantren.md
      └─ personal-dev-space.md
Navigasi header (4 item saja): Beranda · Proyek · Tentang · Kontak
Footer: email + 3 ikon sosial + satu baris: Dibuat dengan Nuxt & Tailwind — tanpa template AI.

2. Hero (halaman index, bagian atas)
Badge kecil di atas nama (UI, Indonesia):
Student Developer · SMK Marhas Margahayu, Bandung

Headline (H1):

Fikri Awalludin Rahmat.
I build systems that work — then I take them apart to understand why they work.

Subheadline (1–2 kalimat):

Fullstack developer who believes the process matters as much as the result: build, break, understand, rebuild. Focused on TypeScript & PHP, currently conquering Vue through Nuxt.

CTA (2 tombol, UI Indonesia):

[Lihat Proyek →] → #proyek
[Email Saya] → [EMAIL]
Link sekunder (teks kecil, Indonesia):
Baca proses belajarku di blog → blog-fikkkr.vercel.app

3. Proyek (bagian terpenting — urutan dari yang paling menjual)
Format tiap kartu di grid: Nama · 1 kalimat masalah → solusi · badge stack · link Live / GitHub.
Halaman detail per proyek memakai struktur case study: Problem → What I built → How it works → What I learned → Link.

3.1 KOMUNITAS — LKS Nasional 2026
Stack: Bun · Hono · TypeScript · Supabase
Card (1 sentence):
The system I built for LKS Nasional 2026 — shipped fast, fully TypeScript, with Supabase as the backend.
Detail page description:
KOMUNITAS is the project I prepared for LKS Nasional 2026. The challenge was not just "does it work" but "does it work under competition-deadline pressure". I chose Bun for its fast startup, Hono for being lightweight with clean type-safety, and Supabase so I wouldn't have to build auth + a database from scratch while the clock was running out.
What I built: [FEATURE 1, e.g. authentication & member management], [FEATURE 2], [FEATURE 3]. The moment I remember most: [1 concrete lesson, e.g. debugging a realtime subscription 2 hours before the presentation].
Status: [RESULT / RANK / NATIONAL FINALIST — fill in with the official result]
Links: [DEMO] · [REPO]
Catatan (internal): ini proyek #1 di grid. Kalau ada foto dokumentasi event, pakai sebagai gambar hero halaman detail.
3.2 Laravel Auto CRUD — open source contribution
Stack: Laravel · PHP · [Artisan Console / your choice]
Card (1 sentence):
Open source contribution: an Auto CRUD generator for a Laravel devtools package that scaffolds from the database schema — 6,283 lines of code.
Detail page description:
The davingm/laravel repo brings Nuxt-like conventions to Laravel: file-based auto routing, payload hydration, and client navigation — still on Blade. My contribution: designing the Auto CRUD generator v0.1.0-alpha for its devtools package.
The generator reads the database schema (through a Schema Inspector), then produces a complete CRUD from it — so developers no longer write create/read/update/delete boilerplate for every new table.
What this PR covers: [POINT 1, e.g. column type → form field detection], [POINT 2, e.g. relation handling], [POINT 3, e.g. tests]. Change size: +6,283 / −632 lines — the biggest PR I've ever made.
What I learned: reading someone else's codebase, structuring a PR that can actually be reviewed, and writing code that must match the repo owner's style — not mine.
Links: [PR LINK on github.com/fikkkr] · Upstream repo: davingm/laravel
Catatan (internal): ini "proyek kece" kamu — kontribusi open source nyata jarang dimiliki siswa SMK. Taruh sebagai proyek #2 atau bahkan sejajar #1.
3.3 Sistem Absensi Pesantren
Stack: Laravel · PHP · [MySQL?] · [add: Tailwind/Blade?]
Card (1 sentence):
Replacing paper-based attendance in a pesantren with a digital system — automatic recaps, print-ready reports.
Detail page description:
Manual attendance is slow and prone to lost records. I built a Laravel-based attendance system: recording presence [INPUT METHOD: pick / scan / click per class], daily-weekly-monthly recaps, and exportable reports for the teachers (ustadz).
Technical challenge I remember: [EXAMPLE: syncing data over weak network / recap table design / initial student data import].
Status: [IN USE AT ... / DEMO ONLY] — if it's actually in use, put the number in: "used by ±[N] students at [PLACE NAME]".
Links: [DEMO] · [REPO] · [SCREENSHOT]
Catatan (internal): proyek dengan pengguna nyata (kalau ada) lebih berharga daripada skor teknis. Tekankan siapa yang memakainya.
3.4 Personal Developer Space (blog ini sendiri)
Stack: Next.js · TypeScript · Tailwind CSS · MDX
Card (1 sentence):
My open-learning workspace: case studies, a tech matrix, and GitHub telemetry that lives on its own.
Detail page description:
I treat my own website as a lab. This blog is built with Next.js + MDX, and I use its features as playgrounds for concepts I read about: featured case studies, an interactive toolkit, and a GitHub API integration for "live telemetry".
Why it's in my portfolio? Because it proves I can maintain a long-term product — not just ship a project and walk away. [N] refactors, [N] new features, and it's still running.
Links: blog-fikkkr.vercel.app · [REPO]
Kandidat cadangan (kalau mau grid 6, kartu bahasa English juga):

aplikasi-pembayaran-uang-kas — a digital cash-tracking app that makes the treasurer's job easier (SCSS)
sistem-parkir — a parking management app (PHP)
4. Tentang / About (halaman tentang)
Paragraf pembuka:

I'm Fikri Awalludin Rahmat — most people call me Fik or Awall. A student at SMK Marhas Margahayu, Bandung, more interested in how things work than how things look impressive.

Paragraf filosofi:

My way of learning is simple: build, break, understand, rebuild. I take the thing apart, see why it broke, understand the cause, then build it again — better. That's why my blog has as many failure notes as success notes — that's where the learning lives.

Paragraf arah (sekarang):

Right now I'm focused on two worlds: the TypeScript ecosystem (Next.js, Hono, and now Nuxt) and PHP (Laravel). Short-term goal: [E.G. industrial class / internship / next year's LKS]. Long-term goal: become an engineer whose systems can be accounted for — not just shown off.

Foto: 1 foto potret rapi (bukan foto selfie wajib, tapi harus ada wajah — membangun kepercayaan).

5. Skill / Tech Stack (halaman tentang, bagian bawah)
Jangan grafik persentase. Grup, lalu tandai level dengan kata (label UI tetap Indonesia):

Harian (dipakai di proyek nyata):
TypeScript · JavaScript · PHP · Laravel · Next.js · React · Tailwind CSS · Git & GitHub · HTML/CSS

Sedang dalam proses (buktinya akan datang):
Nuxt · Vue · Bun · Hono · Supabase · Figma

Baru menyentuh:
[ISI: mis. Docker? Node backend? Python?]

Kalimat pengantar bagian ini (English):
"I don't believe in 90% skill bars. How to read this: daily = shipped to real projects; in progress = I'm building something with it right now."

6. Prestasi (halaman tentang, atau strip di index)
Format timeline, dari terbaru (isi English):

LKS Nasional 2026 — [POSITION/RESULT: e.g. National Finalist / Rank X]. Built KOMUNITAS: a Bun, Hono, TypeScript, and Supabase system under competition format. [YEAR]
[OTHER COMPETITION] — [POSITION]. [YEAR]
Open source contribution — Auto CRUD v0.1.0-alpha PR accepted into davingm/laravel (+6,283 lines). [YEAR]
Catatan: kalau baru ada 1–2 item, jangan buat halaman terpisah — jadikan strip kecil di halaman index saja, supaya halaman tidak terasa "kosong tapi dibuat-buat".

7. Kontak (halaman kontak + footer)
Headline (English):

Looking for someone who builds systems — and understands them?

Body (2–3 kalimat, English):

I'm open to internships, small freelance projects, and mentoring. The fastest way to reach me is email — I usually reply within 24 hours.

Daftar kontak (label UI Indonesia):

Email: [EMAIL]
GitHub: github.com/fikkkr
LinkedIn: linkedin.com/in/fikri-student-754419448
Instagram: @fikrrmt
X/Twitter: @wallsmm_
Tombol utama (UI Indonesia): [Email Saya] (mailto: langsung)
Link sekunder (UI Indonesia): CV — [LINK CV PDF, kalau belum ada: wajib dibuat]

8. Bagian Ekstra — penjelasan opsi (yang kamu minta)
Kamu minta dijelaskan dulu. Ini perbandingan 4 opsi + rekomendasiku:

Opsi A — Prestasi LKS sebagai strip di index ⭐ (rekomendasiku)
Bentuknya: 1 baris kecil di halaman index, di bawah proyek: 🏆 LKS Nasional 2026 — [status] · Lihat perjalanan di blog →
Kenapa: LKS-mu itu modal terbesar, tapi sudah tercakup di proyek #1 (KOMUNITAS) dan di halaman Tentang. Strip kecil cukup untuk memberi sinyal — halaman prestasi terpisah hanya perlu kalau kamu punya 3+ prestasi.
Usaha: sangat kecil. Risiko: hampir nol.
Opsi B — Tech Matrix interaktif
Bentuknya: grid kartu teknologi yang bisa diklik → expand menampilkan "apa yang sudah kubuat dengan ini + link buktinya".
Kenapa menarik: ini identitas blog-mu, dan versi interaktif di Nuxt jadi demo skill Vue-mu (state, transisi, komponen).
Kenapa bisa ditunda: butuh effort komponen paling besar di antara semua opsi, dan blog-mu sudah punya versinya — porto bisa "terasa kembar" kalau tidak hati-hati.
Saran: buat di fase 2 setelah web porto rilis dan konten dasar aman.
Opsi C — Testimoni / Quote
Bentuknya: 1–2 blok kutipan dari guru, mentor LKS, atau pemakai sistem absensi pesantren (teks kutipan ikut konvensi: guru Indonesia → tampil apa adanya dalam bahasa Indonesia).
Kenapa kuat: sosial bukti dari orang nyata lebih meyakinkan daripada apapun yang kamu tulis tentang dirimu sendiri — apalagi untuk siswa SMK yang belum punya riwayat kerja.
Syarat: kamu harus benar-benar punya orang yang mau berkata (guru produktif SMK atau pihak pesantren biasanya bersedia). Kredibilitas: pakai nama + jabatan + foto (kalau izin), jangan anonim.
Saran: aktifkan kalau sudah dapat izin & teksnya. Sampai itu terkumpul, lewati dulu.
Opsi D — Tanpa tambahan apa-apa
Bentuknya: footer hanya berisi link blog: Proses belajarku → blog-fikkkr.vercel.app.
Kenapa valid: role split-nya bersih — porto menampilkan hasil, blog menampilkan proses. Web tetap terasa lengkap karena 6 bagian utama sudah menutup semua kebutuhan recruiter.
Saran: ini pilihan aman kalau kamu ingin rilis cepat minggu ini juga.
Ringkasan
Opsi
Effort
Nilai tambah
Kapan
A. Strip LKS di index	5 menit	Tinggi	Sekarang
C. Testimoni	Sedang (butuh izin orang)	Tinggi kalau ada nama nyata	Sebelum rilis, kalau sudah dapat
B. Tech Matrix interaktif	Besar	Sedang-servis tinggi (demo Vue)	Fase 2 setelah rilis
D. Blog link saja	1 menit	Rendah-servis	Selalu di footer, sebagai pengganti/pelengkap

Setup yang kurawakan: A (strip LKS) aktif sekarang + D (blog link di footer) + C menyusul kalau testimoni sudah terkumpul. B masuk roadmap fase 2.

9. Placeholder yang harus kamu isi (checklist)
[EMAIL] — email yang mau dipublikasi (sarankan: email khusus kerja, bukan email game)
[FEATURE 1-3] di KOMUNITAS — fitur apa saja yang benar-benar jadi
[RESULT / RANK] — hasil resmi LKS Nasional 2026
[DEMO] / [REPO] / [PR LINK] — link GitHub PR Auto CRUD-mu (ambil dari tab Pull Requests di profil-mu)
[INPUT METHOD] + [IN USE AT ...] di Absensi Pesantren — cara pakai & pengguna nyata
[OTHER COMPETITION] + [YEAR] — prestasi lain selain LKS
[SHORT-TERM GOAL] di About — magang? kelas industri?
[LINK CV PDF] — buat 1 halaman CV, ini penting untuk melamar magang
Foto potret + screenshot tiap proyek (minimal 1 gambar hero per proyek)
Tips konsistensi: di KOMUNITAS & prestasi, istilah "LKS Nasional 2026" dan "SMK Marhas Margahayu" boleh tetap pakai nama aslinya di teks English (nama proper tidak diterjemahkan).

10. Urutan pengerjaan yang kurawakan
npx nuxi@latest init portfolio + Tailwind CSS + @nuxt/content (untuk proyek .md)
Bangun pages/index.vue dengan konten Hero + 4 kartu proyek + strip LKS + footer (Opsi A+D)
Bangun pages/proyek/[slug].vue — 1 halaman case study per proyek
Isi content/proyek/*.md dari draft di atas (mulai dari laravel-auto-crud.md — kontennya paling lengkap)
pages/tentang.vue + pages/kontak.vue
Deploy ke Vercel (sama seperti blog-mu), domain: [PILIH: fik.dev-porto / fikkkr.dev / ...]
Fase 2: Tech Matrix interaktif (Opsi B) + testimoni (Opsi C)