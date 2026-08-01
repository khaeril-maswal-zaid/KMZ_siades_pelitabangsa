"use client";

import {
  ArrowLeft,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  CreditCard,
  FileCheck2,
  FileText,
  FileWarning,
  GraduationCap,
  IdCard,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  School,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import { ApplicantReviewPanel } from "@/features/admin-pmb/components/applicants/applicant-review-panel";
import {
  ApplicantAvatar,
  ApplicantStatusBadge,
  PriorityBadge,
} from "@/features/admin-pmb/components/shared/admin-ui";
import { useAdminApplicant } from "@/features/admin-pmb/hooks/use-admin-data";
import type { ApplicantDocument } from "@/features/admin-pmb/types/admin.types";

const dateTimeFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export function ApplicantDetailPage({ applicantId }: { applicantId: string }) {
  const { data: applicant } = useAdminApplicant(applicantId);

  if (applicant === undefined) {
    return null;
  }

  if (!applicant) {
    return (
      <div className="grid min-h-[65vh] place-items-center text-center">
        <div>
          <span className="mx-auto grid size-16 place-items-center rounded-[22px] bg-slate-100 text-slate-400">
            <UsersRound className="size-7" />
          </span>
          <h1 className="mt-5 text-xl font-extrabold text-slate-950">
            Pendaftar tidak ditemukan
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Data mungkin telah dipindahkan atau nomor tidak valid.
          </p>
          <Link
            href="/admin/pendaftar"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-xs font-bold text-white"
          >
            <ArrowLeft className="size-3.5" /> Kembali ke Work Queue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400">
        <Link href="/admin/pendaftar" className="inline-flex items-center gap-1.5 hover:text-blue-700">
          <ArrowLeft className="size-3.5" /> Work Queue
        </Link>
        <span>/</span>
        <span className="text-slate-600">{applicant.registrationNumber}</span>
      </div>

      <section className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_16px_50px_rgba(30,64,110,0.07)] sm:p-6">
        <div className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-blue-100/60 blur-[60px]" />
        <div className="relative flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-start gap-4">
            <ApplicantAvatar initials={applicant.initials} size="lg" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-extrabold tracking-[-0.035em] text-slate-950">
                  {applicant.name}
                </h1>
                <ApplicantStatusBadge status={applicant.status} />
              </div>
              <p className="mt-1.5 text-xs font-semibold text-slate-400">
                {applicant.registrationNumber} · {applicant.wave}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="size-3.5 text-blue-600" /> {applicant.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="size-3.5 text-blue-600" /> {applicant.whatsapp}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-blue-600" /> {applicant.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <PriorityBadge priority={applicant.priority} />
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400">
                Tahap aktif
              </p>
              <p className="mt-1 text-xs font-extrabold text-slate-900">
                {applicant.stage}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
              <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400">
                Kelengkapan
              </p>
              <p className="mt-1 text-xs font-extrabold text-slate-900">
                {applicant.completeness}%
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px] xl:items-start">
        <div className="space-y-6">
          <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.05)] sm:p-6">
            <SectionTitle
              icon={<FileCheck2 className="size-5" />}
              eyebrow="Document Workspace"
              title="Kelengkapan administrasi"
              description="Periksa status dokumen sebelum membuat keputusan."
            />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {applicant.documents.map((document) => (
                <DocumentCard key={document.id} document={document} />
              ))}
            </div>
          </section>

          <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.05)] sm:p-6">
            <SectionTitle
              icon={<UserRound className="size-5" />}
              eyebrow="Submitted Data"
              title="Profil pendaftar"
              description="Ringkasan data utama yang dikirim oleh calon mahasiswa."
            />
            <dl className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              <InfoItem icon={<IdCard className="size-4" />} label="Nomor Identitas" value={applicant.identityNumber} />
              <InfoItem icon={<CalendarDays className="size-4" />} label="Tempat, Tanggal Lahir" value={applicant.birthInfo} />
              <InfoItem icon={<UserRound className="size-4" />} label="Jenis Kelamin" value={applicant.gender} />
              <InfoItem icon={<School className="size-4" />} label="Sekolah Asal" value={applicant.school} />
              <InfoItem icon={<UsersRound className="size-4" />} label="Orang Tua" value={applicant.parentNames} />
              <InfoItem icon={<MapPin className="size-4" />} label="Domisili" value={applicant.location} />
            </dl>
          </section>

          <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.05)] sm:p-6">
            <SectionTitle
              icon={<Clock3 className="size-5" />}
              eyebrow="Applicant Journey"
              title="Timeline proses PMB"
              description="Jejak perjalanan pendaftar dari registrasi sampai tahap saat ini."
            />
            <ol className="mt-6 grid gap-0 md:grid-cols-5">
              {applicant.timeline.map((item, index) => {
                const completed = item.status === "completed";
                const current = item.status === "current";
                return (
                  <li key={item.id} className="relative flex gap-3 pb-5 md:block md:pb-0 md:text-center">
                    {index < applicant.timeline.length - 1 && (
                      <span className={`absolute left-[15px] top-8 h-[calc(100%-22px)] w-0.5 md:left-[calc(50%+18px)] md:right-[calc(-50%+18px)] md:top-4 md:h-0.5 md:w-auto ${completed ? "bg-blue-600" : "bg-slate-200"}`} />
                    )}
                    <span className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full border-2 md:mx-auto ${completed ? "border-blue-600 bg-blue-600 text-white" : current ? "border-blue-600 bg-blue-50 text-blue-700 shadow-[0_0_0_4px_rgba(37,99,235,.1)]" : "border-slate-200 bg-white text-slate-300"}`}>
                      {completed ? <Check className="size-3.5" /> : current ? <Clock3 className="size-3.5" /> : <Circle className="size-2.5 fill-current" />}
                    </span>
                    <div className="md:px-2">
                      <p className={`text-xs font-extrabold md:mt-3 ${current ? "text-blue-700" : "text-slate-800"}`}>{item.label}</p>
                      <p className="mt-1 text-[10px] leading-4 text-slate-400">{item.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        <div className="space-y-5 xl:sticky xl:top-[104px]">
          {applicant.slaDueAt && (
            <aside className={`rounded-[24px] border p-5 ${applicant.priority === "urgent" ? "border-rose-200 bg-rose-50" : "border-amber-200 bg-amber-50"}`}>
              <div className="flex items-center gap-2">
                <Clock3 className={`size-4.5 ${applicant.priority === "urgent" ? "text-rose-700" : "text-amber-700"}`} />
                <p className={`text-[10px] font-extrabold uppercase tracking-[0.14em] ${applicant.priority === "urgent" ? "text-rose-700" : "text-amber-700"}`}>
                  Batas SLA Review
                </p>
              </div>
              <p className="mt-3 text-sm font-extrabold text-slate-900">
                {dateTimeFormatter.format(new Date(applicant.slaDueAt))}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                {applicant.priority === "urgent" ? "Segera selesaikan untuk mencegah pelanggaran SLA." : "Masih dalam rentang aman, tetapi perlu diprioritaskan."}
              </p>
            </aside>
          )}

          <ApplicantReviewPanel applicant={applicant} />

          <aside className="overflow-hidden rounded-[24px] border border-slate-200 bg-white">
            <div className="border-b border-slate-100 px-5 py-4">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-blue-600">
                Konteks Pendaftaran
              </p>
            </div>
            <div className="space-y-4 p-5">
              <InfoRow icon={<GraduationCap className="size-4" />} label="Program Studi" value={`${applicant.level} · ${applicant.program}`} />
              <InfoRow icon={<Building2 className="size-4" />} label="Fakultas" value={applicant.faculty} />
              <InfoRow icon={<CreditCard className="size-4" />} label="Pembayaran" value={applicant.paymentStatus} />
              <InfoRow icon={<CalendarDays className="size-4" />} label="Terdaftar" value={dateTimeFormatter.format(new Date(applicant.registeredAt))} />
            </div>
          </aside>

          <aside className="rounded-[24px] border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-center gap-2 text-blue-700">
              <MessageSquareText className="size-4" />
              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em]">Catatan Internal</p>
            </div>
            <p className="mt-3 text-xs leading-5 text-blue-900">{applicant.internalNote}</p>
          </aside>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ icon, eyebrow, title, description }: { icon: React.ReactNode; eyebrow: string; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700">{icon}</span>
      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-blue-600">{eyebrow}</p>
        <h2 className="mt-1.5 text-lg font-extrabold tracking-[-0.025em] text-slate-950">{title}</h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function DocumentCard({ document }: { document: ApplicantDocument }) {
  const config = {
    verified: { icon: CheckCircle2, label: "Terverifikasi", style: "bg-emerald-50 text-emerald-700 border-emerald-100" },
    pending: { icon: FileText, label: "Siap diperiksa", style: "bg-blue-50 text-blue-700 border-blue-100" },
    missing: { icon: FileWarning, label: "Belum tersedia", style: "bg-rose-50 text-rose-700 border-rose-100" },
  }[document.status];
  return (
    <article className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 transition-colors hover:border-blue-200 hover:bg-slate-50">
      <span className={`grid size-10 shrink-0 place-items-center rounded-2xl border ${config.style}`}><config.icon className="size-4.5" /></span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-extrabold leading-5 text-slate-900">{document.label}</p>
        <p className={`mt-1 text-[10px] font-bold ${document.status === "missing" ? "text-rose-600" : "text-slate-400"}`}>{config.label}</p>
      </div>
      {document.status !== "missing" && <ShieldCheck className="size-4 text-slate-300" />}
    </article>
  );
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return <div><dt className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide text-slate-400"><span className="text-blue-600">{icon}</span>{label}</dt><dd className="mt-2 text-xs font-extrabold leading-5 text-slate-900">{value}</dd></div>;
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return <div className="flex items-start gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">{icon}</span><div><p className="text-[10px] font-semibold text-slate-400">{label}</p><p className="mt-0.5 text-xs font-extrabold leading-5 text-slate-900">{value}</p></div></div>;
}
