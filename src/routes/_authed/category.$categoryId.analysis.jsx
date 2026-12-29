import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import { Volume2, FileText, ShieldAlert } from "lucide-react";
import { getCategory } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { useProfileData } from "@/hooks/useProfileData";
import { reportService } from "@/services/reportService";
import ValuesTable from "@/components/reports/ValuesTable";
import StatusBadge from "@/components/common/StatusBadge";
import Disclaimer from "@/components/common/Disclaimer";
import EmptyState from "@/components/common/EmptyState";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/category/$categoryId/analysis")({
  validateSearch: (search) => ({
    reportId: typeof search.reportId === "string" ? search.reportId : undefined,
  }),
  component: AnalysisPage,
});

function AnalysisPage() {
  const { categoryId } = Route.useParams();
  const { reportId } = Route.useSearch();
  const category = getCategory(categoryId);
  const { t, language } = useApp();
  const { reports } = useProfileData(categoryId);
  const [tab, setTab] = useState(language === "ur" ? "ur" : "en");
  const navigate = useNavigate();

  const selected = useMemo(
    () => reports.find((r) => r.id === reportId) || reports[0] || null,
    [reports, reportId]
  );

  if (!category) return null;

  if (!selected) {
    return (
      <EmptyState
        icon={FileText}
        title={t("noReports")}
        description="Upload a report to see its extracted values, bilingual explanation and sources."
        action={
          <Link
            to="/category/$categoryId/upload"
            params={{ categoryId }}
            className="rounded-xl bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground"
          >
            {t("uploadNewReport")}
          </Link>
        }
      />
    );
  }

  const explanation = tab === "ur" ? selected.explanationUr : selected.explanationEn;
  const warnings = tab === "ur" ? selected.warningsUr : selected.warnings;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-base font-semibold">{selected.title}</h2>
          <p className="text-[11.5px] text-muted-foreground">
            {formatDate(selected.date)} · {t("demoData")} · {selected.fileName || "synthetic fixture"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={selected.status} />
          <select
            value={selected.id}
            onChange={(e) =>
              navigate({
                to: "/category/$categoryId/analysis",
                params: { categoryId },
                search: { reportId: e.target.value },
              })
            }
            className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11.5px]"
            aria-label={t("selectReport")}
          >
            {reports.map((report) => (
              <option key={report.id} value={report.id}>
                {report.title} · {formatDate(report.date)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h3 className="mb-3 font-heading text-sm font-semibold">{t("value")}</h3>
        <ValuesTable values={selected.values} />
      </div>

      <div className="rounded-2xl border border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5">
          <div className="flex gap-1 rounded-lg bg-muted p-0.5" role="tablist" aria-label="Explanation language">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "en"}
              onClick={() => setTab("en")}
              className={cn(
                "rounded-md px-3 py-1.5 text-[11.5px] font-medium",
                tab === "en" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              English
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "ur"}
              onClick={() => setTab("ur")}
              className={cn(
                "rounded-md px-3 py-1.5 text-[11.5px] font-medium",
                tab === "ur" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              اردو
            </button>
          </div>
          <button
            type="button"
            disabled
            title="Audio playback will be enabled when the Urdu audio endpoint is connected."
            className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground opacity-60"
          >
            <Volume2 className="h-3.5 w-3.5" /> {t("listen")} (demo)
          </button>
        </div>

        <div
          className={cn("px-4 py-4", tab === "ur" && "urdu-prose text-start")}
          dir={tab === "ur" ? "rtl" : "ltr"}
          lang={tab === "ur" ? "ur" : "en"}
        >
          <ReactMarkdown
            components={{
              h3: ({ children }) => <h3 className="mb-2 mt-1 font-heading text-sm font-semibold">{children}</h3>,
              p: ({ children }) => <p className="mb-2 text-[12.5px] leading-relaxed text-foreground/85">{children}</p>,
              ul: ({ children }) => <ul className="mb-2 list-disc space-y-1 ps-5 text-[12.5px] leading-relaxed">{children}</ul>,
              li: ({ children }) => <li>{children}</li>,
              strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
            }}
          >
            {explanation}
          </ReactMarkdown>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-amber-900">
            <ShieldAlert className="h-3.5 w-3.5" /> {t("warnings")}
          </p>
          <ul className="mt-2 list-disc space-y-1 ps-4 text-[11.5px] leading-relaxed text-amber-900">
            {warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
            <li>Unreadable or skipped fields are not shown in this demo fixture.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[11.5px] font-semibold">{t("sources")}</p>
          <ul className="mt-2 space-y-1.5 text-[11.5px] leading-relaxed text-muted-foreground">
            {selected.sources.map((source) => (
              <li key={source} className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                {source}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[10.5px] text-muted-foreground">
            Reference ranges vary by laboratory. Check every value against your original report.
          </p>
        </div>
      </div>

      <Disclaimer />
    </div>
  );
}