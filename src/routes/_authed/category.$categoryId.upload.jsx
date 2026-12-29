import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Upload, X, FileCheck2, Loader2, ArrowLeft } from "lucide-react";
import { getCategory } from "@/config/categories";
import { useApp } from "@/context/AppContext";
import { reportService } from "@/services/reportService";
import ValuesTable from "@/components/reports/ValuesTable";
import Disclaimer from "@/components/common/Disclaimer";
import { toast } from "sonner";

export const Route = createFileRoute("/_authed/category/$categoryId/upload")({
  component: UploadReport,
});

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ["application/pdf", "image/png", "image/jpeg", "image/jpg"];

function UploadReport() {
  const { categoryId } = Route.useParams();
  const category = getCategory(categoryId);
  const { t, userId, activeProfile, bump } = useApp();
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [stage, setStage] = useState("select");
  const [progress, setProgress] = useState(0);
  const [draft, setDraft] = useState(null);
  const timer = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  if (!category) return null;

  const pick = (selected) => {
    setError("");
    if (!selected) return;
    const okType = ALLOWED.includes(selected.type) || /\.(pdf|png|jpe?g)$/i.test(selected.name);
    if (!okType) {
      setError("Only PDF, PNG and JPG files are supported.");
      return;
    }
    if (selected.size > MAX_BYTES) {
      setError("This file is larger than 5 MB. Choose a smaller file.");
      return;
    }
    setFile(selected);
    setDraft(null);
    setStage("select");
    setProgress(0);
  };

  const start = () => {
    if (!file || !activeProfile) return;
    setStage("uploading");
    setProgress(0);
    let p = 0;
    timer.current = setInterval(() => {
      p += Math.random() * 16 + 9;
      if (p >= 100) {
        clearInterval(timer.current);
        setProgress(100);
        setStage("processing");
        setTimeout(() => {
          setDraft(reportService.createPending(userId, { profileId: activeProfile.id, categoryId, fileName: file.name }));
          setStage("review");
        }, 1400);
      } else {
        setProgress(Math.round(p));
      }
    }, 260);
  };

  const save = () => {
    const saved = reportService.save(userId, draft);
    bump();
    toast.success(t("reportSaved"));
    navigate({
      to: "/category/$categoryId/analysis",
      params: { categoryId },
      search: { reportId: saved.id },
    });
  };

  const reset = () => {
    clearInterval(timer.current);
    setFile(null);
    setDraft(null);
    setStage("select");
    setProgress(0);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-heading text-base font-semibold">{t("uploadNewReport")}</h2>
          <p className="text-[11.5px] text-muted-foreground">
            {t(category.id)} · {t("uploadHint")}
          </p>
        </div>
        <span className="rounded-full bg-muted px-2.5 py-1 text-[10.5px] font-medium text-muted-foreground">
          {t("uploadStep")} {stage === "review" ? 2 : 1} {t("ofStep")} 2
        </span>
      </div>

      {!activeProfile && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] text-amber-900">
          {t("profileRequired")}{" "}
          <Link to="/profiles" className="font-semibold underline">
            {t("addFirstProfile")}
          </Link>
        </div>
      )}

      {stage === "select" || stage === "uploading" ? (
        <div className="rounded-2xl border border-border bg-card p-5">
          <label
            htmlFor="report-file"
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background/60 px-4 py-10 text-center transition-colors hover:border-primary/50 hover:bg-accent/20"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary">
              <Upload className="h-5 w-5" />
            </span>
            <span className="mt-3 text-[13px] font-medium">{file ? file.name : t("chooseFile")}</span>
            <span className="mt-1 text-[11px] text-muted-foreground">{t("uploadHint")}</span>
            <input
              ref={inputRef}
              id="report-file"
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
              className="sr-only"
              onChange={(e) => pick(e.target.files?.[0])}
            />
          </label>

          {error && <p className="mt-2 text-[11.5px] font-medium text-destructive">{error}</p>}

          {file && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background/60 px-3 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-[12px] font-medium">{file.name}</p>
                <p className="text-[10.5px] text-muted-foreground">
                  {(file.size / 1024 / 1024).toFixed(2)} MB · {file.type || "file"}
                </p>
              </div>
              {stage === "select" && (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-[11px] text-muted-foreground hover:bg-muted"
                >
                  <X className="h-3 w-3" /> {t("removeFile")}
                </button>
              )}
            </div>
          )}

          {stage === "uploading" ? (
            <div className="mt-4">
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">{progress}% · {t("processing")}</p>
            </div>
          ) : (
            <button
              type="button"
              onClick={start}
              disabled={!file || !activeProfile}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Upload className="h-4 w-4" /> {t("uploadReport")}
            </button>
          )}

          <p className="mt-4 rounded-xl bg-muted/60 px-3 py-2 text-[10.5px] leading-relaxed text-muted-foreground">
            Demo mode: the uploaded file is not read, stored or sent anywhere. Extracted values come from a
            clearly-labelled synthetic fixture so the workflow can be reviewed before the backend is connected.
          </p>
        </div>
      ) : stage === "processing" ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-16 text-center">
          <Loader2 className="h-7 w-7 animate-spin text-primary" />
          <p className="mt-3 font-heading text-sm font-semibold">{t("processing")}</p>
          <p className="mt-1 max-w-sm text-[11.5px] leading-relaxed text-muted-foreground">
            Simulating extraction and status checks locally. No OCR or AI model is running in demo mode.
          </p>
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
          <div className="flex items-start gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
              <FileCheck2 className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-heading text-sm font-semibold">{t("reviewReport")}</h3>
              <p className="text-[11px] text-muted-foreground">
                {draft.fileName} · {draft.title} · {t("demoData")}
              </p>
            </div>
          </div>

          <ValuesTable values={draft.values} />

          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3">
            <p className="text-[11px] font-semibold text-amber-900">{t("warnings")}</p>
            <ul className="mt-1 list-disc space-y-1 ps-4 text-[11px] leading-relaxed text-amber-900">
              {draft.warnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={save}
              className="rounded-xl bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-primary-foreground"
            >
              {t("saveReport")}
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border px-4 py-2.5 text-[12.5px] font-medium hover:bg-muted"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("chooseFile")}
            </button>
          </div>
          <Disclaimer />
        </div>
      )}
    </div>
  );
}