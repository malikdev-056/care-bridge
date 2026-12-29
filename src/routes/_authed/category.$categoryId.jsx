import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { getCategory } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { useProfileData } from "@/hooks/useProfileData";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/category/$categoryId")({
  component: CategoryLayout,
});

function CategoryLayout() {
  const { categoryId } = Route.useParams();
  const category = getCategory(categoryId);
  const { t, language, activeProfile } = useApp();
  const { reports } = useProfileData(categoryId);
  const { pathname } = useLocation();

  if (!category) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <p className="font-heading text-sm font-semibold">This category could not be found.</p>
        <Link to="/dashboard" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
          Back to dashboard
        </Link>
      </div>
    );
  }

  const Icon = category.icon;
  const tabs = [
    { key: "", label: t("overview") },
    { key: "upload", label: t("uploadReport") },
    { key: "reports", label: t("previousReports") },
    { key: "analysis", label: t("aiAnalysis") },
    { key: "trends", label: t("trendsAndComparison") },
    { key: "assistant", label: t("aiAssistant") },
  ];
  const latest = reports[0];

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className={cn("mt-0.5 grid h-12 w-12 shrink-0 place-items-center rounded-xl", category.tone.icon)}>
            <Icon className="h-6 w-6" />
          </span>
          <div className="min-w-0">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-primary">
              {language === "ur" ? category.reportTypeUr : category.reportType}
            </p>
            <h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">{t(category.id)}</h1>
            <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-muted-foreground">
              {language === "ur" ? category.descriptionUr : category.description}
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card px-3 py-2 text-[11.5px]">
          <p className="text-muted-foreground">{t("activeProfile")}</p>
          <p className="font-medium">{activeProfile?.name || "—"}</p>
          <p className="mt-1 text-[10.5px] text-muted-foreground">
            {latest ? `${t("latestReading")}: ${formatDate(latest.date)}` : t("noReports")}
          </p>
        </div>
      </header>

      <nav className="flex gap-1 overflow-x-auto border-b border-border pb-px no-scrollbar" aria-label="Category sections">
        {tabs.map((tab) => {
          const to = tab.key ? `/category/$categoryId/${tab.key}` : "/category/$categoryId";
          const params = { categoryId: category.id };
          const path = `/category/${category.id}${tab.key ? `/${tab.key}` : ""}`;
          const active = tab.key ? pathname === path || pathname.startsWith(`${path}/`) : pathname === path;
          return (
            <Link
              key={tab.key || "overview"}
              to={to}
              params={params}
              className={cn(
                "shrink-0 border-b-2 px-3 py-2.5 text-[12.5px] font-medium transition-colors",
                active
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <Outlet />
    </div>
  );
}