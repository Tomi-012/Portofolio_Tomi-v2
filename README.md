<div align="center">

# Portfolio Tomi — v2 (React Editorial Edition)

**Website portofolio modern bergaya editorial terang dengan tata letak bento, pencarian cepat lintas konten, dukungan 3 bahasa (`i18next`), serta arsitektur Atomic Design.**

[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-8.5-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![i18next](https://img.shields.io/badge/i18next-27-26A69A?style=for-the-badge&logo=i18next&logoColor=white)](https://www.i18next.com/)

[Live Demo](https://portofolio-tomi-v2.vercel.app/) · [Tampilan](#tampilan-aplikasi) · [Fitur](#fitur-utama) · [Tech Stack](#tech-stack) · [Instalasi](#instalasi--menjalankan-lokal)

<br />

<img src="docs/images/preview-home.png" alt="Portfolio Tomi v2 — Halaman Beranda Editorial" width="100%" />

</div>

---

## Ringkasan

**Portfolio Tomi v2** adalah iterasi kedua website portofolio **Ilham Bustomi (Mas Tomi)** yang mengusung estetika terang bergaya *editorial bento card*. Dibangun dengan **React 19**, **TypeScript 6**, **React Router 8**, **Tailwind CSS v4**, dan **i18next v27**, aplikasi ini dirancang cepat, bersih, dan terstruktur dengan pola komponen **Atomic Design** (`atoms`, `molecules`, dan `layouts`).

---

## Tampilan Aplikasi

<table>
  <tr>
    <td align="center" width="50%" valign="top">
      <img src="docs/images/preview-skills.png" alt="Halaman Keahlian & Featured Works" width="100%" /><br />
      <strong>Keahlian & Karya Pilihan (<code>/skills</code>)</strong><br />
      <sub>Kartu skill interaktif, ikon teknologi, dan ringkasan studi kasus unggulan.</sub>
    </td>
    <td align="center" width="50%" valign="top">
      <img src="docs/images/preview-projects.png" alt="Halaman Katalog 29 Proyek" width="100%" /><br />
      <strong>Katalog Proyek (<code>/projects</code>)</strong><br />
      <sub>Grid 29 proyek dengan modal detail, tag teknologi, serta tautan GitHub dan Live Demo kondisional.</sub>
    </td>
  </tr>
</table>

---

## Fitur Utama

| Fitur | Deskripsi |
| :--- | :--- |
| **Tata Letak Editorial Bento** | Komposisi kartu visual berpadu tipografi tegas (`Barlow`), teks melingkar SVG (*DoubleCurvedText*), dan profil interaktif di beranda. |
| **Pencarian Global di Navbar** | Input pencarian real-time yang langsung menyaring daftar **proyek**, **keahlian**, dan **halaman** dari satu bilah navigasi. |
| **Multi-Bahasa (EN / ID / JP)** | Integrasi `i18next` v27 + `react-i18next` v18 dengan penyimpanan preferensi di `localStorage` dan terjemahan sinkron untuk seluruh 29 proyek. |
| **Katalog 29 Proyek + Modal Detail** | Kartu proyek interaktif dengan modal pratinjau lengkap (gambar, deskripsi terjemahan, daftar tech stack, tombol GitHub, serta tombol Live Demo kondisional). |
| **Arsitektur Atomic Design** | Pemisahan komponen menjadi `atoms` (`BoxLanguage`, `BoxProfile`, `CardLarge`, `CardMedium`, `CardSmall`, `SearchInput`, dll.), `molecules` (`Navbar`, `HeroBanner`, `HeroDetail`), dan `layouts`. |
| **Strict TypeScript & ESLint 10** | Seluruh komponen terketik ketat (*strict mode*, 0 `any`, 0 error & 0 warning lint). |

---

## Tech Stack

| Kategori | Teknologi | Versi |
| :--- | :--- | :--- |
| **UI Library** | React + React DOM | `^19.3.1` |
| **Bahasa** | TypeScript | `~6.0.3` |
| **Routing** | React Router | `^8.5.5` |
| **Styling** | Tailwind CSS + `@tailwindcss/vite` | `^4.3.5` |
| **Internasionalisasi** | `i18next` + `react-i18next` | `^27.2.17` / `^18.0.5` |
| **Ikon** | React Icons | `^5.7.0` |
| **Build Tool** | Vite (Rolldown) + `@vitejs/plugin-react` | `^8.4.6` |
| **Linting** | ESLint + `typescript-eslint` + `react-hooks` | `^10.17.0` |

---

## Struktur Proyek

```text
Portofolio_Tomi-v2/
├── docs/
│   └── images/                      # Tangkapan layar dokumentasi README
├── public/
│   ├── icons/                       # Ikon skill & teknologi
│   ├── images/                      # Aset foto profil & visual latar
│   └── img_projects/                # Thumbnail 29 proyek portofolio
├── src/
│   ├── components/
│   │   ├── commons/
│   │   │   ├── atoms/               # BoxLanguage, BoxProfile, CardSmall/Medium/Large, Modal, SearchInput
│   │   │   └── molecules/           # Navbar, HeroBanner, HeroDetail
│   │   └── layouts/
│   │       └── MainLayout/          # Kerangka halaman utama
│   ├── pages/
│   │   ├── HomePage.tsx             # Beranda editorial bento
│   │   ├── AboutPage.tsx            # Profil & pengalaman
│   │   ├── SkillsPage.tsx           # Daftar skill & kartu unggulan
│   │   ├── ProjectsPage.tsx         # Katalog 29 proyek + modal detail
│   │   └── NotFoundPage.tsx         # Halaman 404
│   ├── routes/
│   │   ├── AppRoutes.tsx            # Definisi konfigurasi route
│   │   └── index.tsx                # Renderer React Router v8
│   ├── styles/
│   │   ├── fonts.css
│   │   └── global.css               # Variabel tema & import Tailwind CSS v4
│   ├── utils/
│   │   ├── Constans.ts              # Data navigasi, skill, & studi kasus
│   │   ├── ProjectsData.ts          # Data terpusat 29 proyek
│   │   └── i18next.ts               # Konfigurasi & kamus EN, ID, JP
│   └── main.tsx
├── eslint.config.js                 # ESLint 10 flat config (`defineConfig`)
├── index.html
├── package.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── vite.config.ts
```

---

## Instalasi & Menjalankan Lokal

### Prasyarat

- **Node.js** `20.19+` atau `22+`
- **npm** `10+`

### Langkah Cepat

```bash
# 1. Clone repositori
git clone https://github.com/Tomi-012/Portofolio_Tomi-v2.git
cd Portofolio_Tomi-v2

# 2. Instal dependensi
npm install

# 3. Jalankan server pengembangan
npm run dev
```

### Daftar Perintah

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Vite dengan HMR |
| `npm run build` | Menjalankan typecheck `tsc -b` lalu mem-build produksi ke `dist/` |
| `npm run preview` | Menjalankan pratinjau lokal dari hasil build produksi |
| `npm run lint` | Menjalankan pemeriksaan ESLint 10 + TypeScript ESLint |

---

## Seri Website Portofolio

| Versi | Tema & Stack | Live Demo | Repositori |
| :--- | :--- | :--- | :--- |
| **V1** | Dark Minimalist · Vue 3 + Tailwind v4 | [portfolio-tomi.vercel.app](https://portfolio-tomi.vercel.app/) | [Portfolio_Tomi](https://github.com/Tomi-012/Portfolio_Tomi) |
| **V2 (Repo ini)** | Light Editorial Bento · React 19 + TypeScript + Tailwind v4 | [portofolio-tomi-v2.vercel.app](https://portofolio-tomi-v2.vercel.app/) | [Portofolio_Tomi-v2](https://github.com/Tomi-012/Portofolio_Tomi-v2) |
| **V3 Raiden Ei** | Electro Violet · React 19 + Framer Motion 15 | [portofolio-tomi-v3-ei.vercel.app](https://portofolio-tomi-v3-ei.vercel.app/) | [Portofolio_Tomi-v3_Ei](https://github.com/Tomi-012/Portofolio_Tomi-v3_Ei) |
| **V3 Yae Miko** | Sakura Pink · React 19 + Framer Motion 15 | [portofolio-tomi-v3-yae.vercel.app](https://portofolio-tomi-v3-yae.vercel.app/) | [Portofolio_Tomi-v3_Yae](https://github.com/Tomi-012/Portofolio_Tomi-v3_Yae) |

---

<div align="center">

Dibuat oleh **[Ilham Bustomi (Mas Tomi)](https://github.com/Tomi-012)**

</div>
