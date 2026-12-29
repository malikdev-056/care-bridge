import { Link } from "@tanstack/react-router";
import { Stethoscope, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function DoctorSummaryPreview({ profile, reports, vitals }) {
  const { t } = useApp();
  const latest = reports[0];
  const latestVital = vitals[0];

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
          <Stethoscope className="h-4 w-4" />
        </span>
        <p className="font-heading text-sm font-semibold">{t("doctorSummary")}</p>
      </div>
      <dl className="mt-3 space-y-2 text-[11.5px]">
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">{t("profile")}</dt>
          <dd className="truncate font-medium">{profile?.name || "—"}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">{t("reports")}</dt>
          <dd className="font-medium">{reports.length}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">{t("latestReading")}</dt>
          <dd className="font-medium">
            {latestVital ? `${latestVital.systolic}/${latestVital.diastolic} mmHg` : "—"}
          </dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">{t("newReport")}</dt>
          <dd className="truncate font-medium">{latest?.title || "—"}</dd>
        </div>
      </dl>
      <Link
        to="/doctor-summary"
        className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[11.5px] font-medium text-primary hover:underline"
      >
        {t("viewDetails")} <ArrowRight className="h-3 w-3 rtl:rotate-180" />
      </Link>
    </div>
  );
}