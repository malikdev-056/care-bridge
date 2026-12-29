import { Link } from "@tanstack/react-router";
import { Upload, HeartPulse, History, Stethoscope } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function QuickActions() {
  const { t } = useApp();
  const actions = [
    { to: "/category/$categoryId/upload", params: { categoryId: "blood" }, label: t("uploadReport"), icon: Upload },
    { to: "/vitals", label: t("addReading"), icon: HeartPulse },
    { to: "/reports", label: t("reportHistory"), icon: History },
    { to: "/doctor-summary", label: t("doctorSummary"), icon: Stethoscope },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {actions.map(({ to, params, label, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          params={params}
          className="flex flex-col gap-2 rounded-xl border border-border bg-card p-3 text-start transition-colors hover:border-primary/40 hover:bg-accent/40"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-4 w-4" />
          </span>
          <span className="text-[12px] font-medium leading-snug">{label}</span>
        </Link>
      ))}
    </div>
  );
}