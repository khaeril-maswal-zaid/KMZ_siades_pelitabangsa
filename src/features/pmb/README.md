# Data PMB

Alur data dibuat konsisten untuk mode dummy maupun API:

`component → React Query hook → service → schema/mapper → UI model`

## Authentication Laravel Sanctum

Authentication tidak mengikuti flag mock. Seluruh operasi akun selalu menuju
Laravel REST API melalui alur berikut:

`component -> React Query mutation -> auth service -> Axios client -> Laravel`

- `POST /auth/login` untuk login dengan email dan password.
- `POST /auth/register-user` untuk registrasi akun Camaba.
- `POST /auth/logout` untuk menghapus access token aktif.

Token dari `meta.token` disimpan melalui modul auth yang terpusat dan dikirim
oleh request interceptor sebagai `Authorization: Bearer {token}`. Token tidak
disalin ke state registrasi atau `localStorage`. Respons Laravel JSON:API
divalidasi dan dipetakan sebelum masuk ke komponen.

Semua resource JSON:API dinormalisasi melalui `lib/json-api.ts`. Resolver
mencari detail relationship memakai compound key `type:id`, sehingga relasi
bertingkat seperti village -> district -> regency -> province dapat dibentuk
dari `relationships` dan `included` tanpa membaca foreign key attributes.

## Mode dummy PMB

Gunakan konfigurasi berikut selama backend belum tersedia:

```env
NEXT_PUBLIC_USE_MOCK_API=true
```

Data landing non-master berada di `mocks/pmb-landing.mock.ts`. Program studi
dan pencarian desa sudah menggunakan master API Laravel. Progres dashboard
sementara berada di `mocks/registration.mock.ts`.
Metode pembayaran berada di `mocks/payment.mock.ts`, sedangkan referensi
wilayah dan sekolah berada di `mocks/application-form.mock.ts`.

Pilihan studi, profil pendaftar non-sensitif, status pembayaran, dan draft
formulir sementara disimpan di `localStorage` dengan validasi Zod. Password dan
access token tidak pernah disimpan di sana. State ini akan dipindahkan penuh ke
server setelah endpoint PMB terkait tersedia.

Akun Camaba menggunakan `accountId` internal untuk request terkait pembayaran
dan formulir. Nomor pendaftaran yang diterbitkan backend saat registrasi tetap
dipetakan sebagai `applicantNumber`; respons submit formulir dapat memperbarui
status dan nomor submission tanpa mengubah kontrak UI.

## Beralih ke API Laravel

Setelah endpoint tersedia, ubah konfigurasi:

```env
NEXT_PUBLIC_USE_MOCK_API=false
NEXT_PUBLIC_API_URL=https://domain-api.example/api
```

Kontrak endpoint yang sudah disiapkan:

- `GET /master/studi-program?include=faculty` untuk program studi dan fakultas.
- `GET /pmb/camaba/dashboard` untuk status dan progres pendaftaran.
- `GET /pmb/payment-methods` untuk daftar metode pembayaran.
- `GET /pmb/references/registration-options` untuk sistem kuliah dan jalur masuk.
- `GET /pmb/references/personal-options` untuk pilihan negara dan agama.
- `POST /pmb/camaba/payments/virtual-account` untuk membuat Virtual Account.
- `POST /pmb/camaba/payments/simulate-success` untuk simulasi pembayaran.
- `GET /master/wilayah-indonesia/{search}?include=district` untuk pencarian desa/kelurahan beserta rantai wilayahnya.
- `GET /pmb/references/schools/{npsn}` untuk pencarian sekolah.
- `PUT /pmb/camaba/application/draft` untuk autosave draft formulir.
- `POST /pmb/camaba/application/submit` untuk mengirim formulir.

Respons submit formulir mengembalikan `applicantNumber`, `submissionNumber`,
`submittedAt`, dan `status`. Payload pembuatan Virtual Account menggunakan
`accountId`, bukan Nomor Pendaftaran.

Dokumen program studi dan wilayah divalidasi melalui
`schemas/master-data.schema.ts`, dinormalisasi, lalu dipetakan menjadi UI model.
Jika kontrak backend berubah, cukup sesuaikan schema atau mapper terkait;
komponen UI tidak membaca struktur JSON:API mentah.
