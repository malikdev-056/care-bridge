import { Activity, Droplet, Droplets, FlaskConical, HeartPulse } from "lucide-react";

const CATEGORIES = [
  {
    icon: Droplet,
    name: "Blood Health",
    text: "Complete blood count, hemoglobin, white cells and platelets — what a low or high result can mean.",
  },
  {
    icon: Activity,
    name: "Diabetes Health",
    text: "HbA1c, fasting and random glucose, explained against the ranges that separate normal, prediabetes and diabetes.",
  },
  {
    icon: Droplets,
    name: "Kidney Health",
    text: "Creatinine, eGFR and urea in plain words, with what a falling filtration rate means for follow-up.",
  },
  {
    icon: FlaskConical,
    name: "Liver Health",
    text: "ALT, AST, bilirubin and albumin — which raised enzymes are worth a conversation with your doctor.",
  },
  {
    icon: HeartPulse,
    name: "Heart & Blood Pressure",
    text: "Blood pressure and pulse readings with normal ranges, plus home logging between visits.",
  },
];

export default function CategoryList() {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {CATEGORIES.map(({ icon: Icon, name, text }) => (
        <div key={name} className="rounded-2xl border border-border bg-card p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-accent-foreground">
            <Icon className="h-5 w-5" />
          </span>
          <h3 className="mt-4 font-heading text-[15px] font-semibold">{name}</h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{text}</p>
        </div>
      ))}
      <div className="flex flex-col justify-center rounded-2xl border border-dashed border-border bg-background p-5">
        <p className="font-heading text-[13px] font-semibold">Not sure which one?</p>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
          Pick the category printed on your report. Each saved report stays with the person it belongs to.
        </p>
      </div>
    </div>
  );
}