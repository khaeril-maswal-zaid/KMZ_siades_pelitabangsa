import type { ReactNode } from "react";
import type {
  AdminApplicantStatus,
  AdminPriority,
} from "@/features/admin-pmb/types/admin.types";

const statusClassNames: Record<AdminApplicantStatus, string> = {
  "Menunggu Pembayaran": "bg-amber-100 text-amber-800",
  "Menunggu Verifikasi": "bg-blue-100 text-blue-800",
  "Perlu Revisi": "bg-rose-100 text-rose-700",
  Terverifikasi: "bg-emerald-100 text-emerald-700",
  "Lulus Seleksi": "bg-violet-100 text-violet-700",
};

export function ApplicantStatusBadge({
  status,
}: {
  status: AdminApplicantStatus;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold ${statusClassNames[status]}`}
    >
      <span className="size-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: AdminPriority }) {
  const styles = {
    urgent: "bg-rose-100 text-rose-700",
    high: "bg-amber-100 text-amber-700",
    normal: "bg-slate-100 text-slate-500",
  }[priority];
  const label = {
    urgent: "SLA kritis",
    high: "Prioritas",
    normal: "Normal",
  }[priority];

  return (
    <span className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide ${styles}`}>
      {label}
    </span>
  );
}

export function ApplicantAvatar({
  initials,
  size = "md",
}: {
  initials: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass = {
    sm: "size-8 text-[10px]",
    md: "size-10 text-xs",
    lg: "size-14 text-sm",
  }[size];
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 font-black text-white shadow-sm ${sizeClass}`}
    >
      {initials}
    </span>
  );
}

export function AdminSectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-600">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
