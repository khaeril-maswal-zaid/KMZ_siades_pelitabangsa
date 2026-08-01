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
Metode pembayaran berada di `mocks/payment.mock.ts`, sedangkan referensi
wilayah dan sekolah berada di `mocks/application-form.mock.ts`.

Pilihan studi, sesi pendaftar, status pembayaran, dan draft formulir disimpan
di `localStorage` dengan validasi Zod. Password tidak pernah disimpan.

Akun Camaba menggunakan `accountId` untuk proses sebelum formulir dikirim,
termasuk pembuatan Virtual Account. `applicantNumber` atau Nomor Pendaftaran
baru diterbitkan oleh respons submit formulir lengkap. Dengan demikian akun
yang baru dibuat belum dianggap sebagai pendaftar final.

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
- `GET /pmb/payment-methods` untuk daftar metode pembayaran.
- `POST /pmb/camaba/payments/virtual-account` untuk membuat Virtual Account.
- `POST /pmb/camaba/payments/simulate-success` untuk simulasi pembayaran.
- `GET /pmb/references/villages` untuk pencarian desa/kelurahan.
- `GET /pmb/references/schools/{npsn}` untuk pencarian sekolah.
- `PUT /pmb/camaba/application/draft` untuk autosave draft formulir.
- `POST /pmb/camaba/application/submit` untuk mengirim formulir.

Respons submit formulir mengembalikan `applicantNumber`, `submissionNumber`,
`submittedAt`, dan `status`. Payload pembuatan Virtual Account menggunakan
`accountId`, bukan Nomor Pendaftaran.

Respons landing mengikuti schema di `schemas/pmb-landing.schema.ts`. Jika
kontrak backend berubah, cukup sesuaikan schema, mapper, atau service terkait;
komponen UI tidak perlu ditulis ulang.
