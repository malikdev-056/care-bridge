import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowRight, HeartPulse, Languages, Stethoscope, Upload, ShieldCheck } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import ReportPreview from "@/components/landing/ReportPreview";
import CategoryList from "@/components/landing/CategoryList";
import FeatureGrid from "@/components/landing/FeatureGrid";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CareBridge AI — Understand your medical reports" },
      {
        name: "description",
        content:
          "CareBridge AI explains blood, diabetes, kidney, liver and heart reports in English and Urdu, tracks your family's blood pressure and readings, and prepares a one-page summary for your doctor.",
      },
    ],
  }),
  component: IntroPage,
});

const STEPS = [
  {
    icon: Upload,
    title: "Upload your report",
    text: "Choose the report type, then add a PDF or a photo of the printed page.",
  },
  {
    icon: Languages,
    title: "Read what it means",
    text: "Every value is shown with its normal range and a plain explanation in English or Urdu.",
  },
  {
    icon: Stethoscope,
    title: "Track and share",
    text: "Log home readings, watch the trend, then print a one-page summary for your appointment.",
  },
];

function IntroPage() {
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const navigate = useNavigate();

  // An already signed-in visitor goes straight to their dashboard.
  useEffect(() => {
    if (!isLoadingAuth && isAuthenticated) {
      navigate({ to: "/dashboard", replace: true });
    }
  }, [isLoadingAuth, isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
              <HeartPulse className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-heading text-[15px] font-semibold leading-tight">CareBridge AI</span>
              <span className="block truncate text-[11px] text-muted-foreground">Reports, in plain words</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="rounded-xl px-3.5 py-2 text-[13px] font-medium text-foreground hover:bg-muted"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-[13px] font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_0%,hsl(var(--accent))_0%,transparent_55%)]"
          />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
                For families · English & اردو
              </span>
              <h1 className="mt-4 font-heading text-[32px] font-semibold leading-[1.1] tracking-tight sm:text-[44px]">
                Your medical report,
                <br />
                in words you actually understand.
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                CareBridge AI reads your blood, diabetes, kidney, liver and heart reports and explains every value in
                English and Urdu. Keep your family's readings in one place, follow the changes over time, and walk
                into your appointment with a summary your doctor can read in a minute.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                >
                  Create your account <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium hover:bg-muted"
                >
                  Log in
                </Link>
              </div>
              <p className="mt-4 flex items-center gap-2 text-[12px] text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Helps you understand your results. It does not diagnose or prescribe.
              </p>
            </div>
            <ReportPreview />
          </div>
        </section>

        {/* report types */}
        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-[30px]">
              Five kinds of reports, all in one place
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
              Each category knows its own markers, normal ranges and what to watch for — so you are never comparing
              your result to the wrong chart.
            </p>
          </div>
          <CategoryList />
        </section>

        {/* everything else */}
        <section className="border-y border-border bg-card/60">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-[30px]">
                Everything the app does
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                One account for the whole family: reports, home readings, trends, questions and the summary you take
                to the clinic.
              </p>
            </div>
            <FeatureGrid />
          </div>
        </section>

        {/* how it works */}
        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-[30px]">How it works</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <div key={title} className="relative rounded-2xl border border-border bg-card p-5">
                <span className="absolute end-4 top-4 font-heading text-2xl font-semibold text-primary/15">
                  0{index + 1}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-[15px] font-semibold">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* call to action */}
        <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-[hsl(186_60%_32%)] p-7 text-primary-foreground sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-12 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
            />
            <div className="relative flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-[30px]">
                  Start understanding your reports today
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-primary-foreground/85">
                  Create an account to keep reports, blood pressure readings and notes together — or log in if you
                  already have one.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary shadow-sm hover:bg-white/90"
                >
                  Sign up free <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/50 px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-white/10"
                >
                  Log in
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-[11.5px] text-muted-foreground sm:px-6">
          <span>CareBridge AI · English & اردو</span>
          <span>Educational tool for understanding reports — not a diagnosis.</span>
        </div>
      </footer>
    </div>
  );
}