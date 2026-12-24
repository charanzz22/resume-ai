
"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Plus,
  Trash2,
  User,
  BriefcaseBusiness,
  GraduationCap,
  Wrench,
  FolderKanban,
  Award,
  FileText,
  Eye,
  Palette,
  Save,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MapPin,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Experience = {
  id: number;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  description: string;
};

type Education = {
  id: number;
  degree: string;
  school: string;
  location: string;
  startYear: string;
  endYear: string;
  details: string;
  year?: string;
};

type ResumeData = {
  name: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  github: string;
  summary: string;
  skills: string;
  projects: string;
  certifications: string;
  languages: string;
};

type TemplateSettings = {
  name?: string;
  color?: string;
  style?: string;
  layout?: string;
  field?: string;
  design?: string;
};

type SavedResumeContent = {
  personal?: Partial<ResumeData>;
  experiences?: Experience[];
  education?: Education[];
  templateSettings?: TemplateSettings;
};

type CollegeOption = {
  name: string;
  location: string;
};

type LocationOption = {
  city: string;
  state: string;
  country: string;
};

type ATSCheck = {
  label: string;
  passed: boolean;
  points: number;
  suggestion: string;
};

type ATSResult = {
  score: number;
  checks: ATSCheck[];
  suggestions: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
};

const initialData: ResumeData = {
  name: "",
  jobTitle: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  github: "",
  summary: "",
  skills: "",
  projects: "",
  certifications: "",
  languages: "",
};

const initialExperience: Experience[] = [
  {
    id: 1,
    role: "",
    company: "",
    location: "",
    start: "",
    end: "",
    description: "",
  },
];

const initialEducation: Education[] = [
  {
    id: 1,
    degree: "",
    school: "",
    location: "",
    startYear: "",
    endYear: "",
    details: "",
  },
];

const emptyExperience = (): Experience => ({
  id: Date.now() + Math.floor(Math.random() * 1000),
  role: "",
  company: "",
  location: "",
  start: "",
  end: "",
  description: "",
});

const emptyEducation = (): Education => ({
  id: Date.now() + Math.floor(Math.random() * 1000),
  degree: "",
  school: "",
  location: "",
  startYear: "",
  endYear: "",
  details: "",
});

const indianColleges: CollegeOption[] = [
  { name: "GITAM (Deemed to be University)", location: "Visakhapatnam, Andhra Pradesh" },
  { name: "GITAM (Deemed to be University) - Hyderabad Campus", location: "Hyderabad, Telangana" },
  { name: "GITAM (Deemed to be University) - Bengaluru Campus", location: "Bengaluru, Karnataka" },
  { name: "Andhra University", location: "Visakhapatnam, Andhra Pradesh" },
  { name: "JNTU Kakinada", location: "Kakinada, Andhra Pradesh" },
  { name: "JNTU Hyderabad", location: "Hyderabad, Telangana" },
  { name: "Acharya Nagarjuna University", location: "Guntur, Andhra Pradesh" },
  { name: "Sri Venkateswara University", location: "Tirupati, Andhra Pradesh" },
  { name: "IIT Madras", location: "Chennai, Tamil Nadu" },
  { name: "IIT Bombay", location: "Mumbai, Maharashtra" },
  { name: "IIT Delhi", location: "New Delhi, Delhi" },
  { name: "IIT Hyderabad", location: "Hyderabad, Telangana" },
  { name: "IIT Kanpur", location: "Kanpur, Uttar Pradesh" },
  { name: "IIT Kharagpur", location: "Kharagpur, West Bengal" },
  { name: "IIT Roorkee", location: "Roorkee, Uttarakhand" },
  { name: "NIT Warangal", location: "Warangal, Telangana" },
  { name: "NIT Trichy", location: "Tiruchirappalli, Tamil Nadu" },
  { name: "NIT Surathkal", location: "Mangaluru, Karnataka" },
  { name: "BITS Pilani", location: "Pilani, Rajasthan" },
  { name: "BITS Hyderabad", location: "Hyderabad, Telangana" },
  { name: "VIT Vellore", location: "Vellore, Tamil Nadu" },
  { name: "VIT Chennai", location: "Chennai, Tamil Nadu" },
  { name: "SRM Institute of Science and Technology", location: "Chennai, Tamil Nadu" },
  { name: "Amrita Vishwa Vidyapeetham", location: "Coimbatore, Tamil Nadu" },
  { name: "Manipal Academy of Higher Education", location: "Manipal, Karnataka" },
  { name: "Lovely Professional University", location: "Phagwara, Punjab" },
  { name: "Chandigarh University", location: "Mohali, Punjab" },
  { name: "University of Hyderabad", location: "Hyderabad, Telangana" },
  { name: "Osmania University", location: "Hyderabad, Telangana" },
  { name: "University of Delhi", location: "New Delhi, Delhi" },
  { name: "Banaras Hindu University", location: "Varanasi, Uttar Pradesh" },
  { name: "Jawaharlal Nehru University", location: "New Delhi, Delhi" },
  { name: "Anna University", location: "Chennai, Tamil Nadu" },
  { name: "Christ University", location: "Bengaluru, Karnataka" },
  { name: "Symbiosis International University", location: "Pune, Maharashtra" },
  { name: "Jadavpur University", location: "Kolkata, West Bengal" },
  { name: "University of Calcutta", location: "Kolkata, West Bengal" },
  { name: "University of Mumbai", location: "Mumbai, Maharashtra" },
  { name: "Savitribai Phule Pune University", location: "Pune, Maharashtra" },
  { name: "Koneru Lakshmaiah Education Foundation (KL University)", location: "Vaddeswaram, Andhra Pradesh" },
  { name: "SRM University AP", location: "Amaravati, Andhra Pradesh" },
  { name: "Vignan's Foundation for Science, Technology and Research", location: "Guntur, Andhra Pradesh" },
  { name: "Gayatri Vidya Parishad College of Engineering", location: "Visakhapatnam, Andhra Pradesh" },
  { name: "Anil Neerukonda Institute of Technology and Sciences", location: "Visakhapatnam, Andhra Pradesh" },
  { name: "Raghu Engineering College", location: "Visakhapatnam, Andhra Pradesh" },
  { name: "MVGR College of Engineering", location: "Vizianagaram, Andhra Pradesh" },
  { name: "GMR Institute of Technology", location: "Rajam, Andhra Pradesh" },
];

const indianLocations: LocationOption[] = [
  { city: "Visakhapatnam", state: "Andhra Pradesh", country: "India" },
  { city: "Vijayawada", state: "Andhra Pradesh", country: "India" },
  { city: "Guntur", state: "Andhra Pradesh", country: "India" },
  { city: "Tirupati", state: "Andhra Pradesh", country: "India" },
  { city: "Kakinada", state: "Andhra Pradesh", country: "India" },
  { city: "Rajahmundry", state: "Andhra Pradesh", country: "India" },
  { city: "Nellore", state: "Andhra Pradesh", country: "India" },
  { city: "Anantapur", state: "Andhra Pradesh", country: "India" },
  { city: "Kadapa", state: "Andhra Pradesh", country: "India" },
  { city: "Vizianagaram", state: "Andhra Pradesh", country: "India" },
  { city: "Srikakulam", state: "Andhra Pradesh", country: "India" },
  { city: "Amaravati", state: "Andhra Pradesh", country: "India" },
  { city: "Hyderabad", state: "Telangana", country: "India" },
  { city: "Warangal", state: "Telangana", country: "India" },
  { city: "Karimnagar", state: "Telangana", country: "India" },
  { city: "Nizamabad", state: "Telangana", country: "India" },
  { city: "Bengaluru", state: "Karnataka", country: "India" },
  { city: "Mysuru", state: "Karnataka", country: "India" },
  { city: "Mangaluru", state: "Karnataka", country: "India" },
  { city: "Hubballi", state: "Karnataka", country: "India" },
  { city: "Chennai", state: "Tamil Nadu", country: "India" },
  { city: "Coimbatore", state: "Tamil Nadu", country: "India" },
  { city: "Madurai", state: "Tamil Nadu", country: "India" },
  { city: "Tiruchirappalli", state: "Tamil Nadu", country: "India" },
  { city: "Salem", state: "Tamil Nadu", country: "India" },
  { city: "Mumbai", state: "Maharashtra", country: "India" },
  { city: "Pune", state: "Maharashtra", country: "India" },
  { city: "Nagpur", state: "Maharashtra", country: "India" },
  { city: "Nashik", state: "Maharashtra", country: "India" },
  { city: "New Delhi", state: "Delhi", country: "India" },
  { city: "Gurugram", state: "Haryana", country: "India" },
  { city: "Faridabad", state: "Haryana", country: "India" },
  { city: "Noida", state: "Uttar Pradesh", country: "India" },
  { city: "Lucknow", state: "Uttar Pradesh", country: "India" },
  { city: "Kanpur", state: "Uttar Pradesh", country: "India" },
  { city: "Varanasi", state: "Uttar Pradesh", country: "India" },
  { city: "Agra", state: "Uttar Pradesh", country: "India" },
  { city: "Jaipur", state: "Rajasthan", country: "India" },
  { city: "Jodhpur", state: "Rajasthan", country: "India" },
  { city: "Udaipur", state: "Rajasthan", country: "India" },
  { city: "Kolkata", state: "West Bengal", country: "India" },
  { city: "Siliguri", state: "West Bengal", country: "India" },
  { city: "Ahmedabad", state: "Gujarat", country: "India" },
  { city: "Surat", state: "Gujarat", country: "India" },
  { city: "Vadodara", state: "Gujarat", country: "India" },
  { city: "Rajkot", state: "Gujarat", country: "India" },
  { city: "Bhopal", state: "Madhya Pradesh", country: "India" },
  { city: "Indore", state: "Madhya Pradesh", country: "India" },
  { city: "Jabalpur", state: "Madhya Pradesh", country: "India" },
  { city: "Kochi", state: "Kerala", country: "India" },
  { city: "Thiruvananthapuram", state: "Kerala", country: "India" },
  { city: "Kozhikode", state: "Kerala", country: "India" },
  { city: "Thrissur", state: "Kerala", country: "India" },
  { city: "Chandigarh", state: "Chandigarh", country: "India" },
  { city: "Ludhiana", state: "Punjab", country: "India" },
  { city: "Amritsar", state: "Punjab", country: "India" },
  { city: "Dehradun", state: "Uttarakhand", country: "India" },
  { city: "Patna", state: "Bihar", country: "India" },
  { city: "Ranchi", state: "Jharkhand", country: "India" },
  { city: "Bhubaneswar", state: "Odisha", country: "India" },
  { city: "Cuttack", state: "Odisha", country: "India" },
  { city: "Raipur", state: "Chhattisgarh", country: "India" },
  { city: "Guwahati", state: "Assam", country: "India" },
  { city: "Shillong", state: "Meghalaya", country: "India" },
  { city: "Panaji", state: "Goa", country: "India" },
];

function FormInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-gray-700">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder || label}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
      />
    </label>
  );
}

function FormTextarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-gray-700">
        {label}
      </span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder || label}
        rows={rows}
        className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
      />
    </label>
  );
}

function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="rounded-xl bg-purple-100 p-2.5 text-purple-600">
        {icon}
      </div>
      <div>
        <h2 className="font-bold text-gray-900">{title}</h2>
        {description && (
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        )}
      </div>
    </div>
  );
}

function LocationAutocomplete({
  value,
  onChange,
  label = "Location",
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const query = value.trim().toLowerCase();

  const suggestions = query
    ? indianLocations
        .filter((item) =>
          `${item.city}, ${item.state}, ${item.country}`
            .toLowerCase()
            .includes(query)
        )
        .slice(0, 7)
    : [];

  return (
    <div className="relative">
      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
        {label}
      </label>
      <div className="relative">
        <MapPin
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
          }}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          placeholder="Start typing a city, e.g. Visak..."
          autoComplete="off"
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-9 pr-4 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
        />
      </div>

      {open && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-60 overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
          {suggestions.map((item) => {
            const fullName = `${item.city}, ${item.state}, ${item.country}`;

            return (
              <button
                key={fullName}
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(fullName);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-lg p-3 text-left hover:bg-purple-50"
              >
                <MapPin size={17} className="shrink-0 text-purple-600" />
                <span>
                  <span className="block text-sm font-semibold text-gray-800">
                    {item.city}
                  </span>
                  <span className="block text-xs text-gray-500">
                    {item.state}, {item.country}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {open && query && suggestions.length === 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-xl border border-gray-200 bg-white p-3 text-xs text-gray-500 shadow-lg">
          No matching location found. You can enter the full location manually.
        </div>
      )}
    </div>
  );
}

function CollegeAutocomplete({
  value,
  onSchoolChange,
  onLocationChange,
}: {
  value: string;
  onSchoolChange: (value: string) => void;
  onLocationChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const query = value.trim().toLowerCase();

  const suggestions = query
    ? indianColleges
        .filter((college) =>
          `${college.name} ${college.location}`.toLowerCase().includes(query)
        )
        .slice(0, 7)
    : [];

  return (
    <div className="relative">
      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
        School / College / University
      </label>
      <div className="relative">
        <GraduationCap
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onSchoolChange(event.target.value);
            setOpen(true);
          }}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          placeholder="Start typing your college name, e.g. GITAM..."
          autoComplete="off"
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
        />
      </div>

      {open && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
          {suggestions.map((college) => (
            <button
              key={college.name}
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                onSchoolChange(college.name);
                onLocationChange(college.location);
                setOpen(false);
              }}
              className="flex w-full items-start gap-3 rounded-lg p-3 text-left hover:bg-purple-50"
            >
              <GraduationCap
                size={18}
                className="mt-0.5 shrink-0 text-purple-600"
              />
              <span>
                <span className="block text-sm font-semibold text-gray-800">
                  {college.name}
                </span>
                <span className="mt-1 block text-xs text-gray-500">
                  {college.location}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {open && query && suggestions.length === 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-xl border border-gray-200 bg-white p-3 text-xs text-gray-500 shadow-lg">
          No matching college found. You can enter the college name manually.
        </div>
      )}

      <p className="mt-1.5 text-xs text-gray-400">
        Choose a suggestion or enter any college manually.
      </p>
    </div>
  );
}

// Basic structural ATS estimate.
// This does not guarantee passing an employer's ATS.
function calculateATSScore(
  data: ResumeData,
  experiences: Experience[],
  education: Education[],
  jobDescription: string
): ATSResult {
  const hasExperience = experiences.some(
    (item) =>
      item.role.trim() || item.company.trim() || item.description.trim()
  );

  const hasExperienceDescription = experiences.some(
    (item) => item.description.trim().length >= 40
  );

  const hasEducation = education.some(
    (item) => item.degree.trim() || item.school.trim()
  );

  const hasDates =
    experiences.some((item) => item.start.trim() && item.end.trim()) ||
    education.some((item) => item.startYear.trim() && item.endYear.trim());

  const skills = data.skills
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const hasProjects = data.projects.trim().length > 0;
  const hasLinks =
    data.website.trim().length > 0 || data.github.trim().length > 0;

  const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    data.email.trim()
  );

  const hasValidPhone = data.phone.replace(/\D/g, "").length >= 10;

  const checks: ATSCheck[] = [
    {
      label: "Full name",
      passed: data.name.trim().length >= 2,
      points: 8,
      suggestion: "Add your full name.",
    },
    {
      label: "Professional title",
      passed: data.jobTitle.trim().length >= 2,
      points: 8,
      suggestion: "Add a clear professional title that matches your target role.",
    },
    {
      label: "Valid email address",
      passed: hasValidEmail,
      points: 6,
      suggestion: "Add a valid email address.",
    },
    {
      label: "Phone number",
      passed: hasValidPhone,
      points: 5,
      suggestion: "Add a phone number with at least 10 digits.",
    },
    {
      label: "Professional summary",
      passed: data.summary.trim().length >= 50,
      points: 10,
      suggestion: "Write a professional summary of at least 50 characters.",
    },
    {
      label: "Work experience",
      passed: hasExperience,
      points: 10,
      suggestion: "Add your work experience, internship, or relevant practical experience.",
    },
    {
      label: "Experience achievements",
      passed: hasExperienceDescription,
      points: 10,
      suggestion: "Add detailed responsibilities and achievements to your experience.",
    },
    {
      label: "Education",
      passed: hasEducation,
      points: 8,
      suggestion: "Add your degree and college or university.",
    },
    {
      label: "Skills",
      passed: skills.length >= 5,
      points: 10,
      suggestion: "Add at least five relevant skills, separated by commas.",
    },
    {
      label: "Projects",
      passed: hasProjects,
      points: 7,
      suggestion: "Add relevant academic, personal, or professional projects.",
    },
    {
      label: "Certifications",
      passed: data.certifications.trim().length > 0,
      points: 5,
      suggestion: "Add relevant certifications if you have them.",
    },
    {
      label: "Professional links",
      passed: hasLinks,
      points: 5,
      suggestion: "Add a LinkedIn, portfolio, or GitHub link.",
    },
    {
      label: "Dates and timelines",
      passed: hasDates,
      points: 8,
      suggestion: "Include dates for your experience or education.",
    },
  ];

  const totalPoints = checks.reduce(
    (sum, item) => sum + item.points,
    0
  );

  const earnedPoints = checks
    .filter((item) => item.passed)
    .reduce((sum, item) => sum + item.points, 0);

  const score = Math.round((earnedPoints / totalPoints) * 100);

  const resumeText = [
    data.name,
    data.jobTitle,
    data.summary,
    data.skills,
    data.projects,
    data.certifications,
    data.languages,
    ...experiences.flatMap((item) => [
      item.role,
      item.company,
      item.description,
    ]),
    ...education.flatMap((item) => [
      item.degree,
      item.school,
      item.details,
    ]),
  ]
    .join(" ")
    .toLowerCase();

  // Match complete words rather than accidental partial substrings.
  const resumeWords = new Set(
    resumeText.match(/[a-z0-9+#.-]+/g) || []
  );

  const keywords =
    jobDescription.toLowerCase().match(/\b[a-z][a-z0-9+#.-]{2,}\b/g) ||
    [];

  const ignored = new Set([
    "the",
    "and",
    "for",
    "with",
    "you",
    "your",
    "our",
    "are",
    "will",
    "this",
    "that",
    "from",
    "have",
    "has",
    "who",
    "what",
    "when",
    "where",
    "their",
    "they",
    "them",
    "into",
    "about",
    "work",
    "working",
    "years",
    "year",
    "role",
    "team",
    "ability",
    "strong",
    "skills",
    "experience",
    "including",
    "required",
    "preferred",
  ]);

  const uniqueKeywords = [
    ...new Set(keywords),
  ].filter((word) => !ignored.has(word));

  const matchedKeywords = uniqueKeywords.filter((word) =>
    resumeWords.has(word)
  );

  const missingKeywords = uniqueKeywords.filter(
    (word) => !resumeWords.has(word)
  );

  return {
    score,
    checks,
    suggestions: checks
      .filter((item) => !item.passed)
      .map((item) => item.suggestion),
    matchedKeywords,
    missingKeywords,
  };
}

function ATSChecker({
  result,
  jobDescription,
  setJobDescription,
}: {
  result: ATSResult;
  jobDescription: string;
  setJobDescription: (value: string) => void;
}) {
  const [expanded, setExpanded] = useState(true);

  const scoreColor =
    result.score >= 80
      ? "text-green-600"
      : result.score >= 60
        ? "text-amber-600"
        : "text-red-600";

  const scoreLabel =
    result.score >= 80
      ? "Strong resume structure"
      : result.score >= 60
        ? "Good start — improvements needed"
        : "Needs improvement";

  return (
    <section className="no-print mb-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setExpanded((current) => !current)}
        className="flex w-full items-center justify-between gap-3 p-5 text-left"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-purple-100 p-2.5 text-purple-700">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">
              ATS Resume Checker
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Check your resume structure and job keywords.
            </p>
          </div>
        </div>
        <span className="text-sm font-bold text-purple-600">
          {expanded ? "Hide" : "Show"}
        </span>
      </button>

      {expanded && (
        <div className="border-t border-gray-100 p-5">
          <div className="flex flex-col items-center gap-4 rounded-xl bg-gray-50 p-5 sm:flex-row">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-[9px] border-purple-100 bg-white">
              <div className="text-center">
                <p className={`text-3xl font-extrabold ${scoreColor}`}>
                  {result.score}
                </p>
                <p className="text-[10px] font-bold text-gray-400">
                  OUT OF 100
                </p>
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h3 className={`text-lg font-extrabold ${scoreColor}`}>
                {scoreLabel}
              </h3>
              <p className="mt-1 text-sm text-gray-600">
                {result.checks.filter((item) => item.passed).length} of{" "}
                {result.checks.length} resume checks passed.
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-purple-600 transition-all"
                  style={{ width: `${result.score}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-gray-400">
                This is a structural estimate, not a score from an employer's ATS.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <h3 className="mb-3 text-sm font-bold text-gray-900">
              Resume checklist
            </h3>

            <div className="grid gap-2 sm:grid-cols-2">
              {result.checks.map((check) => (
                <div
                  key={check.label}
                  className="flex items-center justify-between gap-3 rounded-lg border border-gray-100 p-3"
                >
                  <div className="flex items-center gap-2">
                    {check.passed ? (
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-green-600"
                      />
                    ) : (
                      <XCircle
                        size={17}
                        className="shrink-0 text-red-500"
                      />
                    )}
                    <span className="text-xs font-medium text-gray-700">
                      {check.label}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400">
                    {check.points} pts
                  </span>
                </div>
              ))}
            </div>
          </div>

          {result.suggestions.length > 0 && (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-amber-800">
                <AlertCircle size={17} />
                Recommended improvements
              </h3>
              <ul className="space-y-2">
                {result.suggestions.map((suggestion) => (
                  <li
                    key={suggestion}
                    className="flex gap-2 text-xs leading-relaxed text-amber-900"
                  >
                    <span>•</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-5">
            <label className="mb-2 block text-sm font-bold text-gray-900">
              Match your resume with a job description
            </label>
            <p className="mb-3 text-xs text-gray-500">
              Paste the job description below to find keywords that appear
              in it but are missing from your resume.
            </p>

            <textarea
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              rows={5}
              placeholder="Paste the job description here..."
              className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
            />

            {jobDescription.trim() && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                  <p className="text-sm font-bold text-green-800">
                    Matched keywords ({result.matchedKeywords.length})
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {result.matchedKeywords.length ? (
                      result.matchedKeywords.slice(0, 30).map((word) => (
                        <span
                          key={word}
                          className="rounded-full bg-white px-2.5 py-1 text-xs text-green-700"
                        >
                          {word}
                        </span>
                      ))
                    ) : (
                      <p className="text-xs text-green-700">
                        No matching keywords found yet.
                      </p>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-sm font-bold text-amber-800">
                    Missing keywords ({result.missingKeywords.length})
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {result.missingKeywords.length ? (
                      result.missingKeywords.slice(0, 30).map((word) => (
                        <span
                          key={word}
                          className="rounded-full bg-white px-2.5 py-1 text-xs text-amber-700"
                        >
                          {word}
                        </span>
                      ))
                    ) : (
                      <p className="text-xs text-amber-700">
                        No missing keywords detected.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default function CustomizePage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [data, setData] = useState<ResumeData>(initialData);
  const [experiences, setExperiences] =
    useState<Experience[]>(initialExperience);
  const [education, setEducation] =
    useState<Education[]>(initialEducation);

  const [templateName, setTemplateName] = useState("Professional Resume");
  const [templateColor, setTemplateColor] = useState("#30343b");
  const [templateStyle, setTemplateStyle] = useState("moderate");
  const [templateLayout, setTemplateLayout] = useState("single");
  const [templateField, setTemplateField] = useState("");
  const [templateDesign, setTemplateDesign] = useState("");

  const [activeTab, setActiveTab] = useState("personal");
  const [showPreview, setShowPreview] = useState(false);
  const [resumeId, setResumeId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [loadingResume, setLoadingResume] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState(false);
  const [jobDescription, setJobDescription] = useState("");

  const atsResult = useMemo(
    () =>
      calculateATSScore(
        data,
        experiences,
        education,
        jobDescription
      ),
    [data, experiences, education, jobDescription]
  );

  useEffect(() => {
    let cancelled = false;

    async function loadResume() {
      const params = new URLSearchParams(window.location.search);
      const existingId = params.get("id");

      setTemplateName(params.get("name") || "Professional Resume");
      setTemplateColor(params.get("color") || "#30343b");
      setTemplateStyle(params.get("style") || "moderate");
      setTemplateLayout(params.get("layout") || "single");
      setTemplateField(params.get("field") || "");
      setTemplateDesign(params.get("design") || "");

      if (!existingId) return;

      setResumeId(existingId);
      setLoadingResume(true);
      setSaveMessage("Loading your saved resume...");
      setSaveError(false);

      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
          router.push("/login");
          return;
        }

        const { data: resume, error } = await supabase
          .from("resumes")
          .select("id, title, template, content")
          .eq("id", existingId)
          .eq("user_id", user.id)
          .single();

        if (error) throw error;
        if (!resume) throw new Error("Resume not found.");

        const content = (resume.content || {}) as SavedResumeContent;

        if (cancelled) return;

        setData({
          ...initialData,
          ...(content.personal || {}),
        });

        if (Array.isArray(content.experiences)) {
          setExperiences(
            content.experiences.length
              ? content.experiences.map((item, index) => ({
                  ...item,
                  id: item.id || index + 1,
                }))
              : initialExperience
          );
        }

        if (Array.isArray(content.education)) {
          setEducation(
            content.education.length
              ? content.education.map((item, index) => {
                  const oldYear = item.year || "";
                  const years = oldYear.split(/\s*[-–—]\s*/);

                  return {
                    id: item.id || index + 1,
                    degree: item.degree || "",
                    school: item.school || "",
                    location: item.location || "",
                    startYear: item.startYear || years[0] || "",
                    endYear: item.endYear || years[1] || "",
                    details: item.details || "",
                  };
                })
              : initialEducation
          );
        }

        const settings = content.templateSettings;

        if (settings) {
          setTemplateName(
            settings.name || resume.template || "Professional Resume"
          );
          setTemplateColor(settings.color || "#30343b");
          setTemplateStyle(settings.style || "moderate");
          setTemplateLayout(settings.layout || "single");
          setTemplateField(settings.field || "");
          setTemplateDesign(settings.design || "");
        } else {
          setTemplateName(resume.template || "Professional Resume");
        }

        setSaveMessage("");
        setSaveError(false);
      } catch (error) {
        console.error("Resume loading error:", error);

        if (!cancelled) {
          setSaveError(true);
          setSaveMessage(
            error instanceof Error
              ? error.message
              : "Unable to load your saved resume."
          );
        }
      } finally {
        if (!cancelled) setLoadingResume(false);
      }
    }

    loadResume();

    return () => {
      cancelled = true;
    };
  }, [router, supabase]);

  function updateData(key: keyof ResumeData, value: string) {
    setData((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function updateExperience(
    id: number,
    key: keyof Experience,
    value: string
  ) {
    setExperiences((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  }

  function updateEducation(
    id: number,
    key: keyof Education,
    value: string
  ) {
    setEducation((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [key]: value } : item
      )
    );
  }

  async function saveResume() {
    if (saving || loadingResume) return;

    setSaving(true);
    setSaveMessage("");
    setSaveError(false);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.push("/login");
        return;
      }

      if (!data.name.trim()) {
        setSaveError(true);
        setSaveMessage("Please enter your full name before saving.");
        setActiveTab("personal");
        return;
      }

      const resumeTitle =
        data.name.trim() +
        (data.jobTitle.trim()
          ? ` - ${data.jobTitle.trim()}`
          : " Resume");

      const resumeContent = {
        personal: data,
        experiences,
        education,
        templateSettings: {
          name: templateName,
          color: templateColor,
          style: templateStyle,
          layout: templateLayout,
          field: templateField,
          design: templateDesign,
        },
      };

      if (resumeId) {
        const { data: updatedResume, error } = await supabase
          .from("resumes")
          .update({
            title: resumeTitle,
            template: templateName,
            content: resumeContent,
            updated_at: new Date().toISOString(),
          })
          .eq("id", resumeId)
          .eq("user_id", user.id)
          .select("id")
          .maybeSingle();

        if (error) throw error;

        if (!updatedResume) {
          throw new Error(
            "Resume not found or you don't have permission to update it."
          );
        }

        setSaveMessage("Your resume has been updated successfully!");
      } else {
        const { data: insertedResume, error } = await supabase
          .from("resumes")
          .insert({
            user_id: user.id,
            title: resumeTitle,
            template: templateName,
            content: resumeContent,
            is_primary: false,
          })
          .select("id")
          .single();

        if (error) throw error;

        setResumeId(insertedResume.id);

        const params = new URLSearchParams({
          id: insertedResume.id,
          name: templateName,
          color: templateColor,
          style: templateStyle,
          layout: templateLayout,
          field: templateField,
          design: templateDesign,
        });

        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}?${params.toString()}`
        );

        setSaveMessage("Your resume has been saved successfully!");
      }
    } catch (error) {
      console.error("Resume save error:", error);
      setSaveError(true);
      setSaveMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving your resume."
      );
    } finally {
      setSaving(false);
    }
  }

  const skills = data.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const isDouble = templateLayout === "double";

  function downloadResumePdf() {
    const previousTitle = document.title;
    const safeName = data.name.trim() || "Professional Resume";

    document.title = `${safeName} - Resume Here`;

    const restoreTitle = () => {
      document.title = previousTitle;
      window.removeEventListener("afterprint", restoreTitle);
    };

    window.addEventListener("afterprint", restoreTitle);
    window.print();
  }

  return (
    <main className="min-h-screen bg-[#f7f7fb] text-gray-900">
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }

          html,
          body {
            width: 210mm !important;
            min-height: 297mm !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
          }

          body * {
            visibility: hidden !important;
          }

          #resume-print-wrapper {
            display: block !important;
            position: static !important;
            width: 210mm !important;
            margin: 0 !important;
            padding: 0 !important;
            visibility: visible !important;
          }

          #resume-print,
          #resume-print * {
            visibility: visible !important;
          }

          #resume-print {
            display: block !important;
            position: relative !important;
            left: auto !important;
            top: auto !important;
            width: 210mm !important;
            max-width: none !important;
            min-height: 297mm !important;
            box-sizing: border-box !important;
            margin: 0 !important;
            padding: 12mm !important;
            overflow: visible !important;
            background: #ffffff !important;
            border: 0 !important;
            box-shadow: none !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          #resume-print-wrapper .no-print,
          .no-print {
            display: none !important;
          }

          .resume-page {
            box-shadow: none !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      <header className="no-print sticky top-0 z-30 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-purple-600"
          >
            <ArrowLeft size={18} />
            Dashboard
          </Link>

          <Link href="/" className="text-lg font-extrabold">
            Resume <span className="text-purple-600">Here</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={saveResume}
              disabled={saving || loadingResume}
              className="flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-sm font-bold text-purple-700 hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving || loadingResume ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}
              {loadingResume
                ? "Loading..."
                : saving
                  ? "Saving..."
                  : resumeId
                    ? "Update"
                    : "Save Resume"}
            </button>

            <button
              onClick={downloadResumePdf}
              className="flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-purple-700"
            >
              <Download size={17} />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] px-4 py-7">
        <div className="no-print mb-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-600">
                <Sparkles size={15} />
                Resume Builder
              </div>

              <h1 className="text-2xl font-extrabold sm:text-3xl">
                {resumeId
                  ? "Edit your professional resume"
                  : "Build your professional resume"}
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Enter your details and watch your resume update live.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <FileText size={15} />
                Selected template
              </div>
              <p className="mt-1 font-bold">{templateName}</p>
              <p className="mt-1 text-xs capitalize text-gray-500">
                {templateStyle} · {isDouble ? "Two columns" : "One column"}
              </p>
              {templateDesign && (
                <p className="mt-1 text-xs text-purple-600">
                  Design: {templateDesign}
                </p>
              )}
            </div>
          </div>
        </div>

        {saveMessage && (
          <div
            className={`no-print mb-5 flex items-center gap-3 rounded-xl border p-4 text-sm font-medium ${
              saveError
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-green-200 bg-green-50 text-green-700"
            }`}
          >
            {saveError ? (
              <AlertCircle size={19} />
            ) : (
              <CheckCircle2 size={19} />
            )}

            <span>{saveMessage}</span>

            {!saveError && !loadingResume && (
              <Link
                href="/dashboard"
                className="ml-auto whitespace-nowrap font-bold underline"
              >
                Dashboard
              </Link>
            )}
          </div>
        )}

        <ATSChecker
          result={atsResult}
          jobDescription={jobDescription}
          setJobDescription={setJobDescription}
        />

        <div className="no-print mb-5 lg:hidden">
          <button
            onClick={() => setShowPreview((current) => !current)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-purple-200 bg-purple-50 px-4 py-3 text-sm font-bold text-purple-700"
          >
            <Eye size={17} />
            {showPreview ? "Hide resume preview" : "Show resume preview"}
          </button>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section className="no-print">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="flex gap-1 overflow-x-auto border-b border-gray-100 p-3">
                {[
                  { id: "personal", label: "Personal", icon: <User size={15} /> },
                  { id: "experience", label: "Experience", icon: <BriefcaseBusiness size={15} /> },
                  { id: "education", label: "Education", icon: <GraduationCap size={15} /> },
                  { id: "skills", label: "Skills", icon: <Wrench size={15} /> },
                  { id: "additional", label: "More", icon: <FolderKanban size={15} /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition ${
                      activeTab === tab.id
                        ? "bg-purple-100 text-purple-700"
                        : "text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="space-y-6 p-5 sm:p-7">
                {activeTab === "personal" && (
                  <>
                    <SectionHeading
                      icon={<User size={20} />}
                      title="Personal information"
                      description="Tell employers who you are and how to contact you."
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormInput
                        label="Full name"
                        value={data.name}
                        onChange={(value) => updateData("name", value)}
                        placeholder="Your full name"
                      />

                      <FormInput
                        label="Professional title"
                        value={data.jobTitle}
                        onChange={(value) => updateData("jobTitle", value)}
                        placeholder="e.g. Software Developer"
                      />

                      <FormInput
                        label="Email address"
                        type="email"
                        value={data.email}
                        onChange={(value) => updateData("email", value)}
                        placeholder="you@example.com"
                      />

                      <FormInput
                        label="Phone number"
                        value={data.phone}
                        onChange={(value) => updateData("phone", value)}
                        placeholder="+91 98765 43210"
                      />

                      <LocationAutocomplete
                        label="Location"
                        value={data.location}
                        onChange={(value) => updateData("location", value)}
                      />

                      <FormInput
                        label="Website / LinkedIn"
                        value={data.website}
                        onChange={(value) => updateData("website", value)}
                        placeholder="LinkedIn or portfolio URL"
                      />

                      <FormInput
                        label="GitHub profile"
                        value={data.github}
                        onChange={(value) => updateData("github", value)}
                        placeholder="https://github.com/yourusername"
                      />
                    </div>

                    <FormTextarea
                      label="Professional summary"
                      value={data.summary}
                      onChange={(value) => updateData("summary", value)}
                      placeholder="Write a short introduction about your professional background, strengths and career goals."
                    />
                  </>
                )}

                {activeTab === "experience" && (
                  <>
                    <SectionHeading
                      icon={<BriefcaseBusiness size={20} />}
                      title="Work experience"
                      description="Add your previous jobs, internships and professional experience."
                    />

                    {experiences.map((item, index) => (
                      <div
                        key={item.id}
                        className="space-y-4 rounded-xl border border-gray-200 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold">
                            Experience {index + 1}
                          </h3>

                          {experiences.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setExperiences((current) =>
                                  current.filter(
                                    (entry) => entry.id !== item.id
                                  )
                                )
                              }
                              className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                              aria-label="Remove experience"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>

                        <FormInput
                          label="Job title"
                          value={item.role}
                          onChange={(value) =>
                            updateExperience(item.id, "role", value)
                          }
                        />

                        <div className="grid gap-4 sm:grid-cols-2">
                          <FormInput
                            label="Company"
                            value={item.company}
                            onChange={(value) =>
                              updateExperience(item.id, "company", value)
                            }
                          />

                          <LocationAutocomplete
                            value={item.location}
                            onChange={(value) =>
                              updateExperience(item.id, "location", value)
                            }
                          />

                          <FormInput
                            label="Start date"
                            value={item.start}
                            onChange={(value) =>
                              updateExperience(item.id, "start", value)
                            }
                            placeholder="Jan 2024"
                          />

                          <FormInput
                            label="End date"
                            value={item.end}
                            onChange={(value) =>
                              updateExperience(item.id, "end", value)
                            }
                            placeholder="Present"
                          />
                        </div>

                        <FormTextarea
                          label="Responsibilities and achievements"
                          value={item.description}
                          onChange={(value) =>
                            updateExperience(item.id, "description", value)
                          }
                          placeholder="Describe your responsibilities and achievements."
                        />
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        setExperiences((current) => [
                          ...current,
                          emptyExperience(),
                        ])
                      }
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-purple-300 py-3 text-sm font-bold text-purple-600 hover:bg-purple-50"
                    >
                      <Plus size={17} />
                      Add experience
                    </button>
                  </>
                )}

                {activeTab === "education" && (
                  <>
                    <SectionHeading
                      icon={<GraduationCap size={20} />}
                      title="Education"
                      description="Add your academic qualifications and education."
                    />

                    {education.map((item, index) => (
                      <div
                        key={item.id}
                        className="space-y-4 rounded-xl border border-gray-200 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold">
                            Education {index + 1}
                          </h3>

                          {education.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setEducation((current) =>
                                  current.filter(
                                    (entry) => entry.id !== item.id
                                  )
                                )
                              }
                              className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                              aria-label="Remove education"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>

                        <FormInput
                          label="Degree / Qualification"
                          value={item.degree}
                          onChange={(value) =>
                            updateEducation(item.id, "degree", value)
                          }
                          placeholder="B.Tech, B.Sc, MBA..."
                        />

                        <CollegeAutocomplete
                          value={item.school}
                          onSchoolChange={(value) =>
                            updateEducation(item.id, "school", value)
                          }
                          onLocationChange={(value) =>
                            updateEducation(item.id, "location", value)
                          }
                        />

                        <LocationAutocomplete
                          label="College location"
                          value={item.location}
                          onChange={(value) =>
                            updateEducation(item.id, "location", value)
                          }
                        />

                        <div className="grid gap-4 sm:grid-cols-2">
                          <FormInput
                            label="Starting year"
                            type="number"
                            value={item.startYear}
                            onChange={(value) =>
                              updateEducation(item.id, "startYear", value)
                            }
                            placeholder="2024"
                          />

                          <FormInput
                            label="Ending year"
                            type="number"
                            value={item.endYear}
                            onChange={(value) =>
                              updateEducation(item.id, "endYear", value)
                            }
                            placeholder="2028"
                          />
                        </div>

                        <FormTextarea
                          label="Additional details"
                          value={item.details}
                          onChange={(value) =>
                            updateEducation(item.id, "details", value)
                          }
                          placeholder="Grades, achievements or relevant coursework."
                        />
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        setEducation((current) => [
                          ...current,
                          emptyEducation(),
                        ])
                      }
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-purple-300 py-3 text-sm font-bold text-purple-600 hover:bg-purple-50"
                    >
                      <Plus size={17} />
                      Add education
                    </button>
                  </>
                )}

                {activeTab === "skills" && (
                  <>
                    <SectionHeading
                      icon={<Wrench size={20} />}
                      title="Skills and expertise"
                      description="Add your strongest professional and technical skills."
                    />

                    <FormTextarea
                      label="Skills"
                      value={data.skills}
                      onChange={(value) => updateData("skills", value)}
                      placeholder="JavaScript, React, Communication, Leadership, SQL"
                    />

                    <p className="text-xs text-gray-400">
                      Separate each skill with a comma.
                    </p>

                    <div>
                      <p className="mb-3 text-sm font-bold text-gray-700">
                        Skills preview
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {skills.length ? (
                          skills.map((skill, index) => (
                            <span
                              key={`${skill}-${index}`}
                              className="rounded-full bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-700"
                            >
                              {skill}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-gray-400">
                            Your skills will appear here.
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {activeTab === "additional" && (
                  <>
                    <SectionHeading
                      icon={<Award size={20} />}
                      title="Additional information"
                      description="Make your resume stand out with extra details."
                    />

                    <FormTextarea
                      label="Projects"
                      value={data.projects}
                      onChange={(value) => updateData("projects", value)}
                      placeholder="Project name: Describe what you built, your role and the technologies used."
                    />

                    <FormTextarea
                      label="Certifications"
                      value={data.certifications}
                      onChange={(value) =>
                        updateData("certifications", value)
                      }
                      placeholder="Certification name, issuing organization and year."
                    />

                    <FormTextarea
                      label="Languages"
                      value={data.languages}
                      onChange={(value) => updateData("languages", value)}
                      placeholder="English, Hindi, Telugu..."
                    />
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 p-4">
                <button
                  onClick={() => {
                    const tabs = [
                      "personal",
                      "experience",
                      "education",
                      "skills",
                      "additional",
                    ];
                    setActiveTab(
                      tabs[Math.max(tabs.indexOf(activeTab) - 1, 0)]
                    );
                  }}
                  disabled={activeTab === "personal"}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-600 disabled:opacity-30"
                >
                  Previous
                </button>

                <button
                  onClick={() => {
                    const tabs = [
                      "personal",
                      "experience",
                      "education",
                      "skills",
                      "additional",
                    ];
                    setActiveTab(
                      tabs[Math.min(tabs.indexOf(activeTab) + 1, 4)]
                    );
                  }}
                  disabled={activeTab === "additional"}
                  className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-30"
                >
                  Next section
                </button>
              </div>
            </div>
          </section>

          <section
            id="resume-print-wrapper"
            className={`${
              showPreview ? "block" : "hidden"
            } lg:sticky lg:top-24 lg:block`}
          >
            <div className="no-print mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye size={17} className="text-purple-600" />
                <h2 className="font-bold">Live resume preview</h2>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Palette size={14} />
                Your selected color
                <span
                  className="h-4 w-4 rounded-full border border-gray-200"
                  style={{ background: templateColor }}
                />
              </div>
            </div>

            <div
              id="resume-print"
              className={`resume-page mx-auto min-h-[900px] w-full max-w-[800px] bg-white p-7 shadow-xl sm:p-10 ${
                templateStyle === "classic"
                  ? "font-serif"
                  : "font-sans"
              }`}
            >
              <div
                className={
                  isDouble
                    ? "grid grid-cols-[34%_66%] gap-5"
                    : "block"
                }
              >
                {isDouble && (
                  <aside
                    className="min-h-full p-4"
                    style={{
                      backgroundColor: templateColor,
                      color: [
                        "#ffffff",
                        "#b5a49a",
                        "#f29b21",
                      ].includes(templateColor.toLowerCase())
                        ? "#222222"
                        : "#ffffff",
                    }}
                  >
                    <h1 className="mb-2 break-words text-xl font-extrabold">
                      {data.name || "Your Name"}
                    </h1>

                    <p className="mb-5 text-xs opacity-80">
                      {data.jobTitle || "Professional Title"}
                    </p>

                    <PreviewSidebarHeading title="CONTACT" />
                    <ContactText value={data.email} />
                    <ContactText value={data.phone} />
                    <ContactText value={data.location} />
                    <ContactText value={data.website} />
                    <ContactText value={data.github} />

                    <PreviewSidebarHeading title="SKILLS" />
                    {skills.length ? (
                      skills.map((skill, index) => (
                        <p key={index} className="mb-2 text-xs">
                          • {skill}
                        </p>
                      ))
                    ) : (
                      <p className="text-xs opacity-60">Your skills</p>
                    )}

                    {data.languages && (
                      <>
                        <PreviewSidebarHeading title="LANGUAGES" />
                        <p className="whitespace-pre-line text-xs">
                          {data.languages}
                        </p>
                      </>
                    )}
                  </aside>
                )}

                <div className="min-w-0">
                  {!isDouble && (
                    <div
                      className={`mb-6 pb-4 ${
                        templateStyle === "classic"
                          ? "border-b-2 text-center"
                          : "border-b-4"
                      }`}
                      style={{ borderColor: templateColor }}
                    >
                      <h1
                        className={`mb-2 break-words text-3xl font-extrabold ${
                          templateStyle === "classic"
                            ? "tracking-wide"
                            : ""
                        }`}
                        style={{ color: templateColor }}
                      >
                        {data.name || "Your Name"}
                      </h1>

                      <p className="mb-3 text-sm font-semibold text-gray-600">
                        {data.jobTitle || "Professional Title"}
                      </p>

                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-gray-500">
                        {[
                          data.email,
                          data.phone,
                          data.location,
                          data.website,
                          data.github,
                        ]
                          .filter(Boolean)
                          .map((item, index) => (
                            <span key={index}>{item}</span>
                          ))}
                      </div>
                    </div>
                  )}

                  {isDouble && (
                    <div
                      className="mb-5 border-b pb-3"
                      style={{ borderColor: templateColor }}
                    >
                      <h2
                        className="text-xl font-extrabold"
                        style={{ color: templateColor }}
                      >
                        {data.jobTitle || "Professional Title"}
                      </h2>
                      <p className="mt-1 text-xs text-gray-500">
                        {data.location}
                      </p>
                    </div>
                  )}

                  {data.summary && (
                    <ResumeSection
                      title="PROFESSIONAL SUMMARY"
                      accent={templateColor}
                    >
                      <p className="whitespace-pre-line text-xs leading-relaxed text-gray-700">
                        {data.summary}
                      </p>
                    </ResumeSection>
                  )}

                  {experiences.some(
                    (item) =>
                      item.role || item.company || item.description
                  ) && (
                    <ResumeSection
                      title="WORK EXPERIENCE"
                      accent={templateColor}
                    >
                      {experiences
                        .filter(
                          (item) =>
                            item.role || item.company || item.description
                        )
                        .map((item) => (
                          <div key={item.id} className="mb-4">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <h3 className="text-xs font-bold text-gray-900">
                                  {item.role}
                                </h3>
                                <p className="text-xs text-gray-600">
                                  {item.company}
                                  {item.location
                                    ? ` · ${item.location}`
                                    : ""}
                                </p>
                              </div>

                              <p className="text-[10px] text-gray-500">
                                {[item.start, item.end]
                                  .filter(Boolean)
                                  .join(" - ")}
                              </p>
                            </div>

                            {item.description && (
                              <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-gray-700">
                                {item.description}
                              </p>
                            )}
                          </div>
                        ))}
                    </ResumeSection>
                  )}

                  {education.some(
                    (item) =>
                      item.degree ||
                      item.school ||
                      item.details ||
                      item.startYear ||
                      item.endYear
                  ) && (
                    <ResumeSection
                      title="EDUCATION"
                      accent={templateColor}
                    >
                      {education
                        .filter(
                          (item) =>
                            item.degree ||
                            item.school ||
                            item.details ||
                            item.startYear ||
                            item.endYear
                        )
                        .map((item) => (
                          <div key={item.id} className="mb-3">
                            <h3 className="text-xs font-bold">
                              {item.degree}
                            </h3>
                            <p className="text-xs text-gray-600">
                              {item.school}
                              {item.location
                                ? ` · ${item.location}`
                                : ""}
                            </p>

                            {(item.startYear || item.endYear) && (
                              <p className="text-[10px] text-gray-500">
                                {item.startYear || "Start"} –{" "}
                                {item.endYear || "Present"}
                              </p>
                            )}

                            {item.details && (
                              <p className="mt-1 whitespace-pre-line text-xs text-gray-600">
                                {item.details}
                              </p>
                            )}
                          </div>
                        ))}
                    </ResumeSection>
                  )}

                  {!isDouble && skills.length > 0 && (
                    <ResumeSection title="SKILLS" accent={templateColor}>
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill, index) => (
                          <span
                            key={index}
                            className="rounded-sm border px-2 py-1 text-[10px]"
                            style={{
                              borderColor: templateColor,
                              color: templateColor,
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </ResumeSection>
                  )}

                  {data.projects && (
                    <ResumeSection
                      title="PROJECTS"
                      accent={templateColor}
                    >
                      <p className="whitespace-pre-line text-xs leading-relaxed text-gray-700">
                        {data.projects}
                      </p>
                    </ResumeSection>
                  )}

                  {data.certifications && (
                    <ResumeSection
                      title="CERTIFICATIONS"
                      accent={templateColor}
                    >
                      <p className="whitespace-pre-line text-xs leading-relaxed text-gray-700">
                        {data.certifications}
                      </p>
                    </ResumeSection>
                  )}

                  {!isDouble && data.languages && (
                    <ResumeSection
                      title="LANGUAGES"
                      accent={templateColor}
                    >
                      <p className="whitespace-pre-line text-xs text-gray-700">
                        {data.languages}
                      </p>
                    </ResumeSection>
                  )}

                  {!data.summary &&
                    !experiences.some(
                      (item) =>
                        item.role || item.company || item.description
                    ) &&
                    !education.some(
                      (item) =>
                        item.degree || item.school || item.details
                    ) &&
                    !skills.length &&
                    !data.projects &&
                    !data.certifications &&
                    !data.languages && (
                      <div className="py-16 text-center">
                        <FileText
                          size={35}
                          className="mx-auto mb-3 text-gray-300"
                        />
                        <p className="text-sm font-semibold text-gray-400">
                          Your resume preview will appear here.
                        </p>
                        <p className="mt-2 text-xs text-gray-300">
                          Start by entering your personal information.
                        </p>
                      </div>
                    )}
                </div>
              </div>
            </div>

            <div className="no-print mt-4 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4">
              <div>
                <p className="text-sm font-bold">Ready to download?</p>
                <p className="mt-1 text-xs text-gray-500">
                  Save your resume as a PDF.
                </p>
              </div>

              <button
                onClick={downloadResumePdf}
                className="flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-xs font-bold text-white hover:bg-purple-700"
              >
                <Download size={16} />
                Download
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function PreviewSidebarHeading({ title }: { title: string }) {
  return (
    <h3 className="mb-3 mt-6 border-b border-current/30 pb-2 text-[10px] font-extrabold tracking-widest">
      {title}
    </h3>
  );
}

function ContactText({ value }: { value: string }) {
  if (!value) return null;

  return (
    <p className="mb-2 break-words text-[10px] opacity-90">
      {value}
    </p>
  );
}

function ResumeSection({
  title,
  accent,
  children,
}: {
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <section className="mb-5">
      <h2
        className="mb-3 border-b pb-1.5 text-xs font-extrabold tracking-wider"
        style={{
          borderColor: accent,
          color: accent,
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
