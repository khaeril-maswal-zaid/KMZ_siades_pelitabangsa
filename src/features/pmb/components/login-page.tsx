"use client";

import {
  ArrowRight,
  AtSign,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/context/auth-provider";
import { useLogin } from "@/features/auth/hooks/use-auth-mutations";
import { CampusLogo } from "@/features/pmb/components/campus-logo";
import { usePmbRegistration } from "@/features/pmb/context/pmb-registration-provider";
import { usePmbLanding } from "@/features/pmb/hooks/use-pmb-landing";
import { getApiErrorMessage } from "@/lib/api-error";

const inputClassName =
  "min-h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

export function LoginPage() {
  const router = useRouter();
  const { data } = usePmbLanding();
  const { completeRegistration } = usePmbRegistration();
  const { establishSession, isAuthenticated, isReady } = useAuth();
  const login = useLogin();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  console.log(isAuthenticated, isReady, router);

  useEffect(() => {
    if (isReady && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isReady, router]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!identifier.trim() || !password) {
      toast.error("Masukkan email dan password.");
      return;
    }

    try {
      const result = await login.mutateAsync({
        email: identifier.trim().toLowerCase(),
        password,
      });
      establishSession(result.token, result.user);
      completeRegistration(result.applicant);
      toast.success("Login berhasil.");
      router.push("/dashboard");
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          "Login belum berhasil. Silakan coba kembali.",
        ),
      );
    }
  }

  if (!data) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f4f8ff]">
        <div className="size-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#f5f8fd] text-slate-950">
      <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            aria-label="Kembali ke Landing Page PMB"
            className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4"
          >
            <CampusLogo campus={data.campus} />
          </Link>
          <Link
            href="/pendaftaran/pilih-program"
            className="inline-flex min-h-10 items-center justify-center rounded-xl px-4 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-700"
          >
            Daftar PMB
          </Link>
        </div>
      </header>

      <main className="relative">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[840px] -translate-x-1/2 rounded-full bg-blue-200/40 blur-[110px]" />
        <section className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-[1180px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_420px] lg:px-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3.5 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-blue-700 shadow-sm">
              <ShieldCheck className="size-3.5" />
              Portal Camaba
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-[-0.055em] text-slate-950 sm:text-5xl">
              Masuk untuk melanjutkan proses PMB.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Gunakan akun yang dibuat saat registrasi untuk mengakses
              dashboard, pembayaran, formulir, dan jadwal Seleksi Tes Potensi
              Akademik.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(30,64,110,0.12)] sm:p-7"
            noValidate
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-600">
              Login Camaba
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-slate-950">
              Selamat datang kembali.
            </h2>

            <div className="mt-7 space-y-5">
              <label className="block">
                <span className="mb-2 block text-xs font-bold text-slate-700">
                  Email
                </span>
                <span className="relative block">
                  <AtSign className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={identifier}
                    onChange={(event) => setIdentifier(event.target.value)}
                    className={`${inputClassName} pl-11`}
                    placeholder="nama@email.com"
                    type="email"
                    autoComplete="email"
                  />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-bold text-slate-700">
                  Password
                </span>
                <span className="relative block">
                  <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    type={showPassword ? "text" : "password"}
                    className={`${inputClassName} px-11`}
                    placeholder="Masukkan password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={
                      showPassword
                        ? "Sembunyikan password"
                        : "Tampilkan password"
                    }
                    className="absolute right-2.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={login.isPending}
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-wait disabled:bg-blue-400 disabled:hover:translate-y-0"
            >
              {login.isPending ? "Memproses login..." : "Masuk ke Dashboard"}
              {!login.isPending && <ArrowRight className="size-4" />}
            </button>

            <p className="mt-5 text-center text-xs leading-5 text-slate-500">
              Belum punya akun?{" "}
              <Link
                href="/pendaftaran/pilih-program"
                className="font-bold text-blue-700 hover:text-blue-800"
              >
                Mulai pendaftaran
              </Link>
            </p>
          </form>
        </section>
      </main>
    </div>
  );
}
