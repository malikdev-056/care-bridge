import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, FileText, Upload } from "lucide-react";
import { CATEGORIES, STATUS_META } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { useProfileData } from "@/hooks/useProfileData";
import { reportService } from "@/services/reportService";
import ReportTable from "@/components/reports/ReportTable";
import EmptyState from "@/components/common/EmptyState";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import PageHeader from "@/components/common/PageHeader";

export const Route = createFileRoute("/_authed/reports")({
  component: ReportHistory,
});

function ReportHistory() {
  const { t, userId, bump, activeProfile } = useApp();
  const { reports } = useProfileData();
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);

  const filtered = useMemo(
    () =>
      reports.filter((report) => {
        const matchesQuery = !query || report.title.toLowerCase().includes(query.toLowerCase());
        const matchesCategory = !categoryFilter || report.categoryId === categoryFilter;
        const matchesStatus = !statusFilter || report.status === statusFilter;
        return matchesQuery && matchesCategory && matchesStatus;
      }),
    [reports, query, categoryFilter, statusFilter]
  );

  const confirmDelete = () => {
    if (pendingDelete) {
      reportService.remove(userId, pendingDelete.id);
      bump();
    }
    setPendingDelete(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow={t("activeProfile")}
        title={t("reportHistory")}
        description={`${activeProfile?.name || "—"} · ${reports.length} ${t("records")}`}
        icon={FileText}
        actions={
          <Link
            to="/category/$categoryId/upload"
            params={{ categoryId: "blood" }}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground"
          >
            <Upload className="h-3.5 w-3.5" /> {t("uploadNewReport")}
          </Link>
        }
      />

      <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto h-3.5 w-3.5 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`${t("search")}…`}
            aria-label={t("search")}
            className="w-full rounded-xl border border-border bg-card py-2 pe-3 ps-9 text-[12px] outline-none focus:border-primary"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label={t("category")}
          className="rounded-xl border border-border bg-card px-2.5 py-2 text-[12px]"
        >
          <option value="">{t("filterCategory")}</option>
          {CATEGORIES.map((category) => (
            <option key={category.id} value={category.id}>
              {t(category.id)}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label={t("status")}
          className="rounded-xl border border-border bg-card px-2.5 py-2 text-[12px]"
        >
          <option value="">{t("filterStatus")}</option>
          {Object.keys(STATUS_META).map((status) => (
            <option key={status} value={status}>
              {t(STATUS_META[status].labelKey)}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={reports.length === 0 ? t("noReports") : t("noResults")}
          description={reports.length === 0 ? "Upload a report for this profile to start the history." : "Try a different search or filter."}
        />
      ) : (
        <ReportTable reports={filtered} onDelete={setPendingDelete} showCategory />
      )}

      <ConfirmDialog
        open={!!pendingDelete}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title={`${t("delete")} ${pendingDelete?.title || ""}`}
        description={t("deleteConfirm")}
        confirmLabel={t("delete")}
        onConfirm={confirmDelete}
        destructive
      />
    </div>
  );
}