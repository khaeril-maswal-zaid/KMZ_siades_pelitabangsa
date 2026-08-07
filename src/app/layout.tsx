import type { Metadata } from "next";
import { headers } from "next/headers";
import { AppProvider } from "@/providers/app-provider";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();

  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");

  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host?.startsWith("localhost") ? "http" : "https");

  const baseUrl = host
    ? new URL(`${protocol}://${host}`)
    : new URL("http://localhost:3000");

  const socialImageUrl = new URL("/og.png", baseUrl).toString();

  return {
    metadataBase: baseUrl,
    title: "PMB Universitas Arunika | Masa Depanmu Dimulai di Sini",
    description:
      "Temukan program studi dan mulai proses Penerimaan Mahasiswa Baru Universitas Arunika secara mudah, transparan, dan sepenuhnya digital.",
    applicationName: "PMB Universitas Arunika",
    keywords: [
      "penerimaan mahasiswa baru",
      "PMB",
      "pendaftaran kuliah",
      "Universitas Arunika",
    ],
    openGraph: {
      title: "PMB Universitas Arunika",
      description:
        "Temukan program yang sesuai dengan ambisimu. Pendaftaran tahun akademik 2026/2027 telah dibuka.",
      type: "website",
      locale: "id_ID",
      images: [
        {
          url: socialImageUrl,
          width: 1731,
          height: 909,
          alt: "Penerimaan Mahasiswa Baru Universitas Arunika 2026/2027",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "PMB Universitas Arunika",
      description:
        "Masa depanmu dimulai di sini. Pendaftaran 2026/2027 telah dibuka.",
      images: [socialImageUrl],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className="h-full scroll-smooth antialiased"
    >
      <body className="min-h-full">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
