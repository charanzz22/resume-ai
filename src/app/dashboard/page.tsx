
import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import Link from "next/link";

import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  LogOut,
  Palette,
  Plus,
  Sparkles,
  Trash2,
  Pencil,
  CalendarDays,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

// SIGN OUT
async function signOut() {
  "use server";

  const supabase = await createClient();

  await supabase.auth.signOut();

  redirect("/login");
}

// DELETE RESUME
async function deleteResume(formData: FormData) {
  "use server";

  const resumeId = formData.get("resumeId");

  if (typeof resumeId !== "string" || !resumeId) {
    throw new Error("Invalid resume ID.");
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { error } = await supabase
    .from("resumes")
    .delete()
    .eq("id", resumeId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error("Unable to delete this resume.");
  }

  revalidatePath("/dashboard");
}

// LOADING SCREEN
function DashboardLoading() {
  return (
    <main className="min-h-screen bg-[#f8f7fc] p-6">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="mb-8 h-16 rounded-2xl bg-white" />
        <div className="mb-8 h-64 rounded-3xl bg-white" />

        <div className="grid gap-5 md:grid-cols-3">
          <div className="h-36 rounded-2xl bg-white" />
          <div className="h-36 rounded-2xl bg-white" />
          <div className="h-36 rounded-2xl bg-white" />
        </div>
      </div>
    </main>
  );
}

// DASHBOARD CONTENT
async function DashboardContent() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const fullName =
    user.user_metadata?.full_name ||
    user.email?.split("@")[0] ||
    "User";

  const firstName = fullName.split(" ")[0];
  const initial = firstName.charAt(0).toUpperCase();

  // FETCH SAVED RESUMES
  const {
    data: resumes,
    error: resumeError,
  } = await supabase
    .from("resumes")
    .select("id, title, template, created_at, updated_at")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  const resumeList = resumes ?? [];
  const totalResumes = resumeList.length;

  return (
    <main className="min-h-screen bg-[#f8f7fc] text-gray-900">

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-200">
              <FileText size={23} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight">
                Resume <span className="text-purple-600">Here</span>
              </h1>

              <p className="text-[10px] font-semibold tracking-[0.2em] text-gray-400">
                RESUME CREATOR
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-gray-100 bg-gray-50 px-3 py-2 sm:px-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
                {initial}
              </div>

              <span className="max-w-32 truncate text-sm font-semibold text-gray-700">
                {fullName}
              </span>
            </div>

            <form action={signOut}>
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut size={17} />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8">

        {/* WELCOME */}
        <section className="relative mb-9 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#5425c8] via-[#6638d5] to-[#3520a3] p-8 text-white shadow-xl shadow-purple-200/50 sm:p-11">

          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-[45px] border-white/5" />

          <div className="pointer-events-none absolute -bottom-32 right-52 h-64 w-64 rounded-full bg-purple-400/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-purple-100">
              <Sparkles size={14} />
              YOUR CAREER WORKSPACE
            </div>

            <h2 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
              Welcome back, {firstName}!
            </h2>

            <p className="mb-8 max-w-xl text-sm leading-7 text-purple-100 sm:text-base">
              Your next opportunity starts with a great resume. Create,
              customize and manage your professional resumes in one
              beautiful workspace.
            </p>

            {/* FIXED CREATE BUTTON */}
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#5425c8] shadow-lg transition hover:bg-purple-100"
            >
              <Plus size={19} className="text-[#5425c8]" />
              <span className="text-[#5425c8]">
                Create New Resume
              </span>
              <ArrowRight size={17} className="text-[#5425c8]" />
            </Link>

          </div>

          <div className="absolute bottom-8 right-10 hidden opacity-20 lg:block">
            <FileText size={150} strokeWidth={1} />
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="mb-10">
          <div className="mb-5">
            <p className="mb-1 text-xs font-bold tracking-[0.2em] text-purple-600">
              YOUR OVERVIEW
            </p>

            <h2 className="text-2xl font-extrabold tracking-tight">
              Dashboard Overview
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Everything you need to manage your career documents.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {/* TOTAL RESUMES */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <FileText size={23} />
                </div>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500">
                  Documents
                </span>
              </div>

              <h3 className="text-3xl font-extrabold">
                {totalResumes}
              </h3>

              <p className="mt-1 font-semibold text-gray-700">
                Total Resumes
              </p>

              <p className="mt-2 text-xs text-gray-400">
                Your saved resumes.
              </p>
            </div>

            {/* TEMPLATES */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <Palette size={23} />
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                  Designs
                </span>
              </div>

              <h3 className="text-3xl font-extrabold">
                100+
              </h3>

              <p className="mt-1 font-semibold text-gray-700">
                Resume Designs
              </p>

              <p className="mt-2 text-xs text-gray-400">
                Professional styles and layouts.
              </p>
            </div>

            {/* ACCOUNT STATUS */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                  <CheckCircle2 size={23} />
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                  Verified session
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-green-600">
                Active
              </h3>

              <p className="mt-1 font-semibold text-gray-700">
                Account Status
              </p>

              <p className="mt-2 text-xs text-gray-400">
                You are successfully signed in.
              </p>
            </div>
          </div>
        </section>

        {/* MY RESUMES */}
        <section className="mb-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-xs font-bold tracking-[0.2em] text-purple-600">
                YOUR DOCUMENTS
              </p>

              <h2 className="text-2xl font-extrabold tracking-tight">
                My Resumes
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Create and organize all your resumes here.
              </p>
            </div>

            <Link
              href="/templates"
              className="flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-purple-700"
            >
              <Plus size={18} />
              New Resume
            </Link>
          </div>

          {/* DATABASE ERROR */}
          {resumeError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
              Unable to load your resumes: {resumeError.message}
            </div>
          )}

          {/* RESUME CARDS */}
          {!resumeError && totalResumes > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {resumeList.map((resume) => (
                <div
                  key={resume.id}
                  className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
                >
                  <div className="mb-5 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                      <FileText size={24} />
                    </div>

                    <span className="max-w-[160px] truncate rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-600">
                      {resume.template || "Professional"}
                    </span>
                  </div>

                  <h3 className="mb-2 truncate text-lg font-bold text-gray-900">
                    {resume.title}
                  </h3>

                  <div className="mb-5 flex items-center gap-2 text-xs text-gray-400">
                    <CalendarDays size={14} />

                    Updated{" "}
                    {resume.updated_at
                      ? new Date(resume.updated_at).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "Recently"}
                  </div>

                  <div className="flex gap-2 border-t border-gray-100 pt-4">

                    {/* EDIT */}
                    <Link
                      href={`/customize?id=${resume.id}`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-purple-700"
                    >
                      <Pencil size={15} />
                      Edit
                    </Link>

                    {/* DELETE */}
                    <form action={deleteResume}>
                      <input
                        type="hidden"
                        name="resumeId"
                        value={resume.id}
                      />

                      <button
                        type="submit"
                        className="flex items-center justify-center rounded-xl border border-red-100 px-4 py-2.5 text-red-500 transition hover:bg-red-50"
                        title="Delete resume"
                        aria-label={`Delete ${resume.title}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* EMPTY STATE */}
          {!resumeError && totalResumes === 0 && (
            <div className="rounded-3xl border border-dashed border-purple-200 bg-white px-6 py-16 text-center">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-purple-50 text-purple-500">
                <FileText size={38} strokeWidth={1.5} />
              </div>

              <h3 className="mb-2 text-xl font-extrabold">
                No resumes yet
              </h3>

              <p className="mx-auto max-w-md text-sm leading-6 text-gray-500">
                You haven't created any resumes yet. Start building your
                professional profile with our collection of unique
                resume templates.
              </p>

              <Link
                href="/templates"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-xs font-bold text-purple-600 transition hover:bg-purple-100"
              >
                <Sparkles size={14} />
                Explore Templates
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </section>

        {/* QUICK ACCESS */}
        <section>
          <div className="mb-5">
            <p className="mb-1 text-xs font-bold tracking-[0.2em] text-purple-600">
              GET STARTED
            </p>

            <h2 className="text-2xl font-extrabold tracking-tight">
              Quick Access
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {/* TEMPLATES */}
            <Link
              href="/templates"
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <Palette size={23} />
                </div>

                <ArrowRight
                  size={20}
                  className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-purple-600"
                />
              </div>

              <h3 className="mb-2 font-bold">
                Professional Templates
              </h3>

              <p className="mb-4 text-sm leading-6 text-gray-500">
                Explore professional resume styles designed for different
                career paths.
              </p>

              <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-600">
                Explore Templates
              </span>
            </Link>

            {/* RESUME BUILDER */}
            <Link
              href="/templates"
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <BriefcaseBusiness size={23} />
                </div>

                <ArrowRight
                  size={20}
                  className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </div>

              <h3 className="mb-2 font-bold">
                Resume Builder
              </h3>

              <p className="mb-4 text-sm leading-6 text-gray-500">
                Enter your information, customize your design and create
                a professional resume.
              </p>

              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600">
                Start Building
              </span>
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-12 border-t border-gray-200 py-7 text-center">
          <p className="text-xs text-gray-400">
            © 2026 Resume Here. Build your future, one resume at a time.
          </p>
        </footer>

      </div>
    </main>
  );
}

// MAIN PAGE
export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <DashboardContent />
    </Suspense>
  );
}
