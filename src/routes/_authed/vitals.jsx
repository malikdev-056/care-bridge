import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { HeartPulse, Plus, Trash2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useProfileData } from "@/hooks/useProfileData";
import { vitalsService } from "@/services/vitalsService";
import { bpStatus, BP_ADVICE } from "@/lib/vitals";
import { formatDateTime, toLocalInputValue } from "@/lib/format";
import StatusBadge from "@/components/common/StatusBadge";
import TrendChart from "@/components/charts/TrendChart";
import PageHeader from "@/components/common/PageHeader";
import Disclaimer from "@/components/common/Disclaimer";
import EmptyState from "@/components/common/EmptyState";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { toast } from "sonner";

export const Route = createFileRoute("/_authed/vitals")({
  component: VitalsPage,
});

const initialForm = () => ({
  systolic: "",
  diastolic: "",
  heartRate: "",
  date: toLocalInputValue(),
  note: "",
});

function VitalsPage() {
  const { t, language, userId, activeProfile, bump } = useApp();
  const { vitals } = useProfileData("heart");
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [pendingDelete, setPendingDelete] = useState(null);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    const s = Number(form.systolic);
    const d = Number(form.diastolic);
    const hr = Number(form.heartRate);
    if (!form.systolic) next.systolic = "Systolic is required.";
    else if (s < 60 || s > 260) next.systolic = "Enter a value between 60 and 260 mmHg.";
    if (!form.diastolic) next.diastolic = "Diastolic is required.";
    else if (d < 40 || d > 160) next.diastolic = "Enter a value between 40 and 160 mmHg.";
    if (!form.heartRate) next.heartRate = "Heart rate is required.";
    else if (hr < 30 || hr > 220) next.heartRate = "Enter a value between 30 and 220 bpm.";
    if (!form.date) next.date = "Date and time are required.";
    if (!next.systolic && !next.diastolic && s <= d) next.systolic = "Systolic should be higher than diastolic.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const save = (e) => {
    e.preventDefault();
    if (!activeProfile || !validate()) return;
    vitalsService.create(userId, {
      profileId: activeProfile.id,
      systolic: form.systolic,
      diastolic: form.diastolic,
      heartRate: form.heartRate,
      date: new Date(form.date).toISOString(),
      note: form.note.trim(),
    });
    bump();
    setForm(initialForm());
    toast.success(t("readingSaved"));
  };

  const remove = () => {
    if (pendingDelete) {
      vitalsService.remove(userId, pendingDelete.id);
      bump();
    }
    setPendingDelete(null);
  };

  const latest = vitals[0];
  const latestStatus = latest ? bpStatus(latest.systolic, latest.diastolic) : null;

  const chartData = [...vitals]
    .slice(0, 14)
    .reverse()
    .map((v) => ({
      label: new Date(v.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
      systolic: v.systolic,
      diastolic: v.diastolic,
      heartRate: v.heartRate,
    }));

  return (
    <div>
      <PageHeader
        eyebrow={t("activeProfile")}
        title={t("heartReadings")}
        description={`${activeProfile?.name || "—"} · ${t("vitalType")}`}
        icon={HeartPulse}
      />

      <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
        <form onSubmit={save} className="h-fit rounded-2xl border border-border bg-card p-4">
          <h2 className="mb-3 font-heading text-sm font-semibold">{t("enterReading")}</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { key: "systolic", label: t("systolic"), placeholder: "120" },
              { key: "diastolic", label: t("diastolic"), placeholder: "80" },
            ].map((field) => (
              <div key={field.key}>
                <label htmlFor={field.key} className="mb-1 block text-[11px] font-medium">
                  {field.label} <span className="text-muted-foreground">mmHg</span>
                </label>
                <input
                  id={field.key}
                  inputMode="numeric"
                  value={form[field.key]}
                  onChange={(e) => update(field.key, e.target.value.replace(/[^\d]/g, ""))}
                  placeholder={field.placeholder}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
                />
                {errors[field.key] && <p className="mt-1 text-[10px] text-destructive">{errors[field.key]}</p>}
              </div>
            ))}
          </div>

          <div className="mt-3">
            <label htmlFor="heartRate" className="mb-1 block text-[11px] font-medium">
              {t("heartRate")} <span className="text-muted-foreground">bpm</span>
            </label>
            <input
              id="heartRate"
              inputMode="numeric"
              value={form.heartRate}
              onChange={(e) => update("heartRate", e.target.value.replace(/[^\d]/g, ""))}
              placeholder="76"
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
            />
            {errors.heartRate && <p className="mt-1 text-[10px] text-destructive">{errors.heartRate}</p>}
          </div>

          <div className="mt-3">
            <label htmlFor="date" className="mb-1 block text-[11px] font-medium">
              {t("dateTime")}
            </label>
            <input
              id="date"
              type="datetime-local"
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
            />
            {errors.date && <p className="mt-1 text-[10px] text-destructive">{errors.date}</p>}
          </div>

          <div className="mt-3">
            <label htmlFor="note" className="mb-1 block text-[11px] font-medium">
              {t("notes")} <span className="text-muted-foreground">(optional)</span>
            </label>
            <textarea
              id="note"
              rows={2}
              value={form.note}
              onChange={(e) => update("note", e.target.value)}
              className="w-full resize-none rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            disabled={!activeProfile}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-primary-foreground disabled:opacity-50"
          >
            <Plus className="h-4 w-4" /> {t("addReading")}
          </button>
          <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
            Readings are user-entered and are not laboratory reports.
          </p>
        </form>

        <div className="space-y-4">
          {latest && (
            <div className="rounded-2xl border border-border bg-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[10.5px] uppercase tracking-wide text-muted-foreground">{t("latestReading")}</p>
                  <p className="font-heading text-2xl font-semibold">
                    {latest.systolic}/{latest.diastolic}
                    <span className="ms-1.5 text-[11px] font-normal text-muted-foreground">mmHg</span>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-end">
                    <p className="text-[10.5px] uppercase tracking-wide text-muted-foreground">{t("heartRate")}</p>
                    <p className="font-heading text-lg font-semibold">
                      {latest.heartRate}
                      <span className="ms-1 text-[10px] font-normal text-muted-foreground">bpm</span>
                    </p>
                  </div>
                  <StatusBadge status={latestStatus} />
                </div>
              </div>
              <p className="mt-2 rounded-xl bg-accent/50 px-3 py-2 text-[11.5px] leading-relaxed text-accent-foreground">
                {BP_ADVICE[latestStatus][language === "ur" ? "ur" : "en"]}
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="mb-2 font-heading text-sm font-semibold">{t("bloodPressure")} · {t("heartRate")}</p>
            {chartData.length >= 2 ? (
              <TrendChart
                data={chartData}
                height={260}
                series={[
                  { key: "systolic", name: `${t("systolic")} (mmHg)`, color: "hsl(var(--chart-1))" },
                  { key: "diastolic", name: `${t("diastolic")} (mmHg)`, color: "hsl(var(--chart-2))" },
                  { key: "heartRate", name: `${t("heartRate")} (bpm)`, color: "hsl(var(--chart-3))" },
                ]}
              />
            ) : (
              <EmptyState icon={HeartPulse} title={t("noReadings")} description={t("moreReadings")} />
            )}
          </div>

          <div className="rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="font-heading text-sm font-semibold">
                {t("records")} <span className="text-muted-foreground">({vitals.length})</span>
              </p>
            </div>
            {vitals.length === 0 ? (
              <p className="px-4 pb-4 text-xs text-muted-foreground">{t("noReadings")}</p>
            ) : (
              <div className="max-h-[360px] overflow-y-auto border-t border-border">
                <ul className="divide-y divide-border">
                  {vitals.map((reading) => (
                    <li key={reading.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-medium">
                          {reading.systolic}/{reading.diastolic} mmHg · {reading.heartRate} bpm
                        </p>
                        <p className="text-[10.5px] text-muted-foreground">
                          {formatDateTime(reading.date)} · {t("vitalType")}
                        </p>
                        {reading.note && <p className="mt-0.5 truncate text-[10.5px] text-muted-foreground">{reading.note}</p>}
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <StatusBadge status={bpStatus(reading.systolic, reading.diastolic)} />
                        <button
                          type="button"
                          onClick={() => setPendingDelete(reading)}
                          aria-label="Delete reading"
                          className="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Disclaimer />
      </div>

      <ConfirmDialog
        open={!!pendingDelete}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title={t("delete")}
        description={t("deleteConfirm")}
        confirmLabel={t("delete")}
        onConfirm={remove}
        destructive
      />
    </div>
  );
}