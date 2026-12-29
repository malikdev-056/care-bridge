import { Link } from "@tanstack/react-router";
import { Trash2, ChevronRight } from "lucide-react";
import StatusBadge from "@/components/common/StatusBadge";
import { useApp } from "@/context/AppContext";
import { getCategory } from "@/config/categories";
import { formatDate } from "@/lib/format";

export default function ReportTable({ reports, onDelete, showCategory = false }) {
  const { t, language } = useApp();

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full min-w-[620px] border-collapse text-start text-[12px]">
        <thead>
          <tr className="bg-muted/50 text-[10.5px] uppercase tracking-wide text-muted-foreground">
            <th className="px-3 py-2.5 text-start font-semibold">{t("reports")}</th>
            {showCategory && <th className="px-3 py-2.5 text-start font-semibold">{t("category")}</th>}
            <th className="px-3 py-2.5 text-start font-semibold">{t("date")}</th>
            <th className="px-3 py-2.5 text-start font-semibold">{t("status")}</th>
            <th className="px-3 py-2.5 text-end font-semibold">{t("delete")}</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => {
            const category = getCategory(report.categoryId);
            return (
              <tr key={report.id} className="border-t border-border hover:bg-accent/20">
                <td className="px-3 py-2.5">
                  <Link
                    to="/category/$categoryId/analysis"
                    params={{ categoryId: report.categoryId }}
                    search={{ reportId: report.id }}
                    className="inline-flex items-center gap-1.5 font-medium hover:text-primary"
                  >
                    {report.title}
                    <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </Link>
                </td>
                {showCategory && (
                  <td className="px-3 py-2.5 text-muted-foreground">
                    {language === "ur" ? category?.nameUr : category?.name}
                  </td>
                )}
                <td className="px-3 py-2.5 text-muted-foreground">{formatDate(report.date)}</td>
                <td className="px-3 py-2.5">
                  <StatusBadge status={report.status} />
                </td>
                <td className="px-3 py-2.5 text-end">
                  <button
                    type="button"
                    onClick={() => onDelete(report)}
                    aria-label={`Delete ${report.title}`}
                    className="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}