import { createFileRoute } from "@tanstack/react-router";
import { Download, Stethoscope } from "lucide-react";
import { jsPDF } from "jspdf";
import { CATEGORIES } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { useProfileData } from "@/hooks/useProfileData";
import { formatDate, longDate } from "@/lib/format";
import { bpStatus } from "@/lib/vitals";
import StatusBadge from "@/components/common/StatusBadge";
import TrendChart from "@/components/charts/TrendChart";
import PageHeader from "@/components/common/PageHeader";
import Disclaimer from "@/components/common/Disclaimer";

export const Route = createFileRoute("/_authed/doctor-summary")({
  component: DoctorSummary,
});

function DoctorSummary() {
  const { t, language, activeProfile } = useApp();
  const { reports, vitals } = useProfileData();

  const latestByCategory = CATEGORIES.map((category) => ({
    category,
    report: reports.find((r) => r.categoryId === category.id),
  })).filter((entry) => entry.report);

  const latestVital = vitals[0];

  const chartData = [...vitals]
    .slice(0, 12)
    .reverse()
    .map((v) => ({
      label: new Date(v.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
      systolic: v.systolic,
      diastolic: v.diastolic,
      heartRate: v.heartRate,
    }));

  const download = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const margin = 44;
    let y = 56;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.text("CareBridge AI — Doctor Summary (DEMO)", margin, y);
    y += 18;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(120);
    doc.text(`Generated ${new Date().toLocaleString("en-GB")} · Synthetic demo data — not a real medical record`, margin, y);
    doc.setTextColor(20);
    y += 26;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.text("Profile", margin, y);
    y += 15;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.text(`${activeProfile?.name || "—"} · ${activeProfile?.relation || ""} · ${activeProfile?.sex || ""} · ${activeProfile?.age || "—"} years`, margin, y);
    y += 24;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.text("Latest reports by category", margin, y);
    y += 16;
    doc.setFontSize(10);
    latestByCategory.forEach(({ category, report }) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${category.name} — ${report.title}`, margin, y);
      y += 13;
      doc.setFont("helvetica", "normal");
      const line = report.values.map((v) => `${v.name} ${v.value} ${v.unit} (${v.status})`).join(", ");
      const wrapped = doc.splitTextToSize(`${formatDate(report.date)} · ${line}`, 500);
      doc.text(wrapped, margin + 8, y);
      y += wrapped.length * 12 + 8;
      if (y > 700) {
        doc.addPage();
        y = 56;
      }
    });

    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.text("Blood pressure & heart rate", margin, y);
    y += 16;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    if (latestVital) {
      doc.text(
        `Latest ${latestVital.systolic}/${latestVital.diastolic} mmHg, ${latestVital.heartRate} bpm (${formatDate(latestVital.date)}) — user-entered`,
        margin,
        y
      );
      y += 14;
      const avgS = Math.round(vitals.reduce((sum, v) => sum + v.systolic, 0) / vitals.length);
      const avgD = Math.round(vitals.reduce((sum, v) => sum + v.diastolic, 0) / vitals.length);
      const avgHr = Math.round(vitals.reduce((sum, v) => sum + v.heartRate, 0) / vitals.length);
      doc.text(`Average across ${vitals.length} readings: ${avgS}/${avgD} mmHg, ${avgHr} bpm`, margin, y);
      y += 14;
    } else {
      doc.text("No readings recorded.", margin, y);
      y += 14;
    }

    y += 12;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.text("Notes", margin, y);
    y += 15;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const notes = doc.splitTextToSize(
      "All values in this summary come from clearly-labelled synthetic demo fixtures and user-entered readings. Reference ranges vary by laboratory, age and sex. Please review the original reports before drawing conclusions.",
      500
    );
    doc.text(notes, margin, y);
    y += notes.length * 12 + 18;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(150, 90, 0);
    const disclaimer = doc.splitTextToSize(
      "This is not a diagnosis. This information is for educational purposes and does not replace advice from a qualified healthcare professional.",
      500
    );
    doc.text(disclaimer, margin, y);

    doc.save(`carebridge-demo-${(activeProfile?.name || "profile").replace(/\s+/g, "-").toLowerCase()}.pdf`);
  };

  if (!activeProfile) {
    return <p className="text-sm text-muted-foreground">{t("profileRequired")}</p>;
  }

  return (
    <div>
      <PageHeader
        eyebrow={t("activeProfile")}
        title={t("doctorSummary")}
        description={`${t("summaryFor")} ${activeProfile.name} · ${longDate(new Date())}`}
        icon={Stethoscope}
        actions={
          <button
            type="button"
            onClick={download}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground"
          >
            <Download className="h-3.5 w-3.5" /> {t("samplePdf")}
          </button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <section className="rounded-2xl border border-border bg-card p-4">
            <h2 className="font-heading text-sm font-semibold">{t("profile")}</h2>
            <dl className="mt-2 grid gap-2 text-[12px] sm:grid-cols-2">
              <div className="flex justify-between gap-2 border-b border-border pb-1.5">
                <dt className="text-muted-foreground">{t("name")}</dt>
                <dd className="font-medium">{activeProfile.name}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-border pb-1.5">
                <dt className="text-muted-foreground">{t("relation")}</dt>
                <dd className="font-medium">{activeProfile.relation}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-border pb-1.5">
                <dt className="text-muted-foreground">{t("age")}</dt>
                <dd className="font-medium">{activeProfile.age}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-border pb-1.5">
                <dt className="text-muted-foreground">{t("sex")}</dt>
                <dd className="font-medium">{activeProfile.sex === "male" ? t("male") : t("female")}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-border bg-card p-4">
            <h2 className="mb-3 font-heading text-sm font-semibold">{t("recentReports")}</h2>
            {latestByCategory.length === 0 ? (
              <p className="text-xs text-muted-foreground">{t("noReports")}</p>
            ) : (
              <ul className="space-y-3">
                {latestByCategory.map(({ category, report }) => (
                  <li key={category.id} className="rounded-xl border border-border bg-background/50 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[12.5px] font-semibold">
                        {t(category.id)} · {report.title}
                      </p>
                      <StatusBadge status={report.status} />
                    </div>
                    <p className="text-[10.5px] text-muted-foreground">{formatDate(report.date)}</p>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground">
                      {report.values
                        .map((v) => `${language === "ur" ? v.nameUr : v.name} ${v.value} ${v.unit} (${t(v.status)})`)
                        .join(" · ")}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-2xl border border-border bg-card p-4">
            <h2 className="mb-2 font-heading text-sm font-semibold">{t("healthTrends")}</h2>
            {chartData.length >= 2 ? (
              <TrendChart
                data={chartData}
                height={240}
                series={[
                  { key: "systolic", name: `${t("systolic")} (mmHg)`, color: "hsl(var(--chart-1))" },
                  { key: "diastolic", name: `${t("diastolic")} (mmHg)`, color: "hsl(var(--chart-2))" },
                ]}
              />
            ) : (
              <p className="text-xs text-muted-foreground">{t("moreReadings")}</p>
            )}
          </section>
        </div>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-border bg-card p-4">
            <h2 className="font-heading text-sm font-semibold">{t("bloodPressure")}</h2>
            {latestVital ? (
              <div className="mt-2 space-y-2 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t("latestReading")}</span>
                  <span className="font-medium">
                    {latestVital.systolic}/{latestVital.diastolic} mmHg
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t("heartRate")}</span>
                  <span className="font-medium">{latestVital.heartRate} bpm</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t("status")}</span>
                  <StatusBadge status={bpStatus(latestVital.systolic, latestVital.diastolic)} />
                </div>
                <p className="text-[10.5px] text-muted-foreground">
                  {vitals.length} user-entered readings · not laboratory results.
                </p>
              </div>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">{t("noReadings")}</p>
            )}
          </section>

          <section className="rounded-2xl border border-border bg-card p-4">
            <h2 className="font-heading text-sm font-semibold">{t("notes")}</h2>
            <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground">
              Every value in this summary is synthetic demo data or a user-entered reading. Reference ranges vary
              by laboratory, age and sex — review the original reports before drawing conclusions.
            </p>
          </section>

          <Disclaimer />
        </aside>
      </div>
    </div>
  );
}