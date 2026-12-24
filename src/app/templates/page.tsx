"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  Search,
  Sparkles,
  Layout,
} from "lucide-react";

const colors = [
  { name: "White", value: "#ffffff" },
  { name: "Charcoal", value: "#30343b" },
  { name: "Taupe", value: "#b5a49a" },
  { name: "Navy", value: "#17477b" },
  { name: "Blue", value: "#4389d8" },
  { name: "Teal", value: "#10a6b9" },
  { name: "Green", value: "#31816e" },
  { name: "Orange", value: "#f29b21" },
  { name: "Red", value: "#c94855" },
];

const styles = [
  { id: "moderate", name: "Moderate", description: "Balanced, modern and professional" },
  { id: "classic", name: "Classic", description: "Traditional, elegant and timeless" },
  { id: "creative", name: "Creative", description: "Distinctive, expressive and bold" },
];

const layouts = [
  { id: "single", name: "One Column", description: "Clean and easy to read" },
  { id: "double", name: "Two Columns", description: "Structured with a side section" },
];

const catalogue: Record<string, string[]> = {
  "Business & Finance": [
    "Executive Professional", "Corporate Leader", "Finance Analyst",
    "Investment Strategist", "Business Consultant", "Banking Specialist",
    "Financial Controller", "Portfolio Manager", "Accounting Professional",
    "Management Executive", "Business Development Pro", "Enterprise Director",
  ],
  "Customer Service": [
    "Customer Success Pro", "Client Relations Expert", "Service Excellence",
    "Support Specialist", "Customer Experience", "Client Care Professional",
    "Helpdesk Specialist", "Relationship Manager", "Service Coordinator",
    "Customer Advocate", "Account Support Pro", "Client Success Manager",
  ],
  Communications: [
    "Communication Expert", "Public Relations Pro", "Media Relations",
    "Corporate Communicator", "Content Strategist", "Brand Communications",
    "Digital Communication", "Editorial Professional", "Campaign Specialist",
    "Communications Director", "Media Specialist", "Public Affairs Executive",
  ],
  "Social Services": [
    "Community Advocate", "Social Work Professional", "Community Outreach",
    "Human Services Pro", "Youth Development", "Social Care Specialist",
    "Nonprofit Professional", "Community Program Lead", "Family Support Specialist",
    "Welfare Coordinator", "Public Service Professional", "Community Relations",
  ],
  "Design & Media": [
    "Creative Flow", "Designer Portfolio", "Visual Storyteller", "Art Director",
    "Graphic Design Pro", "Digital Creative", "Brand Designer",
    "Multimedia Specialist", "Motion Design Expert", "Creative Director",
    "UI Design Professional", "Visual Communication",
  ],
  "Education & Learning": [
    "Academic Scholar", "Graduate Starter", "Education Professional",
    "Teaching Excellence", "Research Academic", "Learning Specialist",
    "University Lecturer", "School Educator", "Curriculum Designer",
    "Academic Researcher", "Education Leadership", "Training Professional",
  ],
  "Farming & Fishing": [
    "Agriculture Professional", "Farm Operations", "Agricultural Specialist",
    "Rural Development", "Farm Management Pro", "Fisheries Specialist",
    "Crop Science Professional", "Agribusiness Executive", "Field Operations Expert",
    "Agricultural Researcher", "Livestock Management", "Sustainable Farming",
  ],
  Healthcare: [
    "Healthcare Professional", "Clinical Specialist", "Medical Practitioner",
    "Nursing Professional", "Healthcare Administrator", "Patient Care Specialist",
    "Medical Researcher", "Clinical Operations", "Pharmacy Professional",
    "Health Services Manager", "Allied Health Expert", "Medical Support Pro",
  ],
  Hospitality: [
    "Hospitality Elite", "Hotel Management Pro", "Guest Relations Expert",
    "Restaurant Professional", "Travel Services Specialist", "Event Management Pro",
    "Food Service Manager", "Front Office Executive", "Tourism Professional",
    "Guest Experience Lead", "Culinary Professional", "Resort Operations",
  ],
  "IT & Operations": [
    "Tech Specialist", "IT Operations Expert", "Systems Administrator",
    "Software Professional", "Network Specialist", "Cloud Engineer",
    "Cybersecurity Expert", "DevOps Professional", "IT Project Manager",
    "Technical Support Pro", "Infrastructure Specialist", "Technology Consultant",
  ],
  Legal: [
    "Legal Professional", "Corporate Counsel", "Legal Associate", "Law Graduate",
    "Legal Researcher", "Compliance Specialist", "Litigation Professional",
    "Legal Consultant", "Contract Specialist", "Paralegal Professional",
    "Legal Executive", "Policy Advisor",
  ],
  "Maintenance & Management": [
    "Operations Manager", "Facilities Manager", "Maintenance Specialist",
    "Project Supervisor", "Quality Manager", "Production Manager",
    "Site Operations Lead", "Technical Manager", "Asset Management Pro",
    "Operations Director", "Plant Manager", "Quality Assurance Lead",
  ],
  Military: [
    "Military Service", "Defense Professional", "Security Operations",
    "Strategic Operations", "Logistics Specialist", "Defense Administration",
    "Training Coordinator", "Security Management", "Operational Leadership",
    "Mission Support Pro", "Defense Logistics", "Veteran Professional",
  ],
  "Science & Technology": [
    "Research Professional", "Scientific Specialist", "Technology Researcher",
    "Laboratory Professional", "Innovation Specialist", "Biotechnology Expert",
    "Research Scientist", "Technical Research Lead", "Environmental Scientist",
    "Applied Science Pro", "Product Innovation", "Scientific Analyst",
  ],
  "Data Science": [
    "Data Analyst Pro", "Machine Learning Expert", "Data Scientist",
    "Business Intelligence", "Analytics Professional", "Data Engineer",
    "AI Research Specialist", "Statistical Analyst", "Data Strategy Lead",
    "Predictive Analytics", "Database Specialist", "Quantitative Analyst",
  ],
  Transport: [
    "Transport Specialist", "Logistics Professional", "Fleet Manager",
    "Supply Chain Expert", "Aviation Professional", "Transportation Manager",
    "Distribution Specialist", "Shipping Coordinator", "Delivery Operations",
    "Mobility Specialist", "Warehouse Operations", "Transport Planner",
  ],
  "Wellness & Lifestyle": [
    "Wellness Guide", "Fitness Professional", "Lifestyle Coach",
    "Personal Trainer", "Wellbeing Specialist", "Nutrition Professional",
    "Holistic Wellness", "Health Coach", "Fitness Management",
    "Mindfulness Professional", "Lifestyle Consultant", "Wellness Coordinator",
  ],
};

const fields = Object.keys(catalogue);

const designNames = [
  "Modern Header", "Editorial Split", "Minimal Grid", "Bold Sidebar",
  "Elegant Timeline", "Compact Profile", "Professional Banner",
  "Asymmetric Columns", "Classic Centered", "Accent Rail",
  "Clean Typography", "Structured Sections", "Executive Frame",
  "Contemporary Blocks", "Monogram Header", "Left Accent Panel",
  "Right Profile Rail", "Refined Serif", "Geometric Header",
  "Open White Space", "Technical Grid", "Underlined Sections",
  "Compact Executive", "Modern Resume Stack",
];

const descriptions = [
  "A clean header with balanced spacing and clear section hierarchy.",
  "An editorial split layout with a strong information hierarchy.",
  "A minimal grid designed for quick scanning and readability.",
  "A confident sidebar with clearly separated information.",
  "A career timeline that makes professional growth easy to follow.",
  "A compact profile layout that uses page space efficiently.",
  "A prominent banner paired with neatly organized sections.",
  "An asymmetric composition for a contemporary professional look.",
  "A timeless centered heading with traditional section styling.",
  "A slim accent rail that gives the page a distinctive edge.",
  "A typography-led design with generous whitespace.",
  "Clearly framed sections for structured career information.",
  "A formal executive layout with a refined page frame.",
  "Modular content blocks with a modern visual rhythm.",
  "A monogram-inspired heading and polished contact details.",
  "A vertical accent panel with a balanced content area.",
  "A right-side information rail and spacious main column.",
  "A restrained editorial design with elegant typography.",
  "A geometric heading treatment and crisp section dividers.",
  "An airy layout that puts content and readability first.",
  "A precise grid suited to technical and analytical careers.",
  "Underlined section headings for a crisp, organized page.",
  "A dense but readable layout for experienced professionals.",
  "A stacked modern layout with strong visual hierarchy.",
];

type Template = {
  id: number;
  name: string;
  description: string;
  style: string;
  layout: string;
  field: string;
  design: number;
  recommended: boolean;
};

const templates: Template[] = [];
let templateId = 1;

Object.entries(catalogue).forEach(([field, names], fieldIndex) => {
  names.forEach((name, index) => {
    const combination = index % 6;
    const style = ["moderate", "moderate", "classic", "classic", "creative", "creative"][combination];
    const layout = ["single", "double", "single", "double", "single", "double"][combination];
    const design = (index * 7 + fieldIndex * 11) % designNames.length;

    templates.push({
      id: templateId++,
      name,
      description: descriptions[design],
      style,
      layout,
      field,
      design,
      recommended: index === 0 || index === 4,
    });
  });
});

function Lines({ accent, count = 3 }: { accent: string; count?: number }) {
  return (
    <div className="space-y-1.5">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="h-1 rounded-full bg-gray-200" style={{ width: `${100 - (index % 3) * 13}%` }} />
      ))}
      <div className="mt-2 h-1.5 w-2/5 rounded-full" style={{ backgroundColor: accent }} />
    </div>
  );
}

function MiniSection({ accent, index }: { accent: string; index: number }) {
  return (
    <div className="mb-3">
      <div className="mb-2 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
        <div className="h-1.5 w-2/5 rounded-full" style={{ backgroundColor: accent }} />
      </div>
      <Lines accent={accent} count={index % 2 === 0 ? 3 : 2} />
    </div>
  );
}

function ResumePreview({ template, accent }: { template: Template; accent: string }) {
  const d = template.design;
  const darkAccent = ["#ffffff", "#b5a49a", "#f29b21"].includes(accent);
  const ink = darkAccent ? "#272727" : "#ffffff";
  const sidebar = d % 4 === 1 || d % 4 === 3;
  const rightSidebar = d % 4 === 3;
  const centered = [2, 8, 13, 17, 19].includes(d);
  const framed = [0, 12, 18, 21].includes(d);
  const compact = [5, 10, 20, 22].includes(d);

  const header = (
    <div
      className={`mb-4 ${centered ? "text-center" : ""} ${framed ? "rounded-sm p-3" : "pb-3"}`}
      style={{
        backgroundColor: framed ? accent : "transparent",
        borderBottom: !framed && [4, 8, 11, 17, 21].includes(d) ? `2px solid ${accent}` : undefined,
        borderLeft: d === 14 ? `5px solid ${accent}` : undefined,
        paddingLeft: d === 14 ? 8 : undefined,
      }}
    >
      <div
        className={`mb-2 h-2.5 rounded ${centered ? "mx-auto w-3/5" : "w-3/4"}`}
        style={{ backgroundColor: framed ? ink : accent }}
      />
      <div className={`h-1 rounded bg-gray-300 ${centered ? "mx-auto w-2/5" : "w-1/2"}`} />
      <div className={`mt-2 h-1 rounded ${centered ? "mx-auto w-3/5" : "w-2/3"}`} style={{ backgroundColor: framed ? `${ink}99` : "#d1d5db" }} />
    </div>
  );

  const sectionList = (
    <div className={compact ? "space-y-1" : ""}>
      {[0, 1, 2, 3].map((n) => <MiniSection key={n} accent={accent} index={n + d} />)}
    </div>
  );

  if (sidebar) {
    return (
      <div className="aspect-[0.72] overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
        <div className={`grid h-full ${rightSidebar ? "grid-cols-[66%_34%]" : "grid-cols-[34%_66%]"}`}>
          {!rightSidebar && (
            <div className="p-2.5" style={{ backgroundColor: accent }}>
              <div className="mb-4 h-3 w-4/5 rounded bg-white/90" />
              <div className="mb-3 h-1 w-full rounded bg-white/70" />
              <div className="mb-3 h-1 w-4/5 rounded bg-white/60" />
              <div className="mb-3 h-1 w-full rounded bg-white/60" />
              <div className="mb-3 h-1 w-3/4 rounded bg-white/60" />
            </div>
          )}
          <div className="min-w-0 p-3">
            {header}
            {sectionList}
          </div>
          {rightSidebar && (
            <div className="p-2.5" style={{ backgroundColor: accent }}>
              <div className="mb-4 h-3 w-4/5 rounded bg-white/90" />
              {[0, 1, 2, 3, 4].map((n) => <div key={n} className="mb-3 h-1 rounded bg-white/70" style={{ width: `${90 - n * 8}%` }} />)}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[0.72] overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
      <div className={`h-full p-3 ${d === 9 ? "border-l-[7px]" : ""}`} style={{ borderColor: accent }}>
        {d === 15 && (
          <div className="mb-3 flex gap-2">
            <div className="w-1/4 rounded-sm" style={{ backgroundColor: accent }} />
            <div className="flex-1">{header}</div>
          </div>
        )}
        {d !== 15 && header}
        {d === 4 || d === 16 ? (
          <div className="ml-2 border-l-2 pl-3" style={{ borderColor: accent }}>{sectionList}</div>
        ) : d === 3 || d === 18 ? (
          <div className="grid grid-cols-2 gap-3">
            <div>{[0, 1, 2].map((n) => <MiniSection key={n} accent={accent} index={n} />)}</div>
            <div>{[3, 4, 5].map((n) => <MiniSection key={n} accent={accent} index={n} />)}</div>
          </div>
        ) : d === 11 || d === 13 || d === 23 ? (
          <div className="grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((n) => (
              <div key={n} className="rounded border border-gray-200 p-2">
                <MiniSection accent={accent} index={n} />
              </div>
            ))}
          </div>
        ) : (
          sectionList
        )}
      </div>
    </div>
  );
}

export default function TemplatesPage() {
  const [step, setStep] = useState(1);
  const [selectedColor, setSelectedColor] = useState("#30343b");
  const [selectedStyle, setSelectedStyle] = useState("moderate");
  const [selectedLayout, setSelectedLayout] = useState("single");
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [showRecommended, setShowRecommended] = useState(false);

  const results = useMemo(() => templates.filter((template) => {
    const matchesStyle = template.style === selectedStyle;
    const matchesLayout = template.layout === selectedLayout;
    const matchesField = selectedFields.length === 0 || selectedFields.includes(template.field);
    const matchesSearch = template.name.toLowerCase().includes(search.toLowerCase());
    const matchesRecommended = !showRecommended || template.recommended;
    return matchesStyle && matchesLayout && matchesField && matchesSearch && matchesRecommended;
  }), [selectedStyle, selectedLayout, selectedFields, search, showRecommended]);

  function toggleField(field: string) {
    setSelectedFields((current) => current.includes(field) ? current.filter((item) => item !== field) : [...current, field]);
  }

  function chooseTemplate(template: Template) {
    const params = new URLSearchParams({
      template: String(template.id),
      name: template.name,
      color: selectedColor,
      style: selectedStyle,
      layout: selectedLayout,
      field: template.field,
      fields: selectedFields.join(","),
      design: String(template.design),
    });
    window.location.href = `/customize?${params.toString()}`;
  }

  const selectedColorName = colors.find((color) => color.value === selectedColor)?.name || "Custom";
  const totalTemplates = templates.length;

  return (
    <main className="min-h-screen bg-[#f8f9fc] text-gray-900">
      <header className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/dashboard" className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-purple-600">
            <ArrowLeft size={18} /> Dashboard
          </Link>
          <Link href="/" className="text-xl font-extrabold">Resume <span className="text-purple-600">Here</span></Link>
          <span className="text-xs font-semibold text-gray-400">TEMPLATE STUDIO</span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-9 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-xs font-bold text-purple-700">
            <Sparkles size={14} /> PERSONALIZE YOUR RESUME
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Find your perfect resume template</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            Explore {totalTemplates} professional, text-only resume designs across {fields.length} career fields.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-semibold text-gray-500">
            <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">{totalTemplates} templates</span>
            <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">{designNames.length} visual design systems</span>
            <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">{fields.length} career fields</span>
          </div>
        </div>

        <div className="mx-auto mb-10 max-w-3xl">
          <div className="mb-3 flex justify-between text-xs font-semibold text-gray-500">
            <span>Step {step} of 5</span>
            <span>{step === 5 ? "Your results" : "Template preferences"}</span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((number) => (
              <div key={number} className={`h-2 flex-1 rounded-full ${number <= step ? "bg-purple-600" : "bg-gray-200"}`} />
            ))}
          </div>
        </div>

        {step === 1 && (
          <section className="mx-auto max-w-3xl rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-extrabold">Pick your resume color</h2>
              <p className="mt-2 text-sm text-gray-500">Choose the accent color for your resume.</p>
            </div>
            <div className="grid grid-cols-3 gap-4 sm:grid-cols-5">
              {colors.map((color) => {
                const active = selectedColor === color.value;
                return (
                  <button key={color.value} onClick={() => setSelectedColor(color.value)} className={`flex flex-col items-center gap-3 rounded-2xl border p-4 transition hover:border-purple-400 ${active ? "border-purple-600 bg-purple-50 ring-2 ring-purple-100" : "border-gray-100"}`}>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 shadow-sm" style={{ backgroundColor: color.value }}>
                      {active && <Check size={21} color={["#ffffff", "#b5a49a", "#f29b21"].includes(color.value) ? "#222222" : "#ffffff"} />}
                    </span>
                    <span className="text-xs font-semibold">{color.name}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-9 flex items-center justify-between rounded-2xl bg-gray-50 p-4">
              <div><p className="text-xs text-gray-500">Selected color</p><p className="font-bold">{selectedColorName}</p></div>
              <div className="h-10 w-10 rounded-xl border border-gray-200" style={{ backgroundColor: selectedColor }} />
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="mx-auto max-w-4xl">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-extrabold">What style do you like?</h2>
              <p className="mt-2 text-sm text-gray-500">Select the overall look and feel of your resume.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {styles.map((style) => {
                const active = selectedStyle === style.id;
                return (
                  <button key={style.id} onClick={() => setSelectedStyle(style.id)} className={`rounded-2xl border bg-white p-5 text-left transition hover:-translate-y-1 hover:shadow-lg ${active ? "border-purple-600 ring-2 ring-purple-100" : "border-gray-200"}`}>
                    <div className="mb-5 flex h-36 items-center justify-center rounded-xl bg-gray-50 p-5">
                      <div className="w-32 bg-white p-3 shadow-md" style={{ borderTop: style.id === "creative" ? `7px solid ${selectedColor}` : "none", borderRadius: style.id === "moderate" ? "10px" : "2px" }}>
                        <div className="mb-2 h-2 w-20 rounded" style={{ backgroundColor: selectedColor }} />
                        <div className="mb-3 h-1 w-14 rounded bg-gray-300" />
                        {[1, 2, 3].map((item) => <div key={item} className="mb-2 h-2 rounded bg-gray-100" />)}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold">{style.name}</h3>
                      {active && <CheckCircle2 className="text-purple-600" size={21} />}
                    </div>
                    <p className="mt-2 text-sm text-gray-500">{style.description}</p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-extrabold">Which layout do you prefer?</h2>
              <p className="mt-2 text-sm text-gray-500">Choose how your resume information should be arranged.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {layouts.map((layout) => {
                const active = selectedLayout === layout.id;
                return (
                  <button key={layout.id} onClick={() => setSelectedLayout(layout.id)} className={`rounded-2xl border bg-white p-5 text-left transition hover:-translate-y-1 hover:shadow-lg ${active ? "border-purple-600 ring-2 ring-purple-100" : "border-gray-200"}`}>
                    <div className="mb-5 flex aspect-[1.2] items-stretch gap-2 rounded-xl bg-gray-50 p-5">
                      {layout.id === "double" && <div className="w-[35%] rounded-sm p-2" style={{ backgroundColor: selectedColor }}><div className="mb-3 h-2 rounded bg-white/80" /><div className="mb-2 h-1 rounded bg-white/60" /><div className="mb-2 h-1 rounded bg-white/60" /><div className="mb-2 h-1 rounded bg-white/60" /></div>}
                      <div className="flex-1 rounded-sm bg-white p-3 shadow-sm">
                        <div className="mb-3 h-2 w-3/4 rounded" style={{ backgroundColor: selectedColor }} />
                        {[1, 2, 3, 4, 5].map((item) => <div key={item} className="mb-3"><div className="mb-1 h-1.5 w-1/2 rounded bg-gray-300" /><div className="mb-1 h-1 w-full rounded bg-gray-100" /><div className="h-1 w-4/5 rounded bg-gray-100" /></div>)}
                      </div>
                    </div>
                    <div className="flex items-center justify-between"><h3 className="text-lg font-bold">{layout.name}</h3>{active && <CheckCircle2 className="text-purple-600" size={21} />}</div>
                    <p className="mt-2 text-sm text-gray-500">{layout.description}</p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {step === 4 && (
          <section className="mx-auto max-w-4xl rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-9">
            <div className="mb-7 text-center">
              <h2 className="text-2xl font-extrabold">What field is your resume for?</h2>
              <p className="mt-2 text-sm text-gray-500">Select all that apply, or skip this step.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {fields.map((field) => {
                const active = selectedFields.includes(field);
                return (
                  <button key={field} onClick={() => toggleField(field)} className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${active ? "border-purple-600 bg-purple-50 text-purple-700" : "border-gray-200 text-gray-700 hover:border-purple-300"}`}>
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${active ? "border-purple-600 bg-purple-600 text-white" : "border-gray-300"}`}>{active && <Check size={14} />}</span>
                    {field}
                  </button>
                );
              })}
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
              <p className="text-sm text-gray-500">{selectedFields.length} field{selectedFields.length === 1 ? "" : "s"} selected</p>
              <button onClick={() => setSelectedFields([])} className="text-sm font-semibold text-purple-600 hover:text-purple-800">Clear selection</button>
            </div>
          </section>
        )}

        {step === 5 && (
          <section>
            <div className="mb-7 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div><h2 className="text-xl font-extrabold">Templates we recommend for you</h2><p className="mt-1 text-sm text-gray-500">You can always change your preferences later.</p></div>
                <button onClick={() => setStep(1)} className="text-sm font-semibold text-purple-600 hover:underline">Edit preferences</button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <label className="relative min-w-52 flex-1">
                  <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search templates" className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-purple-500" />
                </label>
                <button onClick={() => setShowRecommended((value) => !value)} className={`rounded-lg border px-4 py-2.5 text-sm font-semibold ${showRecommended ? "border-purple-600 bg-purple-50 text-purple-700" : "border-gray-200 bg-white text-gray-600"}`}>{showRecommended ? "Recommended only ✓" : "Recommended"}</button>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
                <span className="mr-1 text-xs font-bold text-gray-500">YOUR FILTERS</span>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold">{selectedColorName}</span>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold capitalize">{selectedStyle}</span>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold">{selectedLayout === "single" ? "One column" : "Two columns"}</span>
                {selectedFields.map((field) => <span key={field} className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">{field}</span>)}
              </div>
            </div>

            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-600">Showing {results.length} matching templates</p>
              <p className="text-xs text-gray-400">Text-only resume designs · No profile photos</p>
            </div>

            {results.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((template) => (
                  <article key={template.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                    <div className="relative mb-4 rounded-xl bg-gray-100 p-4">
                      <ResumePreview template={template} accent={selectedColor} />
                      {template.recommended && <span className="absolute right-5 top-5 rounded-md bg-blue-100 px-3 py-1 text-[10px] font-bold text-blue-800">Recommended</span>}
                    </div>
                    <div className="mb-4">
                      <h3 className="font-bold text-gray-900">{template.name}</h3>
                      <p className="mt-1 text-xs text-gray-500">{template.description}</p>
                      <p className="mt-2 text-[11px] text-gray-400">{template.field}</p>
                      <p className="mt-2 text-[10px] font-semibold text-gray-400">DESIGN {String(template.design + 1).padStart(2, "0")} · {designNames[template.design]}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-purple-50 px-2.5 py-1 text-[10px] font-semibold capitalize text-purple-700">{template.style}</span>
                        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-600">{template.layout === "single" ? "One column" : "Two columns"}</span>
                      </div>
                    </div>
                    <button onClick={() => chooseTemplate(template)} className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
                      Choose template <ArrowRight size={17} />
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
                <FileText className="mx-auto mb-4 text-gray-300" size={44} />
                <h3 className="text-lg font-bold">No matching templates found</h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">Try changing your style, layout, career fields or search term.</p>
                <button onClick={() => { setSelectedFields([]); setShowRecommended(false); setSearch(""); }} className="mt-5 rounded-xl bg-purple-600 px-5 py-3 text-sm font-bold text-white">Clear filters</button>
              </div>
            )}
          </section>
        )}

        <div className="sticky bottom-4 z-20 mt-10 flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-xl backdrop-blur">
          <button onClick={() => setStep((current) => Math.max(current - 1, 1))} disabled={step === 1} className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-30">
            <ArrowLeft size={17} /> Back
          </button>
          {step < 5 ? (
            <button onClick={() => setStep((current) => current + 1)} className="flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-700">
              {step === 4 ? "See my results" : "Next"} <ArrowRight size={17} />
            </button>
          ) : (
            <button onClick={() => { setStep(1); setSelectedFields([]); setSearch(""); setShowRecommended(false); }} className="flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-700">
              Start again <Sparkles size={17} />
            </button>
          )}
        </div>

        <footer className="mt-12 border-t border-gray-200 py-7 text-center">
          <p className="text-xs text-gray-400">© 2026 Resume Here. Build your future, one resume at a time.</p>
        </footer>
      </div>
    </main>
  );
}
