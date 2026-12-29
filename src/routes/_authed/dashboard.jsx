import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Upload, HeartPulse, Users, TrendingUp, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useProfileData } from "@/hooks/useProfileData";
import HealthSnapshot from "@/components/dashboard/HealthSnapshot";
import CategoryCards from "@/components/dashboard/CategoryCards";
import QuickActions from "@/components/dashboard/QuickActions";
import AssistantPreview from "@/components/dashboard/AssistantPreview";
import DoctorSummaryPreview from "@/components/dashboard/DoctorSummary";
import TrendChart from "@/components/charts/TrendChart";
import Disclaimer from "@/components/common/Disclaimer";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/_authed/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — CareBridge AI" }] }),
  component: Dashboard,
});

function Dashboard() {
  const { t, activeProfile, ready, profiles, welcomed } = useApp();
  const { reports, vitals } = useProfileData();
  const navigate = useNavigate();

  // A brand-new account lands on the welcome screen once, before the dashboard.
  useEffect(() => {
    if (ready && !welcomed) navigate({ to: "/welcome", replace: true });
  }, [ready, welcomed, navigate]);

  if (!ready) {
    return (
      <div className="grid gap-4">
        <div className="h-40 animate-pulse rounded-3xl bg-muted" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="h-32 animate-pulse rounded-2xl bg-muted" />
          <div className="h-32 animate-pulse rounded-2xl bg-muted" />
          <div className="h-32 animate-pulse rounded-2xl bg-muted" />
        </div>
      </div>
    );
  }

  if (!activeProfile) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
          <Users className="h-6 w-6" />
        </span>
        <h1 className="mt-4 font-heading text-lg font-semibold">{t("profileRequired")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {profiles.length === 0
            ? "Profiles keep reports, readings and chats separate for each family member."
            : ""}
        </p>
        <Link
          to="/profiles"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
        >
          <Users className="h-4 w-4" /> {t("addFirstProfile")}
        </Link>
      </div>
    );
  }

  const trendData = [...vitals]
    .slice(0, 10)
    .reverse()
    .map((v) => ({
      label: new Date(v.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
      systolic: v.systolic,
      heartRate: v.heartRate,
    }));

  const lastReport = reports[0];

  return (
    <div className="space-y-6">
      {/* welcome banner */}
      <section className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary via-primary to-[hsl(186_60%_32%)] p-6 text-primary-foreground sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-10 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
        />
        <div className="relative flex flex-wrap items-end justify-between gap-5">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary-foreground/70">
              {t("activeProfile")} · {activeProfile.relation}
            </p>
            <h1 className="mt-1.5 font-heading text-2xl font-semibold tracking-tight sm:text-[28px]">
              {activeProfile.name}
            </h1>
            <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-primary-foreground/80">
              {t("tagline")} {lastReport ? `Latest report: ${lastReport.title}, ${formatDate(lastReport.date)}.` : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/category/$categoryId/upload"
              params={{ categoryId: "blood" }}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[13px] font-semibold text-primary shadow-sm hover:bg-white/90"
            >
              <Upload className="h-4 w-4" /> {t("uploadNewReport")}
            </Link>
            <Link
              to="/vitals"
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-4 py-2.5 text-[13px] font-medium text-primary-foreground hover:bg-white/10"
            >
              <HeartPulse className="h-4 w-4" /> {t("addReading")}
            </Link>
          </div>
        </div>
      </section>

      <HealthSnapshot profile={activeProfile} reports={reports} vitals={vitals} />

      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-heading text-base font-semibold">{t("category")}</h2>
            <p className="text-[12px] text-muted-foreground">{t("demoData")} · {t("last7Days")}</p>
          </div>
        </div>
        <CategoryCards reports={reports} />
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="rounded-2xl border border-border bg-card p-4 lg:col-span-2">
          <div className="mb-2 flex items-end justify-between gap-3">
            <div>
              <h2 className="font-heading text-sm font-semibold">{t("healthTrends")}</h2>
              <p className="text-[11px] text-muted-foreground">
                {t("bloodPressure")} · {t("heartRate")}
              </p>
            </div>
            <Link to="/trends" className="inline-flex items-center gap-1 text-[11.5px] font-medium text-primary hover:underline">
              <TrendingUp className="h-3.5 w-3.5" /> {t("viewDetails")}
            </Link>
          </div>
          {trendData.length >= 2 ? (
            <TrendChart
              data={trendData}
              unit=""
              height={220}
              series={[
                { key: "systolic", name: `${t("systolic")} (mmHg)`, color: "hsl(var(--chart-1))" },
                { key: "heartRate", name: `${t("heartRate")} (bpm)`, color: "hsl(var(--chart-3))" },
              ]}
            />
          ) : (
            <p className="py-10 text-center text-xs text-muted-foreground">{t("moreReadings")}</p>
          )}
        </section>

        <section className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-4">
            <h2 className="mb-3 font-heading text-sm font-semibold">{t("quickActions")}</h2>
            <QuickActions />
          </div>
          <AssistantPreview />
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="rounded-2xl border border-border bg-card p-4 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="font-heading text-sm font-semibold">{t("recentReports")}</h2>
            <Link to="/reports" className="text-[11.5px] font-medium text-primary hover:underline">
              {t("viewAll")}
            </Link>
          </div>
          {reports.length === 0 ? (
            <p className="py-6 text-center text-xs text-muted-foreground">{t("noReports")}</p>
          ) : (
            <ul className="divide-y divide-border">
              {reports.slice(0, 4).map((report) => (
                <li key={report.id}>
                  <Link
                    to="/category/$categoryId/analysis"
                    params={{ categoryId: report.categoryId }}
                    search={{ reportId: report.id }}
                    className="flex items-center justify-between gap-3 py-2.5 text-[12.5px] hover:text-primary"
                  >
                    <span className="min-w-0 truncate font-medium">{report.title}</span>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{formatDate(report.date)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <DoctorSummaryPreview profile={activeProfile} reports={reports} vitals={vitals} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground">
          <Sparkles className="h-3 w-3 text-primary" /> Synthetic demo data
        </span>
        <span className="text-[11px] text-muted-foreground">No real patient information is stored.</span>
      </div>
      <Disclaimer />
    </div>
  );
}