# Data PMB

Alur data dibuat konsisten untuk mode dummy maupun API:

`component → React Query hook → service → schema/mapper → UI model`

## Mode dummy

Gunakan konfigurasi berikut selama backend belum tersedia:

```env
NEXT_PUBLIC_USE_MOCK_API=true
```

Data landing dan program studi berada di `mocks/pmb-landing.mock.ts`. Hasil
registrasi serta progres dashboard berada di `mocks/registration.mock.ts`.
Pilihan studi dan sesi pendaftar disimpan di `localStorage` dengan validasi Zod,
sedangkan password tidak pernah disimpan.

## Beralih ke API Laravel

Setelah endpoint tersedia, ubah konfigurasi:

```env
NEXT_PUBLIC_USE_MOCK_API=false
NEXT_PUBLIC_API_URL=https://domain-api.example/api
```

Kontrak endpoint yang sudah disiapkan:

- `GET /pmb/landing` untuk profil kampus, gelombang, biaya, dan program studi.
- `POST /pmb/register` untuk membuat akun calon mahasiswa.
- `GET /pmb/camaba/dashboard` untuk status dan progres pendaftaran.

Respons landing mengikuti schema di `schemas/pmb-landing.schema.ts`. Jika
kontrak backend berubah, cukup sesuaikan schema, mapper, atau service terkait;
komponen UI tidak perlu ditulis ulang.
