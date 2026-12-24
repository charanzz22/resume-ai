
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  LockKeyhole,
  Mail,
  User,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const isRegister = mode === "register";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      if (isRegister) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name.trim(),
            },
          },
        });

        if (error) throw error;

        if (data.session) {
          router.push("/dashboard");
          router.refresh();
          return;
        }

        setSuccess(
          "Your account has been created! Please check your email to confirm your account before logging in."
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push("/dashboard");
        router.refresh();
        return;
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#faf9ff] text-[#171326]">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left branding panel */}
        <section className="relative hidden overflow-hidden bg-[#211344] px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
          <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />
          <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />

          <Link href="/" className="relative z-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#6d3de5]">
              <FileText size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight">
              Resume <span className="text-purple-300">Here</span>
            </span>
          </Link>

          <div className="relative z-10 max-w-lg">
            <div className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-purple-200">
              Your career journey starts here
            </div>

            <h1 className="text-5xl font-bold leading-tight xl:text-6xl">
              Build a resume that opens doors.
            </h1>

            <p className="mt-6 text-lg leading-8 text-purple-100/75">
              Create beautiful, professional resumes that showcase your
              skills, experience and achievements.
            </p>

            <div className="mt-12 rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-semibold text-purple-100">
                  YOUR NEXT OPPORTUNITY
                </span>
                <CheckCircle2 className="text-purple-300" />
              </div>

              <div className="rounded-xl bg-white p-5 text-[#211344] shadow-2xl">
                <div className="h-2 w-28 rounded bg-purple-200" />
                <div className="mt-3 h-4 w-48 rounded bg-[#211344]" />
                <div className="mt-2 h-2 w-36 rounded bg-gray-200" />
                <div className="mt-6 h-px bg-gray-200" />
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div>
                    <div className="h-2 w-20 rounded bg-purple-200" />
                    <div className="mt-3 h-2 w-full rounded bg-gray-200" />
                    <div className="mt-2 h-2 w-4/5 rounded bg-gray-200" />
                  </div>
                  <div>
                    <div className="h-2 w-20 rounded bg-purple-200" />
                    <div className="mt-3 h-2 w-full rounded bg-gray-200" />
                    <div className="mt-2 h-2 w-4/5 rounded bg-gray-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-sm text-purple-200/60">
            © 2026 Resume Here. All rights reserved.
          </p>
        </section>

        {/* Right form panel */}
        <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12">
          <div className="w-full max-w-md">
            <Link
              href="/"
              className="mb-12 flex items-center gap-2 lg:hidden"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6d3de5] text-white">
                <FileText size={22} />
              </div>
              <span className="text-xl font-bold">
                Resume <span className="text-[#6d3de5]">Here</span>
              </span>
            </Link>

            <div className="mb-9">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#8055df]">
                {isRegister ? "GET STARTED" : "WELCOME BACK"}
              </p>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {isRegister ? "Create your account" : "Welcome back!"}
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                {isRegister
                  ? "Create your account and start building your professional resume."
                  : "Sign in to continue building your professional future."}
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {success && (
              <div
                role="status"
                className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-800"
              >
                {success}
                <p className="mt-2">
                  <Link
                    href="/login"
                    className="font-semibold underline"
                  >
                    Go to login
                  </Link>
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {isRegister && (
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Full name
                  </label>
                  <div className="relative">
                    <User
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                      autoComplete="name"
                      className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#8055df] focus:ring-4 focus:ring-purple-100"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#8055df] focus:ring-4 focus:ring-purple-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    required
                    minLength={8}
                    autoComplete={
                      isRegister ? "new-password" : "current-password"
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-[#8055df] focus:ring-4 focus:ring-purple-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#6d3de5]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {!isRegister && (
                <div className="flex justify-end">
                  <span className="text-xs text-gray-400">
                    Forgot your password? Password recovery will be added
                    later.
                  </span>
                </div>
              )}

              {isRegister && (
                <p className="text-xs leading-5 text-gray-500">
                  By creating an account, you agree to use Resume Here
                  responsibly.
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6d3de5] px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-[#5930c7] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Please wait...
                  </>
                ) : (
                  <>
                    {isRegister ? "Create account" : "Sign in"}
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400">OR</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <p className="text-center text-sm text-gray-500">
              {isRegister
                ? "Already have an account?"
                : "Don't have an account?"}{" "}
              <Link
                href={isRegister ? "/login" : "/register"}
                className="font-bold text-[#6d3de5] hover:underline"
              >
                {isRegister ? "Sign in" : "Create an account"}
              </Link>
            </p>

            <p className="mt-10 text-center text-xs text-gray-400">
              Your career deserves a better beginning.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
