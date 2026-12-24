
"use client";

import { useMemo, useState } from "react";
import {
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Target,
  Search,
  TrendingUp,
  FileText,
  Lightbulb,
} from "lucide-react";

type Personal = {
  name: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string;
  projects: string;
  certifications: string;
};

type Experience = {
  role: string;
  company: string;
  description: string;
};

type Education = {
  degree: string;
  school: string;
  details: string;
};

type Props = {
  personal: Personal;
  experiences: Experience[];
  education: Education[];
};

const stopWords = new Set([
  "the", "and", "for", "with", "you", "your", "are", "our",
  "will", "from", "that", "this", "have", "has", "was", "were",
  "who", "what", "when", "where", "how", "can", "all", "any",
  "job", "role", "work", "team", "using", "use", "ability",
  "strong", "good", "excellent", "required", "preferred",
  "years", "year", "experience", "candidate", "skills",
]);

function words(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length >= 3 && !stopWords.has(word));
}

export default function AtsChecker({
  personal,
  experiences,
  education,
}: Props) {
  const [jobDescription, setJobDescription] = useState("");

  const result = useMemo(() => {
    const experienceText = experiences
      .map((item) => `${item.role} ${item.company} ${item.description}`)
      .join(" ");

    const educationText = education
      .map((item) => `${item.degree} ${item.school} ${item.details}`)
      .join(" ");

    const resumeText = [
      personal.name,
      personal.jobTitle,
      personal.email,
      personal.phone,
      personal.location,
      personal.summary,
      personal.skills,
      personal.projects,
      personal.certifications,
      experienceText,
      educationText,
    ].join(" ");

    const checks = [
      {
        label: "Full name added",
        passed: Boolean(personal.name.trim()),
        points: 5,
        tip: "Add your full name at the top of your resume.",
      },
      {
        label: "Email address added",
        passed: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email),
        points: 5,
        tip: "Add a valid professional email address.",
      },
      {
        label: "Phone number added",
        passed: personal.phone.trim().length >= 7,
        points: 5,
        tip: "Add a reachable phone number.",
      },
      {
        label: "Professional title added",
        passed: Boolean(personal.jobTitle.trim()),
        points: 5,
        tip: "Add a title that matches the role you want.",
      },
      {
        label: "Professional summary",
        passed: personal.summary.trim().length >= 60,
        points: 15,
        tip: "Write a focused summary of around 2–4 sentences.",
      },
      {
        label: "Skills section",
        passed: words(personal.skills).length >= 3,
        points: 15,
        tip: "Add relevant technical and professional skills.",
      },
      {
        label: "Work experience",
        passed: experiences.some(
          (item) => item.role.trim() && item.company.trim()
        ),
        points: 15,
        tip: "Add roles, organizations and responsibilities. Internships and relevant projects can also help.",
      },
      {
        label: "Education section",
        passed: education.some(
          (item) => item.degree.trim() || item.school.trim()
        ),
        points: 10,
        tip: "Add your degree, college and graduation dates.",
      },
      {
        label: "Projects or certifications",
        passed: Boolean(
          personal.projects.trim() || personal.certifications.trim()
        ),
        points: 10,
        tip: "Add relevant projects or certifications if you have them.",
      },
      {
        label: "Resume content",
        passed: resumeText.trim().length >= 250,
        points: 10,
        tip: "Add more meaningful details to your resume.",
      },
      {
        label: "Achievement-focused experience",
        passed: /\b(increased|improved|developed|created|built|managed|led|reduced|achieved|delivered|implemented|designed|automated|launched)\b/i.test(experienceText),
        points: 5,
        tip: "Use action verbs to describe your contributions and achievements.",
      },
    ];

    const score = checks.reduce(
      (total, item) => total + (item.passed ? item.points : 0),
      0
    );

    const jobWords = [...new Set(words(jobDescription))];
    const resumeWords = new Set(words(resumeText));

    const matched = jobWords.filter((word) => resumeWords.has(word));
    const missing = jobWords.filter((word) => !resumeWords.has(word));

    const matchScore = jobWords.length
      ? Math.round((matched.length / jobWords.length) * 100)
      : null;

    return {
      score,
      checks,
      matched,
      missing,
      matchScore,
    };
  }, [personal, experiences, education, jobDescription]);

  const suggestions = result.checks.filter((item) => !item.passed);

  const scoreLabel =
    result.score >= 85
      ? "Strong foundation"
      : result.score >= 65
        ? "Good progress"
        : result.score >= 40
          ? "Needs improvement"
          : "Needs more information";

  const scoreColor =
    result.score >= 85
      ? "text-green-600"
      : result.score >= 65
        ? "text-blue-600"
        : result.score >= 40
          ? "text-amber-600"
          : "text-red-600";

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-600">
          <ShieldCheck size={16} />
          Resume analysis
        </div>

        <h2 className="text-xl font-extrabold text-gray-900">
          ATS Resume Checker
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Check your resume content, find missing keywords and improve
          your resume before applying.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-[190px_1fr]">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-purple-100 bg-purple-50 p-6">
          <div className="relative flex h-32 w-32 items-center justify-center">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="49"
                stroke="#e9d5ff"
                strokeWidth="10"
                fill="none"
              />
              <circle
                cx="60"
                cy="60"
                r="49"
                stroke="currentColor"
                strokeWidth="10"
                fill="none"
                strokeDasharray={`${(result.score / 100) * 307.9} 307.9`}
                strokeLinecap="round"
                className={scoreColor}
              />
            </svg>

            <div className="absolute text-center">
              <div className={`text-4xl font-black ${scoreColor}`}>
                {result.score}
              </div>
              <div className="text-xs font-semibold text-gray-500">
                out of 100
              </div>
            </div>
          </div>

          <h3 className="mt-3 text-sm font-bold text-gray-900">
            {scoreLabel}
          </h3>

          <p className="mt-1 text-center text-xs text-gray-500">
            Resume completeness score
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="mb-4 flex items-center gap-2">
            <Target size={18} className="text-purple-600" />
            <h3 className="font-bold text-gray-900">
              Section analysis
            </h3>
          </div>

          <div className="space-y-3">
            {result.checks.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2">
                  {item.passed ? (
                    <CheckCircle2 size={17} className="shrink-0 text-green-600" />
                  ) : (
                    <AlertCircle size={17} className="shrink-0 text-amber-500" />
                  )}
                  <span className="text-sm text-gray-700">
                    {item.label}
                  </span>
                </div>

                <span className="text-xs font-bold text-gray-400">
                  {item.passed ? `+${item.points}` : `0/${item.points}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="mb-3 flex items-center gap-2">
          <Search size={18} className="text-purple-600" />
          <h3 className="font-bold text-gray-900">
            Job description keyword matcher
          </h3>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-gray-500">
          Paste the job description below. We'll compare its important
          words with the content in your current resume.
        </p>

        <textarea
          value={jobDescription}
          onChange={(event) => setJobDescription(event.target.value)}
          rows={6}
          placeholder="Paste the job description here..."
          className="w-full rounded-xl border border-gray-200 p-4 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
        />

        {result.matchScore !== null && (
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-gray-800">
                  Keyword coverage
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {result.matched.length} of{" "}
                  {result.matched.length + result.missing.length} unique
                  keywords found
                </p>
              </div>

              <span className="text-2xl font-black text-purple-600">
                {result.matchScore}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-purple-600 transition-all"
                style={{ width: `${result.matchScore}%` }}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-green-50 p-4">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-green-800">
                  <CheckCircle2 size={16} />
                  Matched keywords
                </h4>

                <div className="flex flex-wrap gap-2">
                  {result.matched.length ? (
                    result.matched.map((word) => (
                      <span
                        key={word}
                        className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-green-700"
                      >
                        {word}
                      </span>
                    ))
                  ) : (
                    <p className="text-xs text-gray-500">
                      No matching keywords yet.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-amber-50 p-4">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-amber-800">
                  <AlertCircle size={16} />
                  Missing keywords
                </h4>

                <div className="flex flex-wrap gap-2">
                  {result.missing.length ? (
                    result.missing.slice(0, 35).map((word) => (
                      <span
                        key={word}
                        className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-amber-700"
                      >
                        {word}
                      </span>
                    ))
                  ) : (
                    <p className="text-xs text-gray-500">
                      No missing keywords detected.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-gray-400">
              Keyword matching is approximate. Related terms, context,
              synonyms and employer-specific ATS rules may not be detected.
              Only add keywords that honestly describe your experience.
            </p>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Lightbulb size={19} className="text-amber-500" />
          <h3 className="font-bold text-gray-900">
            Recommendations to improve your resume
          </h3>
        </div>

        {suggestions.length ? (
          <div className="space-y-3">
            {suggestions.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-xl bg-amber-50 p-3"
              >
                <TrendingUp
                  size={17}
                  className="mt-0.5 shrink-0 text-amber-600"
                />
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs text-gray-600">
                    {item.tip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4">
            <CheckCircle2 className="text-green-600" />
            <p className="text-sm font-medium text-green-800">
              All basic resume checks passed. You can still improve
              keyword relevance for each job.
            </p>
          </div>
        )}
      </div>

      <div className="rounded-xl bg-gray-50 p-4">
        <div className="flex items-start gap-2">
          <FileText size={16} className="mt-0.5 shrink-0 text-gray-500" />
          <p className="text-xs leading-relaxed text-gray-500">
            This is an estimated content-based checker, not an actual
            employer ATS scan. It does not upload your resume to an
            employer system or guarantee selection.
          </p>
        </div>
      </div>
    </div>
  );
}
