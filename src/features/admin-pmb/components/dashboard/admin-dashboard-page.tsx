"use client";

import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Clock3,
  CreditCard,
  Flame,
  Sparkles,
  TimerReset,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { useAdminDashboard } from "@/features/admin-pmb/hooks/use-admin-data";
import type { AdminMetric } from "@/features/admin-pmb/types/admin.types";
import { AdminSectionHeading } from "@/features/admin-pmb/components/shared/admin-ui";

const metricIcons = {
  users: UsersRound,
  clock: Clock3,
  verified: BadgeCheck,
  payment: CreditCard,
} as const;

const metricStyles = {
  blue: "bg-blue-50 text-blue-700",
  cyan: "bg-cyan-50 text-cyan-700",
  amber: "bg-amber-50 text-amber-700",
  emerald: "bg-emerald-50 text-emerald-700",
} as const;

export function AdminDashboardPage() {
  const { data } = useAdminDashboard();

  if (!data) {
    return null;
  }

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-[30px] bg-[#0a57c7] px-5 py-7 text-white shadow-[0_24px_70px_rgba(10,87,199,0.2)] sm:px-7 lg:px-8">
        <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-cyan-400/20 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-indigo-400/20 blur-[90px]" />
        <div className="relative flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-blue-50">
              <Sparkles className="size-3.5" /> Operations briefing
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
              Selamat datang, {data.operator.name.split(" ")[0]}.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
              Ada 8 pendaftar berisiko melewati SLA dan 37 formulir siap
              ditinjau. Fokus hari ini sudah kami urutkan untukmu.
            </p>
          </div>

          <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:min-w-[410px]">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-blue-100">
                <CalendarDays className="size-4" />
                <span className="text-[10px] font-bold uppercase tracking-wide">
                  Gelombang aktif
                </span>
              </div>
              <p className="mt-2 text-sm font-extrabold">
                {data.activeWave.name}
              </p>
              <p className="mt-1 text-[11px] text-blue-100">
                Tahun Akademik {data.activeWave.academicYear}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-blue-100">
                <TimerReset className="size-4" />
                <span className="text-[10px] font-bold uppercase tracking-wide">
                  Waktu tersisa
                </span>
              </div>
              <p className="mt-2 text-sm font-extrabold">
                {data.activeWave.daysRemaining} hari
              </p>
              <p className="mt-1 text-[11px] text-blue-100">
                Penutupan 13 Agustus 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(380px,0.9fr)]">
        <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-6">
          <AdminSectionHeading
            eyebrow="Action Center"
            title="Yang perlu dikerjakan"
            description="Antrean otomatis diurutkan berdasarkan dampak dan batas waktu."
            action={
              <Link
                href="/admin/pendaftar"
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                Lihat semua <ArrowRight className="size-3.5" />
              </Link>
            }
          />
          <div className="mt-6 space-y-3">
            {data.workItems.map((item, index) => {
              const urgent = item.priority === "urgent";
              return (
                <Link
                  href={item.href}
                  key={item.id}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
                >
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-2xl text-sm font-black ${
                      urgent
                        ? "bg-rose-100 text-rose-700"
                        : item.priority === "high"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {urgent ? <Flame className="size-4.5" /> : index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-extrabold text-slate-900">
                        {item.title}
                      </p>
                      {urgent && (
                        <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wide text-rose-700">
                          Segera
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                  <span className="hidden shrink-0 items-center gap-1.5 text-[10px] font-bold text-blue-600 sm:inline-flex">
                    {item.actionLabel}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-6">
          <AdminSectionHeading
            eyebrow="Admission Funnel"
            title="Aliran pendaftar"
            description="Konversi kumulatif pada gelombang aktif."
          />
          <div className="mt-6 space-y-3">
            {data.funnel.map((stage, index) => (
              <div key={stage.id}>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-slate-700">
                    {stage.label}
                  </span>
                  <span className="text-xs font-extrabold text-slate-950">
                    {stage.count.toLocaleString("id-ID")}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${(stage.count / data.funnel[0].count) * 100}%`,
                        backgroundColor: stage.color,
                      }}
                    />
                  </div>
                  <span className="w-11 text-right text-[10px] font-bold text-slate-400">
                    {index === 0 ? "100%" : `${stage.conversion}%`}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-blue-50 px-4 py-3.5">
            <TrendingUp className="mt-0.5 size-4 shrink-0 text-blue-700" />
            <p className="text-xs leading-5 text-blue-800">
              Konversi pembayaran naik 3,2% dibanding tujuh hari sebelumnya.
              Drop-off terbesar masih terjadi sebelum tahap kelulusan.
            </p>
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(360px,0.75fr)]">
        <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <AdminSectionHeading
              eyebrow="Live Trend"
              title="Registrasi vs pembayaran"
              description="Pergerakan delapan hari terakhir."
            />
            <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-blue-600" /> Registrasi
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-cyan-500" /> Pembayaran
              </span>
            </div>
          </div>
          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.registrationTrend} margin={{ left: -25, right: 6, top: 8 }}>
                <defs>
                  <linearGradient id="adminRegistration" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="adminPayment" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} />
                <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid #e2e8f0", boxShadow: "0 12px 30px rgba(15,23,42,.08)", fontSize: 12 }} />
                <Area type="monotone" dataKey="registrations" stroke="#2563eb" strokeWidth={2.5} fill="url(#adminRegistration)" name="Registrasi" />
                <Area type="monotone" dataKey="payments" stroke="#06b6d4" strokeWidth={2.5} fill="url(#adminPayment)" name="Pembayaran" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-6">
          <AdminSectionHeading
            eyebrow="Activity Stream"
            title="Aktivitas terbaru"
            description="Perubahan penting dari tim dan sistem."
          />
          <div className="mt-5 space-y-1">
            {data.activities.map((activity) => (
              <div key={activity.id} className="flex gap-3 rounded-2xl px-2 py-3 hover:bg-slate-50">
                <span className={`mt-1 size-2.5 shrink-0 rounded-full ${
                  activity.tone === "emerald" ? "bg-emerald-500" : activity.tone === "amber" ? "bg-amber-500" : activity.tone === "blue" ? "bg-blue-500" : "bg-slate-400"
                }`} />
                <div className="min-w-0">
                  <p className="text-xs leading-5 text-slate-600">
                    <span className="font-extrabold text-slate-900">{activity.actor}</span>{" "}
                    {activity.action}{" "}
                    <span className="font-bold text-slate-800">{activity.subject}</span>
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function MetricCard({ metric }: { metric: AdminMetric }) {
  const Icon = metricIcons[metric.icon];
  return (
    <article className="group rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_12px_38px_rgba(30,64,110,0.05)] transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <span className={`grid size-11 place-items-center rounded-2xl ${metricStyles[metric.tone]}`}>
          <Icon className="size-5" />
        </span>
        <span className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold ${metric.tone === "amber" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
          {metric.trend}
        </span>
      </div>
      <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">{metric.label}</p>
      <p className="mt-1.5 text-2xl font-black tracking-[-0.035em] text-slate-950">{metric.value}</p>
      <p className="mt-1.5 text-[11px] leading-5 text-slate-500">{metric.detail}</p>
    </article>
  );
}
