# Admin PMB

Fitur Admin PMB dibangun sebagai operations workspace, bukan CRUD master data. Semua halaman berada di namespace `/admin`, sehingga implementasi dan alur Camaba tetap terpisah.

## Alur data

Komponen hanya mengakses data melalui React Query hooks di `hooks/use-admin-data.ts`. Hooks memanggil `services/admin.service.ts`, yang saat ini menggunakan data pada folder `mocks` ketika `NEXT_PUBLIC_USE_MOCK_API` aktif.

Saat Laravel REST API tersedia, kontrak yang telah disiapkan adalah:

- `GET /admin/pmb/dashboard`
- `GET /admin/pmb/applicants`
- `GET /admin/pmb/applicants/:id`
- `POST /admin/pmb/applicants/:id/review`

Matikan mock mode untuk mengarahkan service ke Axios client yang sama dengan fitur PMB lain. Service mengharapkan dokumen JSON:API dan menormalisasi `attributes`, `relationships`, serta `included` sebelum data diteruskan ke komponen.

## Area kerja

- **Command Center**: ringkasan kondisi PMB, pekerjaan prioritas, funnel, tren, dan aktivitas terbaru.
- **Work Queue**: pencarian lintas identitas, smart view, filter status/tahap/prioritas, serta akses cepat ke detail pendaftar.
- **Applicant Workspace**: dokumen, data formulir, timeline, SLA, catatan internal, dan Decision Center dengan validasi Zod.
- **Monitoring**: tren operasional, kesehatan SLA, kapasitas tim, dan insight yang bisa langsung ditindaklanjuti.
