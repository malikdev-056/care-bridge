import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp } from "lucide-react";
import { CATEGORIES, getCategory } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { useProfileData } from "@/hooks/useProfileData";
import TrendChart from "@/components/charts/TrendChart";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import Disclaimer from "@/components/common/Disclaimer";

export const Route = createFileRoute("/_authed/trends")({
  component: HealthTrends,
});

const RANGES = [
  { key: "1", label: "1M", months: 1 },
  { key: "3", label: "3M", months: 3 },
  { key: "6", label: "6M", months: 6 },
  { key: "12", label: "12M", months: 12 },
];

function HealthTrends() {
  const { t, language, activeProfile } = useApp();
  const [categoryId, setCategoryId] = useState("heart");
  const [markerKey, setMarkerKey] = useState("vitals");
  const [range, setRange] = useState("12");
  const { reports, vitals } = useProfileData();

  const category = getCategory(categoryId);
  const months = Number(range);
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - months);

  const isVitals = markerKey === "vitals" && categoryId === "heart";

  const reportPoints = reports
    .filter((r) => r.categoryId === categoryId && new Date(r.date) >= cutoff)
    .map((r) => {
      const value = r.values.find((v) => v.key === markerKey);
      return value
        ? {
            date: r.date,
            label: new Date(r.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
            value: value.value,
          }
        : null;
    })
    .filter(Boolean)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const vitalPoints = [...vitals]
    .filter((v) => new Date(v.date) >= cutoff)
    .reverse()
    .map((v) => ({
      label: new Date(v.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
      systolic: v.systolic,
      diastolic: v.diastolic,
      heartRate: v.heartRate,
    }));

  const marker = category?.markers.find((m) => m.key === markerKey);

  return (
    <div>
      <PageHeader
        eyebrow={t("activeProfile")}
        title={t("healthTrends")}
        description={`${activeProfile?.name || "—"} · ${t("trendsAndComparison")}`}
        icon={TrendingUp}
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select
          value={categoryId}
          onChange={(e) => {
            const next = e.target.value;
            setCategoryId(next);
            setMarkerKey(next === "heart" ? "vitals" : getCategory(next).markers[0].key);
          }}
          aria-label={t("category")}
          className="rounded-xl border border-border bg-card px-2.5 py-2 text-[12px]"
        >
          {CATEGORIES.map((item) => (
            <option key={item.id} value={item.id}>
              {t(item.id)}
            </option>
          ))}
        </select>

        <select
          value={markerKey}
          onChange={(e) => setMarkerKey(e.target.value)}
          aria-label={t("marker")}
          className="rounded-xl border border-border bg-card px-2.5 py-2 text-[12px]"
        >
          {categoryId === "heart" && <option value="vitals">{t("bloodPressure")} / {t("heartRate")}</option>}
          {category?.markers.map((m) => (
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
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                range === r.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        {isVitals ? (
          vitalPoints.length >= 2 ? (
            <TrendChart
              data={vitalPoints}
              height={320}
              series={[
                { key: "systolic", name: `${t("systolic")} (mmHg)`, color: "hsl(var(--chart-1))" },
                { key: "diastolic", name: `${t("diastolic")} (mmHg)`, color: "hsl(var(--chart-2))" },
                { key: "heartRate", name: `${t("heartRate")} (bpm)`, color: "hsl(var(--chart-3))" },
              ]}
            />
          ) : (
            <EmptyState icon={TrendingUp} title={t("noDataYet")} description={t("moreReadings")} />
          )
        ) : reportPoints.length >= 2 ? (
          <TrendChart
            data={reportPoints}
            unit={marker?.unit || ""}
            height={320}
            series={[{ key: "value", name: `${language === "ur" ? marker?.nameUr : marker?.name} (${marker?.unit})`, color: category.tone.bar }]}
          />
        ) : (
          <EmptyState icon={TrendingUp} title={t("noDataYet")} description={t("moreReadings")} />
        )}
      </div>

      <div className="mt-4">
        <Disclaimer />
      </div>
    </div>
  );
}