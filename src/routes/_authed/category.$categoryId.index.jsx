// Placeholder file: structure recreated from the supplied screenshots.
import { createFileRoute, Link } from "@tanstack/react-router";
import { Upload, TrendingUp, Sparkles, HeartPulse, FileText } from "lucide-react";
import { getCategory } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { useProfileData } from "@/hooks/useProfileData";
import StatusBadge from "@/components/common/StatusBadge";
import Disclaimer from "@/components/common/Disclaimer";
import EmptyState from "@/components/common/EmptyState";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/_authed/category/$categoryId/")({
  component: CategoryOverview,
});

function CategoryOverview() {
  const { categoryId } = Route.useParams();
  const category = getCategory(categoryId);
  const { t, language } = useApp();
  const { reports, vitals } = useProfileData(categoryId);
  const latest = reports[0];
  const latestVital = vitals[0];

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <Link
          to="/category/$categoryId/upload"
          params={{ categoryId }}
          className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <Upload className="h-4 w-4" />
          </span>
          <span className="text-[12.5px] font-medium">{t("uploadNewReport")}</span>
        </Link>
        <Link
          to="/category/$categoryId/trends"
          params={{ categoryId }}
          className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <TrendingUp className="h-4 w-4" />
          </span>
          <span className="text-[12.5px] font-medium">{t("trendsAndComparison")}</span>
        </Link>
        <Link
          to="/category/$categoryId/assistant"
          params={{ categoryId }}
          className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="text-[12.5px] font-medium">{t("aiAssistant")}</span>
        </Link>
      </div>

      {latest ? (
        <section className="rounded-2xl border border-border bg-card p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-sm font-semibold">{t("latestReading")}</h2>
              <p className="text-[11px] text-muted-foreground">
                {latest.title} · {formatDate(latest.date)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={latest.status} />
              <Link
                to="/category/$categoryId/analysis"
                params={{ categoryId }}
                search={{ reportId: latest.id }}
                className="text-[11.5px] font-medium text-primary hover:underline"
              >
                {t("aiAnalysis")}
              </Link>
            </div>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {latest.values.map((value) => (
              <div key={value.key} className="rounded-xl border border-border bg-background/60 p-3">
                <p className="truncate text-[11px] text-muted-foreground">
                  {language === "ur" ? value.nameUr : value.name}
                </p>
                <p className="mt-1 font-heading text-lg font-semibold leading-none">
                  {value.value}
                  <span className="ms-1 text-[10px] font-normal text-muted-foreground">{value.unit}</span>
                </p>
                <p className="mt-1.5 text-[10px] text-muted-foreground">{t("referenceRange")}: {value.ref}</p>
                <div className="mt-2">
                  <StatusBadge status={value.status} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[10.5px] text-muted-foreground">
            {t("demoData")} · synthetic fixture, no OCR or model processing.
          </p>
        </section>
      ) : (
        <EmptyState
          icon={FileText}
          title={t("noReports")}
          description="Upload a report to see extracted values, explanations and trends for this category."
          action={
            <Link
              to="/category/$categoryId/upload"
              params={{ categoryId }}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground"
            >
              <Upload className="h-3.5 w-3.5" /> {t("uploadNewReport")}
            </Link>
          }
        />
      )}

      {categoryId === "heart" && (
        <section className="rounded-2xl border border-border bg-card p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 className="font-heading text-sm font-semibold">{t("heartReadings")}</h2>
            <Link to="/vitals" className="inline-flex items-center gap-1 text-[11.5px] font-medium text-primary hover:underline">
              <HeartPulse className="h-3.5 w-3.5" /> {t("addReading")}
            </Link>
          </div>
          {latestVital ? (
            <div className="flex flex-wrap gap-6 text-[12.5px]">
              <div>
                <p className="text-[10.5px] uppercase tracking-wide text-muted-foreground">{t("bloodPressure")}</p>
                <p className="font-heading text-lg font-semibold">
                  {latestVital.systolic}/{latestVital.diastolic}
                  <span className="ms-1 text-[10px] font-normal text-muted-foreground">mmHg</span>
                </p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide text-muted-foreground">{t("heartRate")}</p>
                <p className="font-heading text-lg font-semibold">
                  {latestVital.heartRate}
                  <span className="ms-1 text-[10px] font-normal text-muted-foreground">bpm</span>
                </p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide text-muted-foreground">{t("date")}</p>
                <p className="font-medium">{formatDate(latestVital.date)}</p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">{t("noReadings")}</p>
          )}
        </section>
      )}

      <Disclaimer />
    </div>
  );
}