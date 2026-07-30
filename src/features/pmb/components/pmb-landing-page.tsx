"use client";

import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Clock3,
  GraduationCap,
  Headphones,
  Mail,
  MapPin,
  MessageCircleMore,
  MoveUpRight,
  Phone,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  UsersRound,
  WalletCards,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CampusLogo } from "@/features/pmb/components/campus-logo";
import { usePmbLanding } from "@/features/pmb/hooks/use-pmb-landing";
import type {
  AdmissionWave,
  StudyProgram,
} from "@/features/pmb/types/pmb.types";

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const accentStyles: Record<
  StudyProgram["accent"],
  { icon: string; glow: string; line: string }
> = {
  blue: {
    icon: "bg-blue-50 text-blue-700",
    glow: "from-blue-100/80",
    line: "bg-blue-600",
  },
  cyan: {
    icon: "bg-cyan-50 text-cyan-700",
    glow: "from-cyan-100/80",
    line: "bg-cyan-500",
  },
  indigo: {
    icon: "bg-indigo-50 text-indigo-700",
    glow: "from-indigo-100/80",
    line: "bg-indigo-600",
  },
  sky: {
    icon: "bg-sky-50 text-sky-700",
    glow: "from-sky-100/80",
    line: "bg-sky-500",
  },
};

const waveLabel: Record<AdmissionWave["status"], string> = {
  active: "Sedang dibuka",
  upcoming: "Segera dibuka",
  closed: "Telah ditutup",
};

const faqItems = [
  {
    question: "Bagaimana cara memulai pendaftaran?",
    answer:
      "Pilih program studi yang kamu minati, klik Daftar Sekarang, lalu buat akun. Pilihanmu akan otomatis dibawa ke formulir registrasi dan masih bisa diubah.",
  },
  {
    question: "Apakah saya dapat mengubah pilihan program studi?",
    answer:
      "Bisa. Pilihan jenjang, fakultas, dan program studi dapat diubah sebelum kamu melanjutkan ke tahap pembayaran pendaftaran.",
  },
  {
    question: "Kapan formulir pendaftaran lengkap dapat diisi?",
    answer:
      "Formulir lengkap terbuka setelah pembayaran biaya pendaftaran berhasil diverifikasi oleh tim PMB.",
  },
];

function AdmissionStatusCard({
  wave,
  academicYear,
}: {
  wave: AdmissionWave;
  academicYear: string;
}) {
  return (
    <div className="hero-panel relative mx-auto w-full max-w-[500px] lg:ml-auto">
      <div className="absolute -left-10 top-16 hidden h-24 w-24 rounded-[28px] border border-white/80 bg-white/70 shadow-xl shadow-blue-950/10 backdrop-blur-xl xl:grid xl:place-items-center">
        <div className="text-center">
          <BadgeCheck className="mx-auto size-7 text-blue-600" />
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Terverifikasi
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[32px] border border-white/80 bg-white/92 p-3 shadow-[0_32px_80px_rgba(17,65,129,0.16)] backdrop-blur-xl">
        <div className="relative overflow-hidden rounded-[24px] bg-[#0a57c7] px-6 pb-7 pt-6 text-white sm:px-7">
          <div className="absolute -right-14 -top-16 size-48 rounded-full border-[34px] border-white/8" />
          <div className="absolute -bottom-24 right-20 size-40 rounded-full bg-cyan-300/20 blur-2xl" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">
                Penerimaan {academicYear}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em]">
                {wave.name}
              </h2>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-300 px-3 py-1.5 text-[11px] font-bold text-emerald-950">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-700" />
              Aktif
            </span>
          </div>
          <div className="relative mt-7 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5">
            <CalendarDays className="size-5 shrink-0 text-cyan-200" />
            <div>
              <p className="text-[11px] font-medium text-blue-100">
                Periode pendaftaran
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">{wave.period}</p>
            </div>
          </div>
        </div>

        <div className="px-4 pb-3 pt-6 sm:px-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
                Perjalananmu
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                3 langkah untuk memulai
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-full bg-blue-50 text-xs font-extrabold text-blue-700">
              01
            </span>
          </div>

          <div className="space-y-1">
            {[
              ["Pilih program studi", "Temukan bidang yang paling sesuai"],
              ["Buat akun pendaftaran", "Lengkapi data dasar dengan aman"],
              ["Pantau progresmu", "Semua status dalam satu tempat"],
            ].map(([title, caption], index) => (
              <div
                className="group flex items-center gap-4 rounded-2xl px-2 py-3 transition-colors hover:bg-slate-50"
                key={title}
              >
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full border text-xs font-bold ${
                    index === 0
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-500"
                  }`}
                >
                  {index === 0 ? <Check className="size-4" /> : index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900">
                    {title}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    {caption}
                  </span>
                </span>
                <ChevronRight className="size-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-7 -right-4 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl shadow-blue-950/10 backdrop-blur-xl sm:flex xl:-right-10">
        <span className="grid size-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
          <ShieldCheck className="size-5" />
        </span>
        <div>
          <p className="text-xs font-bold text-slate-900">Proses transparan</p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            Status selalu terpantau
          </p>
        </div>
      </div>
    </div>
  );
}

function ProgramCard({
  program,
  index,
}: {
  program: StudyProgram;
  index: number;
}) {
  const accent = accentStyles[program.accent];

  return (
    <article
      className="program-card group relative flex min-h-[330px] flex-col overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(25,66,120,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_22px_54px_rgba(25,66,120,0.12)] sm:p-7"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${accent.glow} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-60`}
      />
      <div
        className={`absolute left-7 top-0 h-1 w-10 rounded-b-full ${accent.line}`}
      />

      <div className="relative flex items-start justify-between">
        <span
          className={`grid size-12 place-items-center rounded-2xl ${accent.icon}`}
        >
          <BookOpen className="size-5" strokeWidth={2} />
        </span>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-600">
          {program.level}
        </span>
      </div>

      <div className="relative mt-8 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-600">
          {program.faculty}
        </p>
        <h3 className="mt-3 text-[23px] font-bold tracking-[-0.035em] text-slate-950">
          {program.name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          {program.description}
        </p>
      </div>

      <Link
        href={`/registrasi?program_studi=${program.id}`}
        className="relative mt-7 inline-flex min-h-11 items-center justify-between rounded-xl border border-slate-200 px-4 text-sm font-bold text-slate-800 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        Daftar sekarang
        <MoveUpRight className="size-4" />
      </Link>
    </article>
  );
}

function LandingSkeleton() {
  return (
    <div className="min-h-screen bg-[#f7faff]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="h-14 animate-pulse rounded-2xl bg-slate-200/70" />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <div className="h-8 w-44 animate-pulse rounded-full bg-slate-200/70" />
            <div className="h-36 animate-pulse rounded-3xl bg-slate-200/70" />
            <div className="h-20 animate-pulse rounded-2xl bg-slate-200/70" />
          </div>
          <div className="h-[480px] animate-pulse rounded-[32px] bg-slate-200/70" />
        </div>
      </div>
    </div>
  );
}

export function PmbLandingPage() {
  const { data, isPending } = usePmbLanding();
  const levels = useMemo(
    () =>
      data
        ? Array.from(new Set(data.programs.map((item) => item.level)))
        : [],
    [data],
  );
  const [selectedLevel, setSelectedLevel] = useState<string>();
  const activeLevel = selectedLevel ?? levels[0];
  const visiblePrograms = useMemo(
    () =>
      data?.programs.filter((program) => program.level === activeLevel) ?? [],
    [activeLevel, data],
  );

  if (isPending || !data) {
    return <LandingSkeleton />;
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-950">
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <CampusLogo />

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-8 lg:flex"
          >
            {[
              ["Program Studi", "#program-studi"],
              ["Alur Pendaftaran", "#alur"],
              ["FAQ", "#faq"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="inline-flex min-h-10 items-center justify-center rounded-xl px-3 text-sm font-bold text-slate-700 transition-colors hover:bg-white/70 hover:text-blue-700 sm:px-4"
            >
              Login
            </Link>
            <Link
              href="#program-studi"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 sm:px-5"
            >
              Daftar
              <ArrowRight className="hidden size-4 sm:block" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-grid relative overflow-hidden bg-[#f4f8ff] pb-24 pt-32 sm:pb-28 sm:pt-36 lg:min-h-[800px] lg:pb-28 lg:pt-40">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[920px] -translate-x-1/2 rounded-full bg-blue-300/20 blur-[120px]" />
          <div className="pointer-events-none absolute -right-48 top-32 size-[560px] rounded-full border border-blue-200/60" />
          <div className="pointer-events-none absolute -right-32 top-48 size-[440px] rounded-full border border-blue-200/60" />

          <div className="relative mx-auto grid max-w-[1240px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.03fr_0.97fr] lg:gap-12 lg:px-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/75 px-3.5 py-2 text-xs font-bold text-blue-700 shadow-sm backdrop-blur">
                <Sparkles className="size-3.5" />
                Pendaftaran {data.academicYear} telah dibuka
              </div>

              <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
                Selamat datang, calon mahasiswa
              </p>
              <h1 className="mt-4 max-w-[720px] text-[clamp(2.8rem,7vw,5.25rem)] font-bold leading-[0.99] tracking-[-0.065em] text-slate-950">
                Masa depanmu{" "}
                <span className="relative whitespace-nowrap text-blue-600">
                  dimulai
                  <span className="absolute -bottom-1 left-1 h-[5px] w-4/5 rounded-full bg-cyan-300/80" />
                </span>{" "}
                di sini.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Temukan program yang sesuai dengan ambisimu dan jalani proses
                pendaftaran yang sederhana, transparan, dan sepenuhnya digital.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#program-studi"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 text-sm font-bold text-white shadow-[0_14px_32px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Mulai pendaftaran
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="#alur"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-6 text-sm font-bold text-slate-800 transition-colors hover:border-blue-200 hover:bg-white hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Lihat alur pendaftaran
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-600 sm:text-sm">
                {[
                  "Proses transparan",
                  "Data tersimpan aman",
                  "Bantuan responsif",
                ].map((item) => (
                  <span className="inline-flex items-center gap-2" key={item}>
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <AdmissionStatusCard
              wave={data.activeWave}
              academicYear={data.academicYear}
            />
          </div>
        </section>

        <section className="relative z-10 -mt-8 px-5 sm:px-8">
          <div className="mx-auto grid max-w-[1160px] overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_20px_60px_rgba(23,66,123,0.1)] md:grid-cols-3">
            <div className="flex items-center gap-4 p-6 sm:p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700">
                <WalletCards className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Biaya pendaftaran
                </p>
                <p className="mt-1 text-xl font-extrabold tracking-[-0.03em] text-slate-950">
                  {currencyFormatter.format(data.registrationFee)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 border-y border-slate-100 p-6 sm:p-7 md:border-x md:border-y-0">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Clock3 className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Gelombang aktif
                </p>
                <p className="mt-1 text-base font-extrabold text-slate-950">
                  {data.activeWave.name}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 sm:p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cyan-50 text-cyan-700">
                <BadgeCheck className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-500">Status</p>
                <p className="mt-1 inline-flex items-center gap-2 text-base font-extrabold text-slate-950">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  {waveLabel[data.activeWave.status]}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="program-studi"
          className="scroll-mt-10 px-5 py-24 sm:px-8 sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[1160px]">
            <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="section-kicker">Temukan jalurmu</p>
                <h2 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.08] tracking-[-0.05em] text-slate-950 sm:text-5xl">
                  Program yang bertumbuh bersama ambisimu.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
                  Pilih jenjang pendidikan untuk melihat program studi yang
                  tersedia. Setiap pilihan dapat kamu ubah sebelum pembayaran.
                </p>
              </div>

              {levels.length > 1 && (
                <div
                  className="flex w-fit items-center rounded-2xl border border-slate-200 bg-slate-50 p-1.5"
                  aria-label="Pilih jenjang pendidikan"
                >
                  {levels.map((level) => (
                    <button
                      key={level}
                      type="button"
                      aria-pressed={activeLevel === level}
                      onClick={() => setSelectedLevel(level)}
                      className={`min-h-10 min-w-16 rounded-xl px-4 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        activeLevel === level
                          ? "bg-white text-blue-700 shadow-sm"
                          : "text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visiblePrograms.map((program, index) => (
                <ProgramCard key={program.id} program={program} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="alur"
          className="scroll-mt-16 bg-[#071d3e] px-5 py-24 text-white sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-[1160px]">
            <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                  Alur pendaftaran
                </p>
                <h2 className="mt-4 text-4xl font-bold leading-[1.08] tracking-[-0.05em] sm:text-5xl">
                  Sederhana dari awal.
                </h2>
                <p className="mt-5 max-w-md text-base leading-7 text-blue-100/75">
                  Kami merancang proses yang jelas agar kamu selalu tahu langkah
                  berikutnya—tanpa formulir yang membingungkan.
                </p>
                <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <Headphones className="size-5 text-cyan-300" />
                  <span className="text-sm font-semibold text-blue-50">
                    Tim PMB siap membantu di setiap tahap
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: GraduationCap,
                    step: "01",
                    title: "Pilih program",
                    text: "Tentukan jenjang dan program studi yang sesuai dengan tujuanmu.",
                  },
                  {
                    icon: UsersRound,
                    step: "02",
                    title: "Buat akun",
                    text: "Isi data akun dasar untuk menyimpan pilihan dan progresmu.",
                  },
                  {
                    icon: ReceiptText,
                    step: "03",
                    title: "Selesaikan pembayaran",
                    text: "Bayar biaya pendaftaran dan tunggu verifikasi dari tim PMB.",
                  },
                  {
                    icon: ShieldCheck,
                    step: "04",
                    title: "Lengkapi formulir",
                    text: "Isi data pendaftaran lengkap dengan panduan langkah demi langkah.",
                  },
                ].map((item) => (
                  <article
                    key={item.step}
                    className="group rounded-[24px] border border-white/10 bg-white/[0.055] p-6 transition-colors hover:bg-white/[0.09]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-2xl bg-blue-500/15 text-cyan-300">
                        <item.icon className="size-5" />
                      </span>
                      <span className="text-xs font-black tracking-[0.14em] text-blue-300/60">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-7 text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-blue-100/65">
                      {item.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-[1160px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-700">
                <CircleHelp className="size-5" />
              </span>
              <p className="section-kicker mt-7">Pertanyaan umum</p>
              <h2 className="mt-4 text-4xl font-bold tracking-[-0.05em] text-slate-950 sm:text-5xl">
                Masih ada yang ingin ditanyakan?
              </h2>
              <p className="mt-5 max-w-md text-base leading-7 text-slate-600">
                Temukan jawaban cepat atau hubungi tim PMB untuk bantuan yang
                lebih personal.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {faqItems.map((item, index) => (
                <details className="faq-item group py-1" key={item.question}>
                  <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-base font-bold text-slate-950 marker:hidden">
                    <span className="flex items-center gap-4">
                      <span className="text-xs font-black text-blue-600">
                        0{index + 1}
                      </span>
                      {item.question}
                    </span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition-all group-open:rotate-45 group-open:bg-blue-600 group-open:text-white">
                      <span className="text-xl font-light leading-none">+</span>
                    </span>
                  </summary>
                  <p className="pb-7 pl-10 pr-12 text-sm leading-7 text-slate-600">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-8 sm:pb-28">
          <div className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[32px] bg-blue-600 px-6 py-10 text-white shadow-[0_24px_64px_rgba(37,99,235,0.25)] sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-14 lg:py-12">
            <div className="absolute -right-16 -top-24 size-64 rounded-full border-[44px] border-white/[0.07]" />
            <div className="absolute bottom-0 right-1/3 h-32 w-32 rounded-full bg-cyan-300/15 blur-2xl" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-100">
                Siap mengambil langkah pertama?
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Mulai perjalanan kampusmu hari ini.
              </h2>
            </div>
            <Link
              href="#program-studi"
              className="relative mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-white px-6 text-sm font-bold text-blue-700 shadow-lg transition-transform hover:-translate-y-0.5 lg:mt-0"
            >
              Lihat program studi
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50/70 px-5 pb-8 pt-14 sm:px-8">
        <div className="mx-auto max-w-[1160px]">
          <div className="grid gap-10 pb-12 md:grid-cols-[1.3fr_0.7fr_1fr]">
            <div>
              <CampusLogo />
              <p className="mt-5 max-w-sm text-sm leading-6 text-slate-500">
                Platform Penerimaan Mahasiswa Baru Universitas Arunika untuk
                proses pendaftaran yang lebih mudah dan transparan.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Tautan</p>
              <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">
                <Link className="hover:text-blue-700" href="#program-studi">
                  Program Studi
                </Link>
                <Link className="hover:text-blue-700" href="#alur">
                  Alur Pendaftaran
                </Link>
                <Link className="hover:text-blue-700" href="#faq">
                  FAQ
                </Link>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Kontak PMB</p>
              <div className="mt-5 space-y-3 text-sm text-slate-500">
                <a
                  href="https://wa.me/6281234567890"
                  className="flex items-center gap-3 hover:text-blue-700"
                >
                  <MessageCircleMore className="size-4 text-blue-600" />
                  +62 812 3456 7890
                </a>
                <a
                  href="mailto:pmb@arunika.ac.id"
                  className="flex items-center gap-3 hover:text-blue-700"
                >
                  <Mail className="size-4 text-blue-600" />
                  pmb@arunika.ac.id
                </a>
                <span className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-blue-600" />
                  Gedung Rektorat, Lantai 1
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-slate-200 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Universitas Arunika. Hak cipta dilindungi.</p>
            <p className="inline-flex items-center gap-2">
              <Phone className="size-3.5" />
              Pusat bantuan PMB: Senin–Jumat, 08.00–16.00 WIB
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
