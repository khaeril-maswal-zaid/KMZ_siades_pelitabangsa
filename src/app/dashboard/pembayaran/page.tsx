import type { Metadata } from "next";
import { PaymentPage } from "@/features/pmb/components/payment/payment-page";

export const metadata: Metadata = {
  title: "Pembayaran | PMB Universitas Arunika",
  description:
    "Selesaikan pembayaran biaya pendaftaran melalui Virtual Account.",
};

export default function Page() {
  return <PaymentPage />;
}
