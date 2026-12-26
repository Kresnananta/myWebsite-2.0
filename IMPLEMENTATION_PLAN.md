# Implementation Plan — `myWebsite_v2.0`

## 1. Product Positioning & Audience
- **Profile**: `Kresnananta` — **Full-Stack Developer & AI Engineer** (centralized data in `src/data/site.ts`).
- **Primary Audience**: Engineering recruiters, hiring managers, and freelance clients.
- **Language**: English (`<html lang="en">`).
- **Deployment Target**: GitHub Pages with custom domain (`.github/workflows/deploy.yml`).
- **Stack**: Astro 7 (`^7.0.6`, Vite 8), Svelte 5 Runes (`@astrojs/svelte ^9.0.1`), Tailwind CSS v4 (`@tailwindcss/vite ^4.3.2`), TypeScript 6 (`strict`).

---

## 2. Reference Audit: `https://honsda.github.io/portfolio/`

Audit terhadap situs referensi (juga dibangun dengan Astro + Svelte) menunjukkan beberapa kekuatan desain yang membuatnya terasa berkelas dan berkarakter, sekaligus beberapa elemen yang sengaja **tidak** kita tiru agar identitas portfolio ini tetap orisinal, mudah dibaca, dan cocok untuk audiens recruiter/klien teknis.

### Elemen yang Diambil sebagai Inspirasi (Diadaptasi)
1. **Skala Editorial & Hero Berwibawa**: Hero tinggi (`min-h-[82svh]`) dengan ruang negatif lega, headline display besar multi-baris di kiri bawah (`clamp`), scroll cue vertikal halus di tepi kanan, serta **Hero Action Strip** terpisah di bawah hero untuk deskripsi singkat + tombol CTA.
2. **Kontras Tipografi Display × Monospace**: Perpaduan judul display berkarakter editorial besar (`leading` rapat) dengan label metadata monospace uppercase ber-tracking lebar (`tracking-[0.16em–0.2em]`).
3. **Architectural Hairline Matrix (`gap-px`)**: Grid proyek dan blok info menggunakan divider hairline 1px tajam (`gap-px` tanpa sudut membulat berlebihan) dengan garis aksen tipis di sisi atas kartu yang aktif/menyapu (`scale-x-0 → scale-x-100`) saat hover.
4. **Kontras Kedalaman Antar-Section**: Pergantian latar permukaan gelap yang sangat halus antar-section (`bg` vs `bg-alt`) dipisahkan border hairline tipis, dengan penutup Contact yang lapang dan fokus.
5. **Scroll Reveal Ringan**: Transisi `fade-up` subtil berbasis `IntersectionObserver` (wajib tunduk pada `prefers-reduced-motion`).

### Elemen yang Sengaja Dibedakan / Dihindari (Anti-Clone & Anti-Slop)
| Aspek di Referensi (`honsda`) | Arah Orisinal `myWebsite_v2.0` | Alasan |
| :--- | :--- | :--- |
| Motif East-Asian / Sumi-e (`Zen Old Mincho`, daun jatuh, gunung vector, insignia glow, rolling serif watermark) | **Architectural Blueprint / Technical Monograph** (hairline coordinate grid, tanda registrasi `+`, struktur presisi tanpa partikel/ilustrasi dekoratif) | Identitas visual benar-benar berbeda dan lebih selaras dengan AI & Systems Engineering |
| Palet `#080808` + paper beige `#E8E4DC` + cool indigo `#7880A8` | **Obsidian Carbon** (`#09090B` / `#0E0E11`) + bone ink `#EEEDE9` + **Machined Brass/Amber** `#D4A359` | Nuansa warna kontras & hangat, tidak menyerupai referensi |
| Body copy monospace `9px–10px` & teks kontras rendah (`#444450`, `#666666`) | Body copy `IBM Plex Sans` `14px–16px`, kontras semua teks memenuhi WCAG AA | Recruiter membaca cepat; keterbacaan tidak boleh dikorbankan |
| `user-select: none` pada `body` | Teks 100% dapat diseleksi | Recruiter sering copy nama, email, atau stack |
| Custom canvas cursor, 3 animasi partikel Svelte, typing CLI loop | Tanpa custom cursor & tanpa typing animation; JS tetap minimal (~18–22 KiB gzip) | Menjaga performa tinggi & bebas gimmick |
| Stat kasual (`∞ Tabs open`), tanpa timeline Experience, proyek hanya link eksternal | **Profile Spec Grid** faktual, timeline **Experience**, filter proyek Svelte 5, dan **case study Markdown** `/projects/[id]/` | Bukti teknis lebih kuat untuk hiring & proyek freelance |

---

## 3. Evolved Visual Direction: Architectural Editorial (Dark-Only)

### 3.1 Color System (`src/styles/global.css`)
- `--color-bg`: `#09090B` (obsidian canvas utama)
- `--color-bg-alt`: `#0E0E11` (band section alternatif untuk ritme kedalaman)
- `--color-surface`: `#131317` (sel matrix, panel interaktif, code block)
- `--color-surface-hover`: `#19191F` (hover state permukaan)
- `--color-border`: `#222228` (1px hairline grid & section divider)
- `--color-border-strong`: `#383842` (border interaktif & tombol sekunder)
- `--color-ink`: `#EEEDE9` (primary warm-bone ink)
- `--color-ink-muted`: `#A0A0AA` (body prose — WCAG AA)
- `--color-ink-subtle`: `#7E7E8A` (metadata/label — WCAG AA)
- `--color-accent`: `#D4A359` (machined technical brass/amber, dipakai hemat untuk penanda koordinat, top bar hover, focus ring, dan kata aksen)

### 3.2 Typography System (3-Role Editorial Pairing)
- **Display (`--font-display`)**: **`Newsreader`** (Google Fonts, optical size, weight `400/500` + `italic`) — memberikan karakter editorial modern ala monograf teknis Barat (berbeda jauh dari `Zen Old Mincho`), dipakai khusus untuk headline Hero dan judul section besar (`clamp(2.25rem, 5vw, 3.75rem)`). *(Alternatif bila ingin murni sans-serif: `IBM Plex Sans` light/medium dengan tracking ketat `-0.035em`.)*
- **Body (`--font-sans`)**: **`IBM Plex Sans`** (`400/500/600`) — tetap tajam dan sangat nyaman dibaca untuk ringkasan, pengalaman kerja, dan artikel case study.
- **Technical Meta & Code (`--font-mono`)**: **`IBM Plex Mono`** (`400/500`, `tabular-nums`) — koordinat section (`01 / WORK`), label uppercase tracking lebar (`0.16em`), filter, tanggal, stack tags, dan blok kode Shiki.

### 3.3 Layout & Grid Rhythm
- Perlebar kontainer utama dari `max-w-[54rem]` menjadi **`max-w-[76rem]` (1216px)** dengan padding responsif (`px-6 sm:px-10`) dan ritme vertikal lega (`py-20 sm:py-28`).
- Halaman case study (`/projects/[id]/`) tetap menjaga lebar baca artikel optimal (`max-w-[46rem]` di dalam kontainer `76rem` atau layout 2 kolom: metadata sticky di kiri pada desktop + prose di kanan).

---

## 4. Section-by-Section Redesign Blueprint

### 4.1 Header (`Header.astro`)
- Sticky full-width hairline bar (`h-16`, `bg-bg/85 backdrop-blur-md border-b border-border`), kontainer `max-w-[76rem]`.
- Kiri: monogram geometris mini (`favicon.svg`) + handle `kresnananta.` dalam monospace uppercase tracking lebar.
- Kanan: tautan navigasi (`About`, `Work`, `Stack`, `Experience`, `Contact`, opsional `Resume`) + mobile menu toggle ringan (hanya tampil `< md` agar layar `360px–375px` tidak sesak saat semua link aktif).

### 4.2 Hero + Bottom Action Strip (`Hero.astro`)
- **Viewport Frame**: `min-h-[82svh]` dengan background **subtle architectural hairline grid** (CSS `linear-gradient` 64px × 64px dengan opacity ~3% dan radial mask lembut — tanpa glow/partikel).
- **Top-Right Spec Block (Desktop)**: blok koordinat statis minimalis dengan penanda `+`:
  - `LOC` — `Indonesia (UTC+7)`
  - `ROLE` — `Full-Stack & AI`
  - `STATUS` — `Open to roles & contracts`
- **Bottom-Left Monumental Display Headline**:
  - Eyebrow mono uppercase: `— KRESNANANTA / FULL-STACK & AI ENGINEERING`
  - `<h1>` `font-display` 3 baris bertingkat (`clamp(2.75rem, 6.8vw, 4.75rem)`, `leading-[0.96]`):
    - Baris 1 (muted/outlined tipis): *Systems & interfaces*
    - Baris 2 (primary ink): *engineered for*
    - Baris 3 (italic + brass accent): *production.*
- **Right-Edge Vertical Scroll Cue**: teks vertikal `SCROLL` + rel hairline tipis menuju `#about` (tanpa animasi saat `prefers-reduced-motion`).
- **Hero Action Strip** (band hairline terpisah tepat di bawah hero):
  - Kiri: 1 kalimat ringkas positioning (`HERO.summary`).
  - Kanan: CTA primer `Selected work ↓` (`border border-ink bg-ink text-bg`) sejajar presisi dengan `CopyEmail.svelte` (`min-w-[7.5rem]`, tanpa pergeseran lebar saat diklik) + tautan `GitHub ↗` & `LinkedIn ↗`.

### 4.3 `01 / ABOUT` — Editorial Profile & Spec Matrix (`AboutSection.astro` — Baru)
- Label koordinat `01 / ABOUT` + judul display `Engineer. Builder. Systems thinker.`
- Grid 2 kolom (`lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16`):
  - **Kiri**: 2–3 paragraf bio singkat & langsung ke inti (end-to-end ownership: typed backend, UI cepat, RAG/eval AI yang terukur). Opsional slot foto monokrom bila nanti diisi di `SITE.avatarUrl` (tersembunyi rapi jika kosong).
  - **Kanan**: **2×2 Hairline Spec Matrix** (`gap-px bg-border border border-border`) berisi fakta teknis yang relevan bagi recruiter (bukan angka gimmick): e.g., `Primary Focus` (`Full-Stack + Applied AI`), `Core Languages` (`TypeScript · Python · SQL`), `Engagement` (`Full-Time & Freelance`), `Timezone` (`UTC+7 · Async Remote`).

### 4.4 `02 / WORK` — Hairline Matrix Grid + Svelte 5 Filter (`ProjectFilter.svelte`)
- Header section 2 sisi: judul display `Selected work.` di kiri + tombol filter kategori (`All`, `AI / LLM`, `Full-Stack`, `Systems`) & counter tabular (`03 / 03`) di kanan.
- **Matrix Grid** (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border`):
  - Setiap sel (`bg-bg hover:bg-surface p-7 sm:p-8 flex flex-col justify-between`) memiliki:
    - **Top accent hairline (`1.5px`)**: menyapu `scale-x-0 → scale-x-100` dengan warna `#D4A359` saat hover; untuk proyek dengan `featured: true` ditampilkan indikator halus `Featured` di baris index (memanfaatkan field `featured` dari schema).
    - Baris atas: `01 / AI · LLM · 2026`.
    - Judul proyek (`font-display` atau `font-sans` medium tajam), ringkasan singkat, dan baris **Outcome** ber-highlight jelas untuk recruiter.
    - Footer kartu: stack tags mono + `Case study →` menuju `/projects/${id}/`.

### 4.5 `03 / STACK` — Band Alternatif + Architecture Spec Inspector (`StackSection.astro`)
- Berada di band `bg-bg-alt border-y border-border` untuk ritme visual ala referensi.
- Bagian atas: judul display `Tools & architecture.` di kiri + panel kanan ringkas berupa **Architecture Spec Switcher** (Svelte 5 island ringan *tanpa* efek ketik palsu — tab instan: `AI Pipeline`, `Full-Stack`, `Infra/CI` yang menampilkan potongan kontrak/arsitektur ringkas, atau bisa dijaga statis jika ingin lebih minimalis).
- Bagian bawah: tabel horizontal hairline (`border-t border-border`) per domain (`AI & LLM Systems`, `Full-Stack Web`, `Infrastructure & Craft`) dengan label mono uppercase di kolom kiri dan daftar item berstruktur di kolom kanan.

### 4.6 `04 / EXPERIENCE` — Structured Career Timeline (`ExperienceSection.astro`)
- Keunggulan dibanding situs referensi untuk audiens recruiter.
- Judul display `Experience.` diikuti daftar ber-divider hairline:
  - Baris judul: Role · Organization + **Location** (mengaktifkan field `item.location` yang sudah ada di `src/data/site.ts`) + `period` (`tabular-nums`).
  - Highlight pencapaian terukur dengan dash monospace.

### 4.7 `05 / CONTACT` & Footer (`ContactSection.astro`, `Footer.astro`)
- Band penutup lapang (`py-28 sm:py-36`), rata tengah (`max-w-2xl mx-auto text-center`), dengan garis koordinat halus di sudut (tanpa watermark teks bergulir).
- Judul display besar `Let's build something reliable.`, 1 paragraf singkat ajakan kolaborasi, tombol sejajar `CopyEmail.svelte` + `mailto:` + tautan eksternal `GitHub ↗` & `LinkedIn ↗`.
- Footer hairline `max-w-[76rem]`: monogram `K.`, lokasi, `Astro · Svelte`, `© YYYY`, `Top ↑`.

### 4.8 Case Study (`/projects/[id]/`) & `404`
- Perbarui tipografi judul dan kontainer `max-w-[76rem]` agar selaras dengan landing page (termasuk metadata grid `Outcome / Stack / Links`, prose Shiki `github-dark-default`, dan kartu navigasi `← Previous` / `Next →` bergaya hairline matrix).
- Tambahkan `noindex` pada `404.astro` dan hapus canonical `/404/`.

---

## 5. Technical & CI/CD Polish Checklist (From WSL Audit)

Item teknis yang ditemukan saat verifikasi WSL dan akan dibereskan bersamaan dengan implementasi redesign:
- [ ] **Fix GitHub Actions pnpm setup**: Tambahkan `"packageManager": "pnpm@12.18.0"` di `package.json` (atau `version: 12` di `.github/workflows/deploy.yml`) agar `pnpm/action-setup@v4` tidak gagal di CI.
- [ ] **Sync `public/favicon.ico`**: Ganti `favicon.ico` bawaan starter Astro dengan versi yang cocok dengan `public/favicon.svg`, atau gunakan `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />` secara bersih.
- [ ] **Konsistensi trailing slash GitHub Pages**: Set `trailingSlash: 'always'` di `astro.config.mjs` dan perbarui semua internal link/canonical proyek menjadi `/projects/${id}/`.
- [ ] **SEO `404.astro`**: Tambahkan prop `noindex?: boolean` di `BaseLayout.astro` agar halaman 404 merender `<meta name="robots" content="noindex" />` tanpa `canonical`/`og:url`.
- [ ] **Aktifkan field schema yang sempat tidak terpakai**: Gunakan `featured` pada `ProjectFilter.svelte` dan `location` pada `ExperienceSection.astro`.
- [ ] **Presisi komponen CTA**: Samakan tinggi border tombol Hero (`border border-ink`), beri `min-w-[7.5rem] justify-center` di `CopyEmail.svelte` agar tidak menggeser layout saat status berubah ke `✓ Copied`, dan samakan penggunaan simbol `↗` untuk link eksternal.
- [ ] **Scroll reveal ringan + a11y**: Tambah helper `IntersectionObserver` kecil di `BaseLayout.astro` dengan fallback otomatis tanpa delay saat `prefers-reduced-motion: reduce` atau JS nonaktif.

---

## 6. Current Status & Execution Phases

### Completed Baseline (Verified on WSL)
- Scaffold Astro 7 + Svelte 5 + Tailwind v4 + Content Layer + 3 sample case studies (`commit dd285a5`).
- Verified di WSL: `pnpm install` (Linux bindings OK), `pnpm astro sync` (0 errors), `pnpm exec tsc --noEmit` (0 errors), `pnpm build` (5 pages, `17.36 KiB` gzip JS), `astro dev --background` smoke test route & ES module islands (all pass).

### Next Implementation Phases (Menunggu Konfirmasi User)
1. **Phase 1 — Design Tokens, Fonts & Base Layout**: Update `BaseLayout.astro` (`Newsreader` + `IBM Plex Sans` + `IBM Plex Mono`, `noindex`, reveal observer), `global.css` (palette obsidian-brass, hairline grid helper, `.reveal`), `astro.config.mjs` (`trailingSlash: 'always'`), `package.json` (`packageManager`), dan favicon.
2. **Phase 2 — Architectural Editorial Landing Page**: Upgrade `Header.astro` (+ mobile nav), `Hero.astro` (full-height frame + bottom action strip), tambah `AboutSection.astro` + `src/data/site.ts` specs, upgrade `ProjectFilter.svelte` (hairline 3-col matrix + top sweep bar + `featured`), `StackSection.astro` (+ optional interactive spec switcher), `ExperienceSection.astro` (+ `location`), `ContactSection.astro`, dan `Footer.astro`.
3. **Phase 3 — Case Study & 404 Alignment**: Selaraskan `src/pages/projects/[id].astro` dan `src/pages/404.astro` dengan tipografi display, kontainer baru, dan trailing slash.
4. **Phase 4 — Full Verification on WSL**: Jalankan ulang `astro sync`, `tsc --noEmit`, `pnpm build`, audit ukuran bundle `dist/`, dan live check di `http://localhost:4321` (desktop & mobile) sebelum user mengisi konten asli & domain kustom.
