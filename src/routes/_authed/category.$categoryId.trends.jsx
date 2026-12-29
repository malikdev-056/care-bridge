import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp } from "lucide-react";
import { getCategory } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { useProfileData } from "@/hooks/useProfileData";
import TrendChart from "@/components/charts/TrendChart";
import EmptyState from "@/components/common/EmptyState";
import StatusBadge from "@/components/common/StatusBadge";
import { formatDate } from "@/lib/format";
import { statusFor } from "@/config/categories";

export const Route = createFileRoute("/_authed/category/$categoryId/trends")({
  component: CategoryTrends,
});

const RANGES = [
  { key: "1", label: "1M", months: 1 },
  { key: "3", label: "3M", months: 3 },
  { key: "6", label: "6M", months: 6 },
  { key: "12", label: "12M", months: 12 },
];

function CategoryTrends() {
  const { categoryId } = Route.useParams();
  const category = getCategory(categoryId);
  const { t, language } = useApp();
  const { reports, vitals } = useProfileData(categoryId);
  const [markerKey, setMarkerKey] = useState(category?.markers[0]?.key);
  const [range, setRange] = useState("12");

  if (!category) return null;

  const marker = category.markers.find((m) => m.key === markerKey) || category.markers[0];
  const months = Number(range);
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - months);

  const points = reports
    .filter((r) => new Date(r.date) >= cutoff)
    .map((r) => {
      const value = r.values.find((v) => v.key === marker.key);
      return value
        ? {
            date: r.date,
            label: new Date(r.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
            value: value.value,
            status: value.status,
          }
        : null;
    })
    .filter(Boolean)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const latest = points[points.length - 1];
  const previous = points[points.length - 2];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-base font-semibold">{t("trendsAndComparison")}</h2>
          <p className="text-[11.5px] text-muted-foreground">{t(category.id)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={marker.key}
            onChange={(e) => setMarkerKey(e.target.value)}
            aria-label={t("marker")}
            className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11.5px]"
          >
            {category.markers.map((m) => (
              <option key={m.key} value={m.key}>
                {language === "ur" ? m.nameUr : m.name} ({m.unit})
              </option>
            ))}
          </select>
          <div className="flex gap-1 rounded-lg border border-border bg-card p-0.5">
            {RANGES.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setRange(r.key)}
                aria-pressed={range === r.key}
                className={`rounded-md px-2 py-1 text-[11px] font-medium ${
                  range === r.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        {points.length >= 2 ? (
          <TrendChart
            data={points}
            unit={marker.unit}
            height={280}
            series={[{ key: "value", name: `${language === "ur" ? marker.nameUr : marker.name} (${marker.unit})`, color: category.tone.bar }]}
          />
        ) : (
          <EmptyState icon={TrendingUp} title={t("noDataYet")} description={t("moreReadings")} />
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{t("latestReading")}</p>
          {latest ? (
            <>
              <p className="mt-1 font-heading text-xl font-semibold">
                {latest.value} <span className="text-[11px] font-normal text-muted-foreground">{marker.unit}</span>
              </p>
              <p className="text-[11px] text-muted-foreground">{formatDate(latest.date)}</p>
              <div className="mt-2">
                <StatusBadge status={latest.status} />
              </div>
            </>
          ) : (
            <p className="mt-2 text-xs text-muted-foreground">{t("noDataYet")}</p>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{t("comparedTo")}</p>
          {latest && previous ? (
            <>
              <p className="mt-1 font-heading text-xl font-semibold">
                {latest.value > previous.value ? "+" : ""}
                {(latest.value - previous.value).toFixed(1)}{" "}
                <span className="text-[11px] font-normal text-muted-foreground">{marker.unit}</span>
              </p>
              <p className="text-[11px] text-muted-foreground">
                {formatDate(previous.date)} → {formatDate(latest.date)}
              </p>
              <p className="mt-2 text-[10.5px] text-muted-foreground">
                Reference {marker.ref} · a change is not a diagnosis; discuss it with your doctor.
              </p>
            </>
          ) : (
            <p className="mt-2 text-xs text-muted-foreground">{t("moreReadings")}</p>
          )}
        </div>
      </div>

      {categoryId === "heart" && vitals.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="mb-2 font-heading text-sm font-semibold">{t("heartReadings")}</p>
          <TrendChart
            data={[...vitals]
              .slice(0, 12)
              .reverse()
              .map((v) => ({
                label: new Date(v.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
                systolic: v.systolic,
                diastolic: v.diastolic,
                heartRate: v.heartRate,
              }))}
            height={240}
            series={[
              { key: "systolic", name: `${t("systolic")} (mmHg)`, color: "hsl(var(--chart-1))" },
              { key: "diastolic", name: `${t("diastolic")} (mmHg)`, color: "hsl(var(--chart-2))" },
              { key: "heartRate", name: `${t("heartRate")} (bpm)`, color: "hsl(var(--chart-3))" },
            ]}
          />
        </div>
      )}
    </div>
  );
}