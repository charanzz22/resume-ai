
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Sparkles,
  WandSparkles,
  Palette,
  Download,
  ShieldCheck,
  Zap,
  LayoutTemplate,
  BriefcaseBusiness,
  Menu,
  Star,
  MousePointer2,
} from "lucide-react";

const features = [
  {
    icon: WandSparkles,
    title: "AI Resume Writing",
    description:
      "Turn your experience into impressive professional content with intelligent AI assistance.",
    color: "purple",
  },
  {
    icon: LayoutTemplate,
    title: "Beautiful Templates",
    description:
      "Choose from 50+ professionally designed templates for every career and industry.",
    color: "pink",
  },
  {
    icon: Palette,
    title: "Make It Yours",
    description:
      "Personalize colors, typography, spacing and layouts to match your personality.",
    color: "blue",
  },
  {
    icon: ShieldCheck,
    title: "ATS Friendly",
    description:
      "Create structured resumes designed to be readable by applicant tracking systems.",
    color: "green",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose your template",
    description:
      "Explore our collection and find a design that represents your professional identity.",
  },
  {
    number: "02",
    title: "Add your details",
    description:
      "Fill in your experience, education, skills and achievements with AI assistance.",
  },
  {
    number: "03",
    title: "Download and apply",
    description:
      "Preview your finished resume and download a professional PDF ready to share.",
  },
];

const plans = [
  {
    name: "Free",
    price: "₹0",
    description: "Everything you need to get started.",
    features: [
      "Create your resume",
      "Access to selected templates",
      "Basic customization",
      "PDF download",
    ],
    featured: false,
  },
  {
    name: "Pro",
    price: "₹199",
    description: "For people ready to stand out.",
    features: [
      "Access to 50+ templates",
      "All color and layout options",
      "AI writing assistance",
      "ATS resume checker",
      "Unlimited resume creation",
      "Premium PDF downloads",
    ],
    featured: true,
  },
];

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Resume Here home">
      <span className="brand-icon">
        <FileText size={21} strokeWidth={2.4} />
      </span>
      <span>
        Resume<span className="brand-accent">Here</span>
      </span>
    </Link>
  );
}

function ResumePreview({
  variant,
}: {
  variant: "classic" | "modern" | "creative";
}) {
  return (
    <div className={`resume-paper resume-${variant}`}>
      <div className="resume-paper-inner">
        {variant === "creative" && <div className="resume-color-strip" />}
        <div className="resume-mini-header">
          <div className="resume-mini-name">
            <span />
            <span />
          </div>
          <div className="resume-mini-contact" />
        </div>
        <div className="resume-mini-divider" />

        <div className="resume-mini-section">
          <span className="resume-mini-heading" />
          <span className="resume-mini-line long" />
          <span className="resume-mini-line" />
          <span className="resume-mini-line short" />
        </div>

        <div className="resume-mini-section">
          <span className="resume-mini-heading" />
          <div className="resume-mini-item">
            <span />
            <span />
          </div>
          <span className="resume-mini-line long" />
          <span className="resume-mini-line short" />
        </div>

        <div className="resume-mini-section">
          <span className="resume-mini-heading" />
          <span className="resume-mini-line long" />
          <span className="resume-mini-line" />
          <span className="resume-mini-line short" />
        </div>

        <div className="resume-mini-section">
          <span className="resume-mini-heading" />
          <div className="resume-mini-skills">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <header className="site-header">
        <div className="container nav-container">
          <Brand />

          <nav className="desktop-nav">
            <Link href="#templates">Templates</Link>
            <Link href="#features">Features</Link>
            <Link href="#how-it-works">How it works</Link>
            <Link href="#pricing">Pricing</Link>
          </nav>

          <div className="nav-actions">
            <Link href="/login" className="nav-login">
              Log in
            </Link>
            <Link href="/register" className="button button-small">
              Get Started <ArrowUpRight size={16} />
            </Link>
          </div>

          <button className="mobile-menu" aria-label="Menu">
            <Menu size={23} />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="announcement">
              <span className="announcement-icon">
                <Sparkles size={14} />
              </span>
              YOUR CAREER, YOUR NEXT CHAPTER
              <ArrowRight size={14} />
            </div>

            <h1>
              Your next opportunity
              <br />
              starts with a
              <br />
              <span>better resume.</span>
            </h1>

            <p className="hero-description">
              Create a resume that tells your story. Design beautifully,
              write confidently and take the next step in your career with
              Resume Here.
            </p>

            <div className="hero-actions">
              <Link href="/register" className="button button-large">
                Create My Resume <ArrowRight size={18} />
              </Link>
              <Link href="#templates" className="button button-outline button-large">
                Explore Templates
              </Link>
            </div>

            <div className="hero-trust">
              <div className="trust-avatars">
                <span>R</span>
                <span>A</span>
                <span>S</span>
                <span>+</span>
              </div>
              <div>
                <div className="trust-stars">
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                </div>
                <p>Made for your next big move</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="floating-card floating-ai">
              <div className="floating-icon">
                <Sparkles size={18} />
              </div>
              <div>
                <strong>AI-powered writing</strong>
                <span>Make every word count</span>
              </div>
              <CheckCircle2 className="floating-check" size={19} />
            </div>

            <div className="hero-resume-card">
              <div className="hero-resume-top">
                <span>YOUR NEXT CHAPTER</span>
                <span className="resume-status">
                  <i /> READY
                </span>
              </div>
              <ResumePreview variant="modern" />
              <div className="hero-resume-footer">
                <div>
                  <strong>Modern Professional</strong>
                  <span>Clean. Confident. You.</span>
                </div>
                <div className="hero-resume-edit">
                  <MousePointer2 size={16} />
                </div>
              </div>
            </div>

            <div className="floating-card floating-download">
              <div className="download-icon">
                <Download size={19} />
              </div>
              <div>
                <strong>Ready to download</strong>
                <span>Professional PDF</span>
              </div>
              <CheckCircle2 className="floating-check" size={19} />
            </div>

            <div className="hero-decoration decoration-star">
              <Sparkles size={27} />
            </div>
            <div className="hero-decoration decoration-dot" />
          </div>
        </div>

        <div className="container hero-bottom">
          <span>EVERY CAREER HAS A STORY. LET YOURS SHINE.</span>
          <div className="hero-bottom-line" />
        </div>
      </section>

      {/* Templates */}
      <section className="templates-section section-padding" id="templates">
        <div className="container">
          <SectionHeading
            eyebrow="DESIGNED TO IMPRESS"
            title="A resume that looks like you."
            description="Your experience deserves a great presentation. Find a design that feels right for your career."
          />

          <div className="template-grid">
            <div className="template-card">
              <div className="template-preview preview-classic">
                <ResumePreview variant="classic" />
                <span className="template-tag">TIMELESS</span>
              </div>
              <div className="template-info">
                <div>
                  <h3>Classic</h3>
                  <p>Simple, elegant and professional.</p>
                </div>
                <Link href="/register" aria-label="Choose Classic template">
                  <ArrowUpRight size={19} />
                </Link>
              </div>
            </div>

            <div className="template-card template-card-featured">
              <div className="template-preview preview-modern">
                <ResumePreview variant="modern" />
                <span className="template-tag">POPULAR</span>
              </div>
              <div className="template-info">
                <div>
                  <h3>Modern</h3>
                  <p>Fresh, minimal and confident.</p>
                </div>
                <Link href="/register" aria-label="Choose Modern template">
                  <ArrowUpRight size={19} />
                </Link>
              </div>
            </div>

            <div className="template-card">
              <div className="template-preview preview-creative">
                <ResumePreview variant="creative" />
                <span className="template-tag">STAND OUT</span>
              </div>
              <div className="template-info">
                <div>
                  <h3>Creative</h3>
                  <p>Expressive, bold and unique.</p>
                </div>
                <Link href="/register" aria-label="Choose Creative template">
                  <ArrowUpRight size={19} />
                </Link>
              </div>
            </div>
          </div>

          <div className="center-action">
            <Link href="/register" className="text-link">
              Explore all templates <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section section-padding" id="features">
        <div className="container">
          <SectionHeading
            eyebrow="EVERYTHING YOU NEED"
            title="More than just a resume builder."
            description="Powerful tools and thoughtful design come together to make your job search easier."
          />

          <div className="features-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="feature-card" key={feature.title}>
                  <div className={`feature-icon ${feature.color}`}>
                    <Icon size={23} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <Link href="/register" className="feature-link">
                    Learn more <ArrowUpRight size={15} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Banner */}
      <section className="ai-section">
        <div className="container ai-container">
          <div className="ai-copy">
            <span className="eyebrow ai-eyebrow">
              <Sparkles size={14} /> A LITTLE HELP FROM AI
            </span>
            <h2>
              Your experience is valuable.
              <br />
              <span>Let the world see it.</span>
            </h2>
            <p>
              Not sure how to describe your skills? Get intelligent writing
              suggestions that help turn everyday responsibilities into
              impactful achievements.
            </p>
            <Link href="/register" className="button button-light">
              Discover AI Features <ArrowRight size={17} />
            </Link>
          </div>

          <div className="ai-demo">
            <div className="ai-demo-header">
              <div className="ai-demo-title">
                <span><WandSparkles size={16} /></span>
                AI Writing Assistant
              </div>
              <span className="ai-demo-live">● LIVE DEMO</span>
            </div>
            <div className="ai-demo-body">
              <span className="ai-demo-label">YOUR ORIGINAL CONTENT</span>
              <div className="ai-original">
                I worked on projects and helped my team.
              </div>
              <div className="ai-sparkle-divider">
                <span><Sparkles size={15} /> AI IMPROVEMENT</span>
              </div>
              <div className="ai-improved">
                <CheckCircle2 size={17} />
                <p>
                  Collaborated with cross-functional teams to deliver
                  projects efficiently while contributing to shared
                  business objectives.
                </p>
              </div>
              <div className="ai-demo-footer">
                <span>Clearer. Stronger. More professional.</span>
                <span><Check size={14} /> Improved</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="steps-section section-padding" id="how-it-works">
        <div className="container">
          <SectionHeading
            eyebrow="THREE SIMPLE STEPS"
            title="From blank page to big possibilities."
            description="Creating a professional resume doesn't have to be complicated."
          />

          <div className="steps-grid">
            {steps.map((step, index) => (
              <div className="step-card" key={step.number}>
                <div className="step-top">
                  <span className="step-number">{step.number}</span>
                  {index !== 2 && <div className="step-connector" />}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing-section section-padding" id="pricing">
        <div className="container">
          <SectionHeading
            eyebrow="SIMPLE & TRANSPARENT"
            title="The right plan for your journey."
            description="Start for free and unlock more possibilities when you're ready."
          />

          <div className="pricing-grid">
            {plans.map((plan) => (
              <div
                className={`pricing-card ${plan.featured ? "pricing-featured" : ""}`}
                key={plan.name}
              >
                {plan.featured && (
                  <span className="popular-badge">
                    <Zap size={13} fill="currentColor" /> MOST POPULAR
                  </span>
                )}

                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>

                <div className="plan-price">
                  {plan.price}
                  <span> / month</span>
                </div>

                <div className="plan-divider" />

                <p className="included-title">WHAT'S INCLUDED</p>

                <ul>
                  {plan.features.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={17} />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className={`button pricing-button ${plan.featured ? "" : "button-outline"}`}
                >
                  Get Started <ArrowRight size={17} />
                </Link>
              </div>
            ))}
          </div>
          <p className="pricing-note">
            Pricing is a proposed starting point. Paid plans will be activated
            after payment integration.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="final-cta">
        <div className="container final-cta-content">
          <div className="cta-sparkle"><Sparkles size={22} /></div>
          <span>YOUR FUTURE IS WAITING</span>
          <h2>Ready to make your next move?</h2>
          <p>
            Your next opportunity could be one great resume away.
            Let's create something amazing.
          </p>
          <Link href="/register" className="button button-light">
            Build My Resume <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <Brand />
              <p>
                Your story deserves a great resume.
                <br />
                Build your future, one page at a time.
              </p>
            </div>

            <div className="footer-links">
              <div>
                <h4>PRODUCT</h4>
                <Link href="#templates">Templates</Link>
                <Link href="#features">Features</Link>
                <Link href="#pricing">Pricing</Link>
              </div>
              <div>
                <h4>COMPANY</h4>
                <Link href="#how-it-works">About us</Link>
                <Link href="/contact">Contact</Link>
              </div>
              <div>
                <h4>ACCOUNT</h4>
                <Link href="/login">Log in</Link>
                <Link href="/register">Sign up</Link>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Resume Here. All rights reserved.</span>
            <span>Made with care for your next chapter. <Sparkles size={14} /></span>
          </div>
        </div>
      </footer>
    </main>
  );
}
