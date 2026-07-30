import type {
  PaymentBankId,
  PaymentMethod,
} from "@/features/pmb/types/payment.types";

export const paymentMethodsMock: PaymentMethod[] = [
  {
    id: "bni",
    name: "BNI Virtual Account",
    shortName: "BNI",
    description: "Bayar melalui BNI Mobile, ATM BNI, atau bank lainnya.",
    accent: "orange",
    instructions: [
      {
        channel: "BNI Mobile Banking",
        steps: [
          "Login ke aplikasi wondr by BNI atau BNI Mobile Banking.",
          "Pilih menu Transfer, lalu pilih Virtual Account Billing.",
          "Masukkan nomor Virtual Account yang tampil pada tagihan.",
          "Periksa nama dan nominal pembayaran, lalu konfirmasi transaksi.",
        ],
      },
      {
        channel: "ATM BNI",
        steps: [
          "Masukkan kartu dan PIN ATM BNI.",
          "Pilih Menu Lainnya, Transfer, kemudian Virtual Account Billing.",
          "Masukkan nomor Virtual Account dan konfirmasi nominal.",
          "Simpan struk sebagai bukti pembayaran.",
        ],
      },
    ],
  },
  {
    id: "bri",
    name: "BRI Virtual Account",
    shortName: "BRI",
    description: "Bayar praktis melalui BRImo, ATM BRI, atau jaringan ATM.",
    accent: "blue",
    instructions: [
      {
        channel: "BRImo",
        steps: [
          "Login ke aplikasi BRImo.",
          "Pilih menu BRIVA pada halaman utama.",
          "Masukkan nomor Virtual Account yang tampil pada tagihan.",
          "Pastikan detail pembayaran sesuai, lalu masukkan PIN BRImo.",
        ],
      },
      {
        channel: "ATM BRI",
        steps: [
          "Masukkan kartu dan PIN ATM BRI.",
          "Pilih Transaksi Lain, Pembayaran, kemudian BRIVA.",
          "Masukkan nomor Virtual Account dan periksa detail tagihan.",
          "Konfirmasi pembayaran dan simpan bukti transaksi.",
        ],
      },
    ],
  },
  {
    id: "mandiri",
    name: "Mandiri Virtual Account",
    shortName: "Mandiri",
    description: "Bayar melalui Livin’ by Mandiri atau ATM Mandiri.",
    accent: "navy",
    instructions: [
      {
        channel: "Livin’ by Mandiri",
        steps: [
          "Login ke aplikasi Livin’ by Mandiri.",
          "Pilih Bayar, kemudian cari Penyedia Jasa Pendidikan.",
          "Masukkan nomor Virtual Account pada kolom yang tersedia.",
          "Periksa detail tagihan, lalu konfirmasi dengan PIN Livin’. ",
        ],
      },
      {
        channel: "ATM Mandiri",
        steps: [
          "Masukkan kartu dan PIN ATM Mandiri.",
          "Pilih Bayar/Beli, Multipayment, lalu masukkan kode institusi.",
          "Masukkan nomor Virtual Account yang tampil pada tagihan.",
          "Konfirmasi pembayaran dan simpan struk transaksi.",
        ],
      },
    ],
  },
];

export const virtualAccountPrefixes: Record<PaymentBankId, string> = {
  bni: "98800",
  bri: "88099",
  mandiri: "89008",
};
