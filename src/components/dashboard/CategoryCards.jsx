import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { CATEGORIES } from "@/config/categories";
import StatusBadge from "@/components/common/StatusBadge";
import { useApp } from "@/context/AppContext";
import { formatDate } from "@/lib/format";

export default function CategoryCards({ reports }) {
  const { t, language } = useApp();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {CATEGORIES.map((category) => {
        const latest = reports.find((r) => r.categoryId === category.id);
        const marker = latest?.values?.[0];
        const Icon = category.icon;
        return (
          <Link
            key={category.id}
            to="/category/$categoryId"
            params={{ categoryId: category.id }}
            className="group flex flex-col rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30"
          >
            <div className="flex items-start justify-between">
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${category.tone.icon}`}>
                <Icon className="h-5 w-5" />
              </span>
              <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
            </div>
            <p className="mt-3 font-heading text-[13.5px] font-semibold leading-snug">{t(category.id)}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {latest ? formatDate(latest.date) : t("noReports")}
            </p>
            <div className="mt-3 flex items-end justify-between gap-2">
              {marker ? (
                <>
                  <span className="truncate text-[11px] text-muted-foreground">
                    {language === "ur" ? marker.nameUr : marker.name}
                  </span>
                  <span className="shrink-0 font-heading text-sm font-semibold">
                    {marker.value} <span className="text-[10px] font-normal text-muted-foreground">{marker.unit}</span>
                  </span>
                </>
              ) : (
                <span className="text-[11px] font-medium text-primary">{t("uploadNewReport")}</span>
              )}
            </div>
            <div className="mt-2 min-h-[20px]">{latest && <StatusBadge status={latest.status} />}</div>
          </Link>
        );
      })}
    </div>
  );
}