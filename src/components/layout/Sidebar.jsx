import { Link, useLocation } from "@tanstack/react-router";
import {
  LayoutDashboard,
  FileText,
  TrendingUp,
  Stethoscope,
  Users,
  Settings,
  HelpCircle,
  HeartPulse,
  X,
} from "lucide-react";
import { CATEGORIES } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

export default function Sidebar({ open, onClose }) {
  const { pathname } = useLocation();
  const { t } = useApp();

  const primary = [{ to: "/dashboard", label: t("dashboard"), icon: LayoutDashboard }];
  const categories = CATEGORIES.map((c) => ({
    to: "/category/$categoryId",
    params: { categoryId: c.id },
    label: t(c.id),
    icon: c.icon,
  }));
  const secondary = [
    { to: "/reports", label: t("reportHistory"), icon: FileText },
    { to: "/trends", label: t("healthTrends"), icon: TrendingUp },
    { to: "/doctor-summary", label: t("doctorSummary"), icon: Stethoscope },
  ];
  const account = [
    { to: "/profiles", label: t("profiles"), icon: Users },
    { to: "/settings", label: t("settings"), icon: Settings },
    { to: "/help", label: t("help"), icon: HelpCircle },
  ];

  const renderGroup = (items) => (
    <nav className="flex flex-col gap-1">
      {items.map((item) => {
        const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
        const Icon = item.icon;
        return (
          <Link
            key={item.params?.categoryId || item.to}
            to={item.to}
            params={item.params}
            onClick={onClose}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
          >
            <Icon className="h-[18px] w-[18px] shrink-0" />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <aside
      className={cn(
        "fixed inset-y-0 start-0 z-50 flex w-[272px] flex-col overflow-hidden border-e border-border bg-card transition-transform duration-300 lg:static lg:z-auto lg:!translate-x-0",
        open
          ? "translate-x-0 pointer-events-auto"
          : "-translate-x-full rtl:translate-x-full pointer-events-none lg:pointer-events-auto"
      )}
    >
      <div className="flex items-center justify-between gap-2 px-5 pb-4 pt-5">
        <Link to="/dashboard" onClick={onClose} className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <HeartPulse className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-[15px] font-semibold leading-tight">{t("appName")}</span>
            <span className="block truncate text-[11px] text-muted-foreground">{t("tagline")}</span>
          </span>
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {renderGroup(primary)}
        <div>
          <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {t("category")}
          </p>
          {renderGroup(categories)}
        </div>
        {renderGroup(secondary)}
        <div className="border-t border-border pt-4">{renderGroup(account)}</div>
      </div>

      <div className="mx-3 mb-3 rounded-xl bg-accent/60 p-3">
        <p className="text-[11px] font-medium leading-relaxed text-accent-foreground">{t("securityNote")}</p>
      </div>
    </aside>
  );
}