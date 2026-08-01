"use client";

import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  Filter,
  Inbox,
  RotateCcw,
  Search,
} from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import {
  AdminSectionHeading,
  ApplicantAvatar,
  ApplicantStatusBadge,
  PriorityBadge,
} from "@/features/admin-pmb/components/shared/admin-ui";
import { useAdminApplicants } from "@/features/admin-pmb/hooks/use-admin-data";
import type {
  AdminApplicantStage,
  AdminApplicantStatus,
  AdminPriority,
} from "@/features/admin-pmb/types/admin.types";

const statuses: Array<AdminApplicantStatus | "Semua"> = [
  "Semua",
  "Menunggu Pembayaran",
  "Menunggu Verifikasi",
  "Perlu Revisi",
  "Terverifikasi",
  "Lulus Seleksi",
];

const stages: Array<AdminApplicantStage | "Semua"> = [
  "Semua",
  "Pembayaran",
  "Formulir",
  "Verifikasi",
  "Seleksi",
  "Daftar Ulang",
];

export function ApplicantQueuePage({
  initialQuery = "",
  initialStatus = "Semua",
  initialStage = "Semua",
  initialPriority = "Semua",
}: {
  initialQuery?: string;
  initialStatus?: AdminApplicantStatus | "Semua";
  initialStage?: AdminApplicantStage | "Semua";
  initialPriority?: AdminPriority | "Semua";
}) {
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState(initialStatus);
  const [stage, setStage] = useState(initialStage);
  const [priority, setPriority] = useState(initialPriority);
  const deferredQuery = useDeferredValue(query);
  const { data: allApplicants = [] } = useAdminApplicants({});
  const { data: applicants = [], isFetching } = useAdminApplicants({
    query: deferredQuery,
    status,
    stage,
    priority,
  });

  const smartViews = useMemo(
    () => [
      {
        id: "urgent",
        label: "SLA Kritis",
        count: allApplicants.filter((item) => item.priority === "urgent").length,
        description: "Kurang dari 90 menit",
        icon: AlertTriangle,
        tone: "rose",
        action: () => {
          setPriority("urgent");
          setStatus("Semua");
          setStage("Semua");
        },
      },
      {
        id: "review",
        label: "Siap Ditinjau",
        count: allApplicants.filter(
          (item) => item.status === "Menunggu Verifikasi",
        ).length,
        description: "Berkas siap diperiksa",
        icon: CircleDashed,
        tone: "blue",
        action: () => {
          setStatus("Menunggu Verifikasi");
          setPriority("Semua");
          setStage("Semua");
        },
      },
      {
        id: "revision",
        label: "Revisi Kembali",
        count: allApplicants.filter((item) => item.status === "Perlu Revisi")
          .length,
        description: "Perlu review ulang",
        icon: RotateCcw,
        tone: "amber",
        action: () => {
          setStatus("Perlu Revisi");
          setPriority("Semua");
          setStage("Semua");
        },
      },
      {
        id: "verified",
        label: "Terverifikasi",
        count: allApplicants.filter((item) => item.status === "Terverifikasi")
          .length,
        description: "Siap ke tahap seleksi",
        icon: CheckCircle2,
        tone: "emerald",
        action: () => {
          setStatus("Terverifikasi");
          setPriority("Semua");
          setStage("Semua");
        },
      },
    ],
    [allApplicants],
  );

  function resetFilters() {
    setQuery("");
    setStatus("Semua");
    setStage("Semua");
    setPriority("Semua");
  }

  const hasFilters =
    Boolean(query) ||
    status !== "Semua" ||
    stage !== "Semua" ||
    priority !== "Semua";

  return (
    <div className="space-y-7">
      <AdminSectionHeading
        eyebrow="Workflow Management"
        title="Work Queue Pendaftar"
        description="Temukan pekerjaan terpenting, selesaikan review, dan pindahkan pendaftar ke tahap berikutnya tanpa kehilangan konteks."
        action={
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[10px] font-extrabold text-emerald-700">
            <span className="size-2 rounded-full bg-emerald-500" /> Sinkron realtime
          </div>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {smartViews.map((view) => {
          const tone = {
            rose: "bg-rose-50 text-rose-700 border-rose-100",
            blue: "bg-blue-50 text-blue-700 border-blue-100",
            amber: "bg-amber-50 text-amber-700 border-amber-100",
            emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
          }[view.tone];
          return (
            <button
              type="button"
              onClick={view.action}
              key={view.id}
              className="group flex items-center gap-4 rounded-[22px] border border-slate-200 bg-white p-4 text-left shadow-[0_10px_30px_rgba(30,64,110,0.04)] transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <span className={`grid size-11 shrink-0 place-items-center rounded-2xl border ${tone}`}>
                <view.icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-900">
                    {view.label}
                  </span>
                  <span className="text-lg font-black text-slate-950">
                    {view.count}
                  </span>
                </span>
                <span className="mt-1 block text-[10px] text-slate-400">
                  {view.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_16px_50px_rgba(30,64,110,0.06)]">
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="grid gap-3 xl:grid-cols-[minmax(260px,1fr)_210px_180px_160px_auto]">
            <label className="relative block">
              <span className="sr-only">Cari antrean pendaftar</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                placeholder="Cari pendaftar..."
              />
            </label>
            <FilterSelect
              value={status}
              onChange={(value) => setStatus(value as typeof status)}
              options={statuses}
              label="Status"
            />
            <FilterSelect
              value={stage}
              onChange={(value) => setStage(value as typeof stage)}
              options={stages}
              label="Tahap"
            />
            <FilterSelect
              value={priority}
              onChange={(value) => setPriority(value as typeof priority)}
              options={["Semua", "urgent", "high", "normal"]}
              label="Prioritas"
            />
            <button
              type="button"
              disabled={!hasFilters}
              onClick={resetFilters}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 text-xs font-bold text-slate-500 transition-colors hover:border-blue-200 hover:text-blue-700 disabled:cursor-default disabled:opacity-40"
            >
              <RotateCcw className="size-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/70 px-5 py-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Filter className="size-3.5 text-blue-600" />
            <span>
              <strong className="font-extrabold text-slate-900">
                {applicants.length}
              </strong>{" "}
              pendaftar ditemukan
            </span>
          </div>
          {isFetching && (
            <span className="inline-flex items-center gap-2 text-[10px] font-bold text-blue-600">
              <span className="size-3 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
              Memperbarui
            </span>
          )}
        </div>

        {applicants.length === 0 ? (
          <div className="grid min-h-80 place-items-center p-8 text-center">
            <div>
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-slate-100 text-slate-400">
                <Inbox className="size-6" />
              </span>
              <h2 className="mt-4 text-base font-extrabold text-slate-900">
                Antrean tidak ditemukan
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Ubah kata pencarian atau bersihkan filter aktif.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 min-h-10 rounded-xl bg-blue-600 px-4 text-xs font-bold text-white"
              >
                Tampilkan semua
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[1040px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] font-extrabold uppercase tracking-[0.1em] text-slate-400">
                    <th className="px-5 py-3.5">Pendaftar</th>
                    <th className="px-4 py-3.5">Program</th>
                    <th className="px-4 py-3.5">Tahap & Status</th>
                    <th className="px-4 py-3.5">Kelengkapan</th>
                    <th className="px-4 py-3.5">Prioritas</th>
                    <th className="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {applicants.map((applicant) => (
                    <tr
                      key={applicant.id}
                      className="group border-b border-slate-100 transition-colors last:border-0 hover:bg-blue-50/40"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <ApplicantAvatar initials={applicant.initials} />
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900">
                              {applicant.name}
                            </p>
                            <p className="mt-0.5 text-[10px] font-semibold text-slate-400">
                              {applicant.registrationNumber}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-xs font-bold text-slate-800">
                          {applicant.program}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {applicant.level} · {applicant.wave}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                          {applicant.stage}
                        </p>
                        <ApplicantStatusBadge status={applicant.status} />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${applicant.completeness === 100 ? "bg-emerald-500" : "bg-blue-600"}`}
                              style={{ width: `${applicant.completeness}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-extrabold text-slate-600">
                            {applicant.completeness}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <PriorityBadge priority={applicant.priority} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/admin/pendaftar/${applicant.id}`}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-[10px] font-bold text-slate-600 transition-colors group-hover:border-blue-200 group-hover:bg-white group-hover:text-blue-700"
                        >
                          Buka workspace <ChevronRight className="size-3" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-slate-100 lg:hidden">
              {applicants.map((applicant) => (
                <Link
                  key={applicant.id}
                  href={`/admin/pendaftar/${applicant.id}`}
                  className="block p-4 transition-colors hover:bg-blue-50"
                >
                  <div className="flex items-start gap-3">
                    <ApplicantAvatar initials={applicant.initials} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-extrabold text-slate-900">
                            {applicant.name}
                          </p>
                          <p className="mt-0.5 text-[10px] text-slate-400">
                            {applicant.registrationNumber}
                          </p>
                        </div>
                        <ArrowRight className="size-4 shrink-0 text-slate-300" />
                      </div>
                      <p className="mt-3 text-xs font-bold text-slate-700">
                        {applicant.level} · {applicant.program}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <ApplicantStatusBadge status={applicant.status} />
                        <PriorityBadge priority={applicant.priority} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function FilterSelect({
  value,
  onChange,
  options,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  label: string;
}) {
  return (
    <label className="relative block">
      <span className="sr-only">Filter {label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full cursor-pointer appearance-none rounded-2xl border border-slate-200 bg-white px-4 pr-9 text-xs font-bold text-slate-600 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option === "Semua" ? `Semua ${label}` : option}
          </option>
        ))}
      </select>
      <ChevronRight className="pointer-events-none absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2 rotate-90 text-slate-400" />
    </label>
  );
}
