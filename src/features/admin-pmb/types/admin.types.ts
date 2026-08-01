export type AdminApplicantStage =
  | "Pembayaran"
  | "Formulir"
  | "Verifikasi"
  | "Seleksi"
  | "Daftar Ulang";

export type AdminApplicantStatus =
  | "Menunggu Pembayaran"
  | "Menunggu Verifikasi"
  | "Perlu Revisi"
  | "Terverifikasi"
  | "Lulus Seleksi";

export type AdminPriority = "urgent" | "high" | "normal";

export type AdminMetric = {
  id: string;
  label: string;
  value: string;
  detail: string;
  trend: string;
  tone: "blue" | "cyan" | "amber" | "emerald";
  icon: "users" | "clock" | "verified" | "payment";
};

export type FunnelStage = {
  id: string;
  label: string;
  count: number;
  conversion: number;
  color: string;
};

export type AdminWorkItem = {
  id: string;
  title: string;
  description: string;
  count: number;
  priority: AdminPriority;
  href: string;
  actionLabel: string;
};

export type AdminActivity = {
  id: string;
  actor: string;
  action: string;
  subject: string;
  time: string;
  tone: "blue" | "emerald" | "amber" | "slate";
};

export type ProgramDemand = {
  id: string;
  name: string;
  level: string;
  applicants: number;
  capacity: number;
  paid: number;
};

export type RegistrationTrend = {
  date: string;
  registrations: number;
  payments: number;
};

export type AdminDashboardData = {
  operator: {
    name: string;
    role: string;
  };
  activeWave: {
    name: string;
    academicYear: string;
    daysRemaining: number;
    endsAt: string;
  };
  metrics: AdminMetric[];
  funnel: FunnelStage[];
  workItems: AdminWorkItem[];
  activities: AdminActivity[];
  programs: ProgramDemand[];
  registrationTrend: RegistrationTrend[];
  sla: {
    safe: number;
    warning: number;
    breached: number;
    averageReviewHours: number;
  };
};

export type ApplicantDocument = {
  id: string;
  label: string;
  status: "verified" | "pending" | "missing";
  uploadedAt: string | null;
};

export type ApplicantTimelineItem = {
  id: string;
  label: string;
  description: string;
  at: string | null;
  status: "completed" | "current" | "upcoming";
};

export type AdminApplicant = {
  id: string;
  registrationNumber: string;
  name: string;
  initials: string;
  email: string;
  whatsapp: string;
  level: string;
  faculty: string;
  program: string;
  wave: string;
  stage: AdminApplicantStage;
  status: AdminApplicantStatus;
  paymentStatus: "Belum Bayar" | "Berhasil" | "Perlu Pemeriksaan";
  registeredAt: string;
  lastActivityAt: string;
  slaDueAt: string | null;
  priority: AdminPriority;
  completeness: number;
  location: string;
  school: string;
  identityNumber: string;
  birthInfo: string;
  gender: string;
  parentNames: string;
  documents: ApplicantDocument[];
  timeline: ApplicantTimelineItem[];
  internalNote: string;
};

export type ApplicantFilters = {
  query?: string;
  status?: AdminApplicantStatus | "Semua";
  stage?: AdminApplicantStage | "Semua";
  priority?: AdminPriority | "Semua";
};

export type ReviewDecisionPayload = {
  applicantId: string;
  decision: "approve" | "revision";
  note: string;
  checklist: string[];
};
