import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, FileText, HeartPulse, Languages, Stethoscope, Upload, Users } from "lucide-react";
import { AuthGateError, requireSignedIn } from "@/components/auth/AuthGate";
import { useAuth } from "@/lib/AuthContext";
import { preferencesService } from "@/services/preferencesService";

export const Route = createFileRoute("/welcome")({
  ssr: false,
  beforeLoad: requireSignedIn,
  errorComponent: AuthGateError,
  head: () => ({ meta: [{ title: "Welcome — CareBridge AI" }] }),
  component: WelcomePage,
});

const STEPS = [
  {
    icon: Users,
    title: "Two family profiles are ready",
    text: "Ayesha and Bilal Khan already have reports, readings and trends. Switch between them from the top bar.",
  },
  {
    icon: Upload,
    title: "Walk through a report",
    text: "Open any category, upload a PDF or photo, and review the extracted values before saving.",
  },
  {
    icon: Languages,
    title: "Flip everything to Urdu",
    text: "The EN / اردو switch changes the whole screen and reads right to left.",
  },
  {
    icon: Stethoscope,
    title: "Finish at the doctor summary",
    text: "The last screen collects recent values into one printable page — the best place to end a demo.",
  },
];

function WelcomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const firstName = (user?.full_name || "").split(" ").filter(Boolean)[0];

  function enterDashboard() {
    if (user?.id) preferencesService.update(user.id, { welcomed: true });
    navigate({ to: "/dashboard", replace: true });
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_0%,hsl(var(--accent))_0%,transparent_60%)]"
      />
      <div className="relative mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-60px_hsl(var(--foreground)/0.5)] sm:p-9">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground">
              <HeartPulse className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                CareBridge AI
              </p>
              <p className="font-heading text-[13px] font-semibold">A quick tour before you start</p>
            </div>
          </div>

          <h1 className="mt-6 font-heading text-[26px] font-semibold leading-tight tracking-tight sm:text-[32px]">
            {firstName ? `Welcome, ${firstName}.` : "Welcome to CareBridge AI."}
          </h1>
          <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
            Here is how CareBridge AI helps you read a lab report, keep home readings in one place and prepare for a
            doctor visit. Two family profiles are already filled in, so you can try every screen right away.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {STEPS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-border bg-background p-4">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="mt-3 font-heading text-[13px] font-semibold">{title}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={enterDashboard}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
            >
              Enter my dashboard <ArrowRight className="h-4 w-4" />
            </button>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
              <FileText className="h-3.5 w-3.5 text-primary" />
              Educational demo — not a diagnosis.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}