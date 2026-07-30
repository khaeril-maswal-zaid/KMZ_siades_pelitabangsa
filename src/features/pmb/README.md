# Data Landing PMB

Alur data dibuat tetap sama untuk mode dummy maupun API:

`component → React Query hook → service → Zod schema → mapper → UI model`

## Mode dummy

Gunakan konfigurasi berikut selama backend belum tersedia:

```env
NEXT_PUBLIC_USE_MOCK_API=true
```

Data dummy berada di `mocks/pmb-landing.mock.ts` dan sengaja menggunakan format
JSON `snake_case` seperti respons Laravel.

## Beralih ke API Laravel

Setelah endpoint tersedia, ubah konfigurasi:

```env
NEXT_PUBLIC_USE_MOCK_API=false
NEXT_PUBLIC_API_URL=https://domain-api.example/api
```

Service akan memanggil `GET /pmb/landing`. Respons endpoint harus mengikuti
schema di `schemas/pmb-landing.schema.ts`. Jika kontrak backend berubah, cukup
sesuaikan schema dan `mappers/pmb-landing.mapper.ts`; komponen UI tidak perlu
diubah.
