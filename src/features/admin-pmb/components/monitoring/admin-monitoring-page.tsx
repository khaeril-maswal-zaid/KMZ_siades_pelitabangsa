"use client";

import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Clock3,
  Gauge,
  GraduationCap,
  Lightbulb,
  Target,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AdminSectionHeading } from "@/features/admin-pmb/components/shared/admin-ui";
import { useAdminDashboard } from "@/features/admin-pmb/hooks/use-admin-data";

export function AdminMonitoringPage() {
  const { data } = useAdminDashboard();
  if (!data) {
    return null;
  }

  const totalSla = data.sla.safe + data.sla.warning + data.sla.breached;
  const safePercentage = Math.round((data.sla.safe / totalSla) * 100);

  return (
    <div className="space-y-7">
      <AdminSectionHeading
        eyebrow="Operational Intelligence"
        title="Monitoring PMB"
        description="Pantau kesehatan funnel, kecepatan layanan, dan tekanan kapasitas agar keputusan operasional dapat diambil lebih awal."
        action={
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-extrabold text-blue-700">
            <span className="size-2 animate-pulse rounded-full bg-blue-600" />
            Data diperbarui otomatis
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MonitoringMetric icon={<TrendingUp className="size-5" />} label="Konversi Pembayaran" value="78,4%" detail="Naik 3,2% dari periode sebelumnya" tone="blue" />
        <MonitoringMetric icon={<Clock3 className="size-5" />} label="Rata-rata Review" value={`${data.sla.averageReviewHours} jam`} detail="Target layanan maksimal 4 jam" tone="emerald" />
        <MonitoringMetric icon={<AlertTriangle className="size-5" />} label="SLA Berisiko" value={`${data.sla.warning + data.sla.breached}`} detail={`${data.sla.breached} sudah melewati batas`} tone="amber" />
        <MonitoringMetric icon={<Target className="size-5" />} label="Konversi Akhir" value="33,1%" detail="942 lulus dari 2.842 pendaftar" tone="violet" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(360px,0.75fr)]">
        <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <AdminSectionHeading eyebrow="Volume Trend" title="Pertumbuhan pendaftar" description="Registrasi dan pembayaran delapan hari terakhir." />
            <div className="flex gap-3 text-[10px] font-bold text-slate-500">
              <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-blue-600" />Registrasi</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-cyan-500" />Pembayaran</span>
            </div>
          </div>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.registrationTrend} margin={{ left: -12, right: 10, top: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="monitorRegistration" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.24} /><stop offset="95%" stopColor="#2563eb" stopOpacity={0} /></linearGradient>
                  <linearGradient id="monitorPayment" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2} /><stop offset="95%" stopColor="#06b6d4" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} />
                <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid #e2e8f0", boxShadow: "0 12px 30px rgba(15,23,42,.08)", fontSize: 12 }} />
                <Area type="monotone" dataKey="registrations" stroke="#2563eb" strokeWidth={2.5} fill="url(#monitorRegistration)" name="Registrasi" />
                <Area type="monotone" dataKey="payments" stroke="#06b6d4" strokeWidth={2.5} fill="url(#monitorPayment)" name="Pembayaran" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-6">
          <AdminSectionHeading eyebrow="Service Level" title="Kesehatan SLA" description="Distribusi antrean review aktif." />
          <div className="mt-7 flex flex-col items-center gap-7 sm:flex-row xl:flex-col 2xl:flex-row">
            <div className="relative grid size-44 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(#10b981 0 ${safePercentage}%, #f59e0b ${safePercentage}% ${safePercentage + Math.round((data.sla.warning / totalSla) * 100)}%, #f43f5e 0)` }}>
              <div className="grid size-32 place-items-center rounded-full bg-white text-center shadow-inner">
                <div>
                  <p className="text-3xl font-black tracking-[-0.04em] text-slate-950">{safePercentage}%</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-slate-400">Dalam SLA</p>
                </div>
              </div>
            </div>
            <div className="w-full space-y-3">
              <SlaRow color="bg-emerald-500" label="Aman" value={data.sla.safe} detail="> 2 jam" />
              <SlaRow color="bg-amber-500" label="Peringatan" value={data.sla.warning} detail="< 2 jam" />
              <SlaRow color="bg-rose-500" label="Terlewati" value={data.sla.breached} detail="Perlu eskalasi" />
            </div>
          </div>
          <Link href="/admin/pendaftar?priority=urgent" className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-700">
            Tangani antrean kritis <ArrowRight className="size-3.5" />
          </Link>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(380px,0.9fr)]">
        <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.06)] sm:p-6">
          <AdminSectionHeading eyebrow="Program Pressure" title="Permintaan vs kapasitas" description="Membantu tim mengantisipasi tekanan seleksi pada program populer." />
          <div className="mt-6 space-y-5">
            {data.programs.map((program) => {
              const ratio = Math.round((program.applicants / program.capacity) * 100);
              const fill = Math.min(100, ratio / 3);
              return (
                <div key={program.id}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-extrabold text-slate-900">{program.level} · {program.name}</p>
                      <p className="mt-1 text-[10px] text-slate-400">{program.applicants} pendaftar · {program.capacity} kursi</p>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold ${ratio >= 250 ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-700"}`}>{ratio}% kapasitas</span>
                  </div>
                  <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${ratio >= 250 ? "bg-gradient-to-r from-blue-600 to-rose-500" : "bg-gradient-to-r from-blue-600 to-cyan-500"}`} style={{ width: `${fill}%` }} /></div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-[28px] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 shadow-[0_14px_45px_rgba(30,64,110,0.05)] sm:p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20"><Lightbulb className="size-5" /></span>
            <div><p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-blue-600">Operational Insights</p><h2 className="mt-1 text-lg font-extrabold text-slate-950">Rekomendasi hari ini</h2></div>
          </div>
          <div className="mt-6 space-y-3">
            <InsightItem icon={<Gauge className="size-4" />} title="Alihkan satu reviewer ke antrean kritis" description="8 pendaftar berpotensi melewati SLA sebelum pukul 11.45." />
            <InsightItem icon={<GraduationCap className="size-4" />} title="Evaluasi kapasitas Teknik Informatika" description="Permintaan telah mencapai lebih dari tiga kali kapasitas awal." />
            <InsightItem icon={<BadgeCheck className="size-4" />} title="Pertahankan momentum pembayaran" description="Konversi membaik setelah pengingat otomatis 24 jam terakhir." />
          </div>
        </section>
      </div>
    </div>
  );
}

function MonitoringMetric({ icon, label, value, detail, tone }: { icon: React.ReactNode; label: string; value: string; detail: string; tone: "blue" | "emerald" | "amber" | "violet" }) {
  const style = { blue: "bg-blue-50 text-blue-700", emerald: "bg-emerald-50 text-emerald-700", amber: "bg-amber-50 text-amber-700", violet: "bg-violet-50 text-violet-700" }[tone];
  return <article className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_12px_38px_rgba(30,64,110,0.05)]"><span className={`grid size-10 place-items-center rounded-2xl ${style}`}>{icon}</span><p className="mt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{label}</p><p className="mt-1.5 text-2xl font-black tracking-[-0.035em] text-slate-950">{value}</p><p className="mt-1.5 text-[10px] leading-5 text-slate-500">{detail}</p></article>;
}

function SlaRow({ color, label, value, detail }: { color: string; label: string; value: number; detail: string }) {
  return <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-3"><span className={`size-2.5 rounded-full ${color}`} /><div className="min-w-0 flex-1"><p className="text-xs font-extrabold text-slate-900">{label}</p><p className="mt-0.5 text-[9px] text-slate-400">{detail}</p></div><span className="text-lg font-black text-slate-950">{value}</span></div>;
}

function InsightItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return <div className="flex gap-3 rounded-2xl border border-blue-100 bg-white p-4"><span className="grid size-8 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">{icon}</span><div><p className="text-xs font-extrabold leading-5 text-slate-900">{title}</p><p className="mt-1 text-[10px] leading-4 text-slate-500">{description}</p></div></div>;
}
