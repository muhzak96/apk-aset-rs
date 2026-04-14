# Active Context: SIMARS - Sistem Manajemen Aset Rumah Sakit

## Current State

**App Status**: ✅ Full mobile UI prototype complete (Next.js, no backend yet)

SIMARS adalah aplikasi mobile (web-app) untuk manajemen aset dan berita acara di lingkungan Rumah Sakit, dengan tema warna hijau pastel yang user-friendly untuk manajemen dan petugas lapangan.

## Recently Completed

- [x] Login page dengan branding rumah sakit (gradient hijau, logo SIMARS)
- [x] Dashboard dengan statistik: stat cards, Bar chart, Pie chart, Area chart trend, quick actions, recent activity, approval banner
- [x] Halaman Berita Acara dengan filter, search, status badge, FAB + button
- [x] Modal pemilihan form: "Kerusakan & Pengadaan" vs "Pengadaan saja"
- [x] Form Kerusakan & Pengadaan (3 langkah: Data Kerusakan → Data Pengadaan → Review)
  - Fields: Nomor BA (auto), Tanggal, Unit (picker), Jenis Perangkat (picker), Detail Kerusakan, Foto upload, Penanganan, Rekomendasi (3 pilihan), Keterangan
  - Linked form pengadaan: Detail Kebutuhan, Spesifikasi, Foto, Jumlah (+/-), Keterangan
- [x] Form Pengadaan (standalone): Nomor BA, Nomor BA Kerusakan (opsional), Detail, Spesifikasi, Foto, Jumlah, Keterangan
- [x] Detail Berita Acara: info, approval timeline, status badge, tombol approve/reject
- [x] Halaman Formulir: 9 jenis formulir (Laporan Kendala, User Baru, Update Master, Open Akses, Gangguan Jaringan, Konfigurasi, Monitoring, Backup, Lainnya), SLA info, recent list
- [x] Form detail dinamis untuk tiap formulir dengan field yang relevan
- [x] Halaman Profil: info akun, stats, tab Approval (batch approve/reject), tab Notifikasi (toggle + settings)
- [x] Bottom navigation (4 tab: Dashboard, Berita Acara, Formulir, Profil)
- [x] TopBar component reusable dengan back button, notif badge
- [x] Global CSS: pastel green theme, mobile-first max-width 430px, animasi, card hover

## Current Structure

```
src/
  app/
    page.tsx                    # Login page
    layout.tsx                  # Root layout (SIMARS metadata)
    globals.css                 # Green hospital theme
    dashboard/page.tsx          # Dashboard dengan charts
    berita-acara/
      page.tsx                  # List BA + FAB + modal picker
      form-kerusakan/page.tsx   # Form 3-step Kerusakan+Pengadaan
      form-pengadaan/page.tsx   # Form Pengadaan standalone
      [id]/page.tsx             # Detail BA + approval timeline
    formulir/
      page.tsx                  # Menu 9 formulir + SLA + recent
      [id]/page.tsx             # Form dinamis per jenis formulir
    profil/
      page.tsx                  # Profil + Approval batch + Notifikasi
  components/
    BottomNav.tsx               # 4-tab mobile nav
    TopBar.tsx                  # Sticky header dengan back/notif
```

## Tech Stack

- Next.js 16, React 19, TypeScript, Tailwind CSS 4
- recharts (Bar, Area, Pie charts)
- lucide-react (icons)
- date-fns (installed, not yet heavily used)
- Bun package manager

## Next Steps (Backend Integration)

- [ ] Koneksi ke SQL Server existing (mssql driver atau Prisma)
- [ ] Autentikasi JWT dengan tabel user dari DB existing
- [ ] API routes untuk CRUD Berita Acara
- [ ] API routes untuk CRUD Formulir
- [ ] Push notification (Web Push API / FCM)
- [ ] Upload foto ke storage (local atau cloud)
- [ ] Departemen dari DB (tidak hardcode)
- [ ] Approval workflow dengan notifikasi ke approver

## Design System

- **Primary**: #2d9b6f (hijau RS)
- **Dark**: #145e3f, #1a7a52
- **Soft**: #e8f5ee, #f0fdf4
- **Font**: Geist Sans
- **Max width**: 430px (mobile-first)
- **Corner radius**: rounded-2xl (16px), rounded-3xl (24px)

## Session History

| Date | Changes |
|------|---------|
| Initial | Template created with base setup |
| 2025-04-14 | Full SIMARS mobile app UI: login, dashboard, BA forms, formulir menu, profil+approval, charts |
