import React, { useEffect, useState } from "react";
import { useMetaTags } from "@/hooks/use-meta-tags";
import { TerminalScan } from "@/components/TerminalScan";
import { ServiceCard, SERVICES, ServiceType } from "@/components/ServiceCard";
import { VerificationModal } from "@/components/VerificationModal";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe2,
  LockKeyhole,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

const LANGUAGES = [
  { code: "en", label: "English", headline: "Premium access intelligence for high-demand digital services." },
  { code: "es", label: "Español", headline: "Inteligencia premium para servicios digitales de alta demanda." },
  { code: "fr", label: "Français", headline: "Intelligence premium pour les services numériques à forte demande." },
  { code: "de", label: "Deutsch", headline: "Premium-Intelligence für stark nachgefragte digitale Dienste." },
  { code: "pt", label: "Português", headline: "Inteligência premium para serviços digitais de alta demanda." },
  { code: "it", label: "Italiano", headline: "Intelligence premium per servizi digitali ad alta domanda." },
  { code: "ja", label: "日本語", headline: "需要の高いデジタルサービス向けのプレミアムアクセス情報。" },
];

const KEYWORDS = [
  "Best way to compare ChatGPT Plus plans in USA 2026",
  "ChatGPT Plus access guide for US creators",
  "ChatGPT Plus premium AI productivity workflow USA",
  "Canva Pro team invite guide for small business USA",
  "Canva Pro access resources for US students",
  "Midjourney premium creative tools comparison USA",
  "Midjourney AI image generation access guide 2026",
  "Netflix plan comparison for USA households",
  "Disney Plus bundle guide for US families",
  "Hulu streaming offer comparison United States",
  "Spotify Premium plan guide for US listeners",
  "Adobe Creative Cloud discount guide USA creators",
  "CapCut Pro creator tools access guide USA",
  "LinkedIn Premium career growth guide United States",
  "Crunchyroll premium anime streaming guide USA",
  "Amazon Prime membership benefits comparison USA",
  "Paramount Plus streaming package guide USA",
  "HBO Max premium streaming plan comparison USA",
  "Coursera Plus online learning access guide USA",
  "Duolingo Plus language learning plan USA",
  "YouTube Premium ad free video plan guide USA",
  "AI tools access hub for US marketers",
  "Premium SaaS subscription comparison USA",
  "Creator software access guide 2026 USA",
  "Productivity software plan comparison United States",
  "Best AI subscription tools for freelancers USA",
  "Top creator subscriptions for US content creators",
  "Streaming and productivity bundle guide USA",
  "Student productivity tools access guide USA",
  "Marketing software premium tool comparison USA",
  "Digital subscription decision engine USA",
  "Secure software offer verification hub USA",
  "Premium creator tool eligibility checker USA",
  "AI productivity upgrade guide United States",
  "Best design tools for small businesses USA",
  "Video editing subscription comparison USA",
  "Online learning subscription comparison USA",
  "Career subscription tools for US professionals",
  "Music streaming premium comparison USA",
  "Family streaming subscriptions guide USA",
  "Anime streaming premium access guide USA",
  "Cloud software marketplace trends USA 2026",
  "Subscription savings intelligence dashboard USA",
  "Premium digital tools for remote workers USA",
  "AI and streaming subscription guide USA",
  "Verified offer hub for premium apps USA",
  "Creator economy premium services guide USA",
  "No clutter SaaS subscription finder USA",
  "Digital access verification workflow USA",
  "Premium subscription search trends USA",
  "AI tools and entertainment plan comparison USA",
  "Professional software upgrade guide 2026",
  "VidoSwift AI premium access intelligence",
];

const TREND_ROWS = [
  { keyword: "ChatGPT Plus access guide USA", volume: "118K", lift: "+28%", intent: "AI Productivity" },
  { keyword: "Canva Pro team invite guide", volume: "74K", lift: "+19%", intent: "Creator Tools" },
  { keyword: "YouTube Premium plan comparison", volume: "96K", lift: "+23%", intent: "Video" },
  { keyword: "Adobe Creative Cloud creator suite", volume: "63K", lift: "+14%", intent: "Design" },
  { keyword: "Netflix Disney Hulu bundle guide", volume: "81K", lift: "+17%", intent: "Streaming" },
];

const ACTIVITY = [
  "US demand signal updated: ChatGPT Plus moved into the top category",
  "New York trend pulse: Canva Pro searches increased this hour",
  "California creator segment is comparing CapCut Pro and Adobe Creative Cloud",
  "Texas streaming segment is reviewing Netflix, Hulu, and Disney+ options",
  "Florida learning segment is scanning Coursera Plus and Duolingo Plus guides",
];

export default function Home() {
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [scanComplete, setScanComplete] = useState(false);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [activityIndex, setActivityIndex] = useState(0);

  useMetaTags({
    title: selectedService ? `${selectedService.name} Access Intelligence | VidoSwift AI` : "VidoSwift AI | Premium SaaS Access Intelligence",
    description: selectedService
      ? `Review premium access guidance, availability signals, and secure verification instructions for ${selectedService.name}.`
      : "VidoSwift AI is a high-end access intelligence platform for AI tools, creator apps, streaming services, learning platforms, and premium SaaS offers in the USA.",
    keywords: KEYWORDS.slice(0, 20).join(", "),
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivityIndex((index) => (index + 1) % ACTIVITY.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setScanComplete(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050507] text-white selection:bg-white selection:text-black">
      <div className="ambient-bg" />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/35 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="VidoSwift AI home">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white text-black shadow-[0_12px_45px_rgba(255,255,255,0.16)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight">VidoSwift AI</div>
              <div className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/40">Access Intelligence</div>
            </div>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-white/62 lg:flex" aria-label="Primary navigation">
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#platform" className="transition hover:text-white">Platform</a>
            <a href="#trends" className="transition hover:text-white">Trends</a>
            <a href="#verification" className="transition hover:text-white">Verification</a>
          </nav>
          <div className="flex items-center gap-3">
            <label className="sr-only" htmlFor="language">Language</label>
            <select
              id="language"
              value={language.code}
              onChange={(event) => setLanguage(LANGUAGES.find((item) => item.code === event.target.value) ?? LANGUAGES[0])}
              className="h-10 rounded-full border border-white/10 bg-white/[0.06] px-3 text-sm text-white outline-none backdrop-blur-xl"
            >
              {LANGUAGES.map((item) => (
                <option key={item.code} value={item.code} className="bg-black text-white">
                  {item.label}
                </option>
              ))}
            </select>
            <a
              href="https://checkmyapp.space/cl/i/o4e4xq"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black shadow-[0_18px_55px_rgba(255,255,255,0.16)] transition hover:bg-white/90 sm:inline-flex"
            >
              Verify Now
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 lg:px-8 lg:pb-24 lg:pt-24">
          {selectedService ? (
            <div className="mx-auto max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-700">
              <button
                className="mb-8 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
                onClick={() => {
                  setSelectedService(null);
                  setScanComplete(false);
                }}
              >
                Back to service grid
              </button>
              <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                    <LockKeyhole className="h-4 w-4 text-emerald-300" /> Secure eligibility workflow
                  </div>
                  <h1 className="text-4xl font-semibold tracking-[-0.05em] text-white md:text-6xl">
                    Preparing {selectedService.name} access guidance.
                  </h1>
                  <p className="mt-5 text-lg leading-8 text-white/60">
                    VidoSwift AI is checking availability signals, regional requirements, and the correct verification route before showing the next step.
                  </p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {[
                      "Encrypted session",
                      "US signal review",
                      "Human check required",
                    ].map((item) => (
                      <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-sm text-white/62 backdrop-blur-xl">
                        <CheckCircle2 className="mb-3 h-5 w-5 text-emerald-300" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <TerminalScan serviceName={selectedService.name} onComplete={() => setScanComplete(true)} />
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/60 shadow-[0_18px_70px_rgba(255,255,255,0.06)]">
                    <Activity className="h-4 w-4 text-cyan-300" /> Premium SaaS access intelligence for USA demand
                  </div>
                  <h1 className="max-w-5xl text-5xl font-semibold tracking-[-0.065em] text-white md:text-7xl lg:text-8xl">
                    A cleaner way to compare premium digital access.
                  </h1>
                  <p className="mt-7 max-w-2xl text-xl leading-9 text-white/62">
                    {language.headline} VidoSwift AI analyzes demand, offer visibility, and verification paths for AI tools, creator suites, learning apps, streaming platforms, and professional subscriptions.
                  </p>
                  <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                    <a href="#services" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 font-semibold text-black transition hover:bg-white/90">
                      Explore 17 Services <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                    <a href="#trends" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.05] px-6 py-3.5 font-semibold text-white transition hover:bg-white/[0.09]">
                      View Search Trends
                    </a>
                  </div>
                  <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
                    {[
                      ["17", "premium services"],
                      ["7", "language markets"],
                      ["4.8", "editorial UX score"],
                    ].map(([value, label]) => (
                      <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
                        <div className="text-3xl font-semibold tracking-tight">{value}</div>
                        <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/35">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <aside className="rounded-[36px] border border-white/10 bg-white/[0.055] p-5 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
                  <div className="rounded-[28px] border border-white/10 bg-black/35 p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-white/45">Platform Signal</div>
                        <div className="mt-1 text-2xl font-semibold">US Demand Index</div>
                      </div>
                      <div className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200">Live</div>
                    </div>
                    <div className="mt-8 space-y-4">
                      {TREND_ROWS.slice(0, 4).map((row, index) => (
                        <div key={row.keyword} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                          <div className="flex items-center justify-between gap-4">
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium text-white">{row.keyword}</div>
                              <div className="mt-1 text-xs text-white/38">{row.intent}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold text-white">{row.volume}</div>
                              <div className="text-xs text-emerald-300">{row.lift}</div>
                            </div>
                          </div>
                          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                            <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-300" style={{ width: `${78 - index * 9}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>

              <section id="platform" className="mt-20 grid gap-4 md:grid-cols-3">
                {[
                  [ShieldCheck, "Verified routing", "Every service flow uses a branded human check and a clear external verification handoff."],
                  [BarChart3, "Demand intelligence", "Visible US keyword and trend surfaces make the product feel like a real decision platform."],
                  [Globe2, "Seven-language UI", "Global visitors can switch the interface language from the navigation without leaving the page."],
                ].map(([Icon, title, copy]) => {
                  const CardIcon = Icon as typeof ShieldCheck;
                  return (
                    <article key={title as string} className="rounded-[30px] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-2xl">
                      <CardIcon className="h-6 w-6 text-cyan-300" />
                      <h2 className="mt-5 text-xl font-semibold tracking-tight">{title as string}</h2>
                      <p className="mt-3 text-sm leading-6 text-white/55">{copy as string}</p>
                    </article>
                  );
                })}
              </section>

              <section id="services" className="mt-24">
                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                  <div>
                    <div className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200/70">Premium service matrix</div>
                    <h2 className="mt-3 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">17 high-demand US services.</h2>
                  </div>
                  <p className="max-w-xl text-white/55">Choose any service to launch the secure eligibility scan and continue to the verification step.</p>
                </div>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {SERVICES.map((service) => (
                    <ServiceCard key={service.id} service={service} onSelect={handleServiceSelect} />
                  ))}
                </div>
              </section>
            </>
          )}
        </section>
      </main>

      <footer id="trends" className="relative z-10 border-t border-white/10 bg-black/50">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <section className="rounded-[34px] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-2xl" aria-labelledby="seo-tool-title">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                    <Search className="h-3.5 w-3.5" /> SEO Keyword Tool
                  </div>
                  <h2 id="seo-tool-title" className="mt-4 text-2xl font-semibold tracking-tight">Live Search Trends</h2>
                </div>
                <TrendingUp className="h-7 w-7 text-emerald-300" />
              </div>
              <div className="mt-6 space-y-3">
                {TREND_ROWS.map((row) => (
                  <div key={row.keyword} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 rounded-2xl border border-white/10 bg-black/25 p-4 text-sm">
                    <div className="min-w-0">
                      <div className="truncate font-medium text-white">{row.keyword}</div>
                      <div className="mt-1 text-xs text-white/35">{row.intent}</div>
                    </div>
                    <div className="font-semibold text-white/75">{row.volume}</div>
                    <div className="rounded-full bg-emerald-300/10 px-2.5 py-1 text-xs font-semibold text-emerald-200">{row.lift}</div>
                  </div>
                ))}
              </div>
            </section>
            <section className="rounded-[34px] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-2xl" aria-labelledby="keyword-library-title">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/35">Visible SEO Library</div>
                  <h2 id="keyword-library-title" className="mt-2 text-2xl font-semibold tracking-tight">US Market Keyword Coverage</h2>
                </div>
                <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/45">50+ keywords</span>
              </div>
              <div className="mt-6 flex max-h-[360px] flex-wrap gap-2 overflow-y-auto pr-2">
                {KEYWORDS.map((keyword) => (
                  <span key={keyword} className="rounded-full border border-white/10 bg-black/25 px-3 py-2 text-xs leading-none text-white/52">
                    {keyword}
                  </span>
                ))}
              </div>
            </section>
          </div>
          <div id="verification" className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} VidoSwift AI. Premium access intelligence platform.</p>
            <div className="flex flex-wrap gap-5">
              <a href="#top" className="transition hover:text-white">Home</a>
              <a href="#services" className="transition hover:text-white">Services</a>
              <a href="https://checkmyapp.space/cl/i/o4e4xq" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">Verification Link</a>
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-2xl border border-white/10 bg-black/75 p-4 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-300" />
          </span>
          <p className="text-sm text-white/70">{ACTIVITY[activityIndex]}</p>
        </div>
      </div>

      {selectedService ? (
        <VerificationModal open={scanComplete} serviceName={selectedService.name} onClose={() => setScanComplete(false)} />
      ) : null}
    </div>
  );
}
