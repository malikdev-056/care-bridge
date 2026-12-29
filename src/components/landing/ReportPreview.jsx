import { FileText } from "lucide-react";

const VALUES = [
  { label: "Hemoglobin", value: "11.2 g/dL", range: "12 – 16", state: "Low", tone: "low" },
  { label: "White blood cells", value: "7.4 ×10⁹/L", range: "4 – 11", state: "Normal", tone: "ok" },
  { label: "Platelets", value: "250 ×10⁹/L", range: "150 – 400", state: "Normal", tone: "ok" },
  { label: "Fasting glucose", value: "118 mg/dL", range: "70 – 99", state: "Borderline", tone: "warn" },
];

const TONES = {
  low: "bg-destructive/10 text-destructive",
  ok: "bg-primary/10 text-primary",
  warn: "bg-chart-4/15 text-[hsl(32_85%_32%)]",
};

export default function ReportPreview() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-3 -z-10 rounded-[28px] bg-primary/5 blur-xl"
      />
      <div className="rounded-3xl border border-border bg-card p-5 shadow-[0_24px_60px_-40px_hsl(var(--foreground)/0.45)] sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
          <div className="min-w-0">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Blood Health · demo report
            </p>
            <p className="mt-1 truncate font-heading text-[15px] font-semibold">Complete Blood Count</p>
            <p className="text-[11.5px] text-muted-foreground">Ayesha Khan · 22 Dec 2026</p>
          </div>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
            <FileText className="h-4 w-4" />
          </span>
        </div>

        <ul className="divide-y divide-border">
          {VALUES.map((item) => (
            <li key={item.label} className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-[12.5px] font-medium">{item.label}</p>
                <p className="text-[11px] text-muted-foreground">Ref. {item.range}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="text-[12px] font-semibold tabular-nums">{item.value}</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${TONES[item.tone]}`}>
                  {item.state}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 rounded-2xl bg-muted/70 p-4">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            In plain Urdu
          </p>
          <p className="urdu-prose mt-1.5 text-[13px] text-foreground" dir="rtl" lang="ur">
            خون میں ہیموگلوبن معمول سے کچھ کم ہے، جس سے تھکاوٹ ہو سکتی ہے۔ باقی قدریں ٹھیک ہیں — اپنے ڈاکٹر سے
            آئرن کے بارے میں ضرور بات کریں۔
          </p>
        </div>
      </div>
    </div>
  );
}