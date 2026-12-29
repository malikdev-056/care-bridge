import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2, Upload, FileText } from "lucide-react";
import { getCategory } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { useProfileData } from "@/hooks/useProfileData";
import { reportService } from "@/services/reportService";
import ReportTable from "@/components/reports/ReportTable";
import EmptyState from "@/components/common/EmptyState";
import ConfirmDialog from "@/components/common/ConfirmDialog";

export const Route = createFileRoute("/_authed/category/$categoryId/reports")({
  component: CategoryReports,
});

function CategoryReports() {
  const { categoryId } = Route.useParams();
  const category = getCategory(categoryId);
  const { t, userId, bump } = useApp();
  const { reports } = useProfileData(categoryId);
  const [pendingDelete, setPendingDelete] = useState(null);

  const confirmDelete = () => {
    if (pendingDelete) {
      reportService.remove(userId, pendingDelete.id);
      bump();
    }
    setPendingDelete(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-base font-semibold">
          {t("previousReports")} <span className="text-muted-foreground">({reports.length})</span>
        </h2>
        <Link
          to="/category/$categoryId/upload"
          params={{ categoryId }}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground"
        >
          <Upload className="h-3.5 w-3.5" /> {t("uploadNewReport")}
        </Link>
      </div>

      {reports.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={t("noReports")}
          description={`${t(category?.id || "")} — upload a report to start the history.`}
        />
      ) : (
        <ReportTable reports={reports} onDelete={setPendingDelete} />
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
      <p className="text-[10.5px] text-muted-foreground">
        Deleting removes the record from this browser only. Records are demo fixtures.
      </p>
      <span className="sr-only">
        <Trash2 />
      </span>
    </div>
  );
}