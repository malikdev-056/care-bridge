import {
  FileText,
  HeartPulse,
  Languages,
  LineChart,
  ListChecks,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Users,
} from "lucide-react";

const FEATURES = [
  {
    icon: ListChecks,
    title: "Every value explained",
    text: "Name, your result, the normal range and one line on what it means — no medical dictionary needed.",
  },
  {
    icon: Languages,
    title: "English and اردو",
    text: "Switch the whole app to Urdu at any time; the layout reads right to left and keeps the same detail.",
  },
  {
    icon: ShieldAlert,
    title: "Values that need attention",
    text: "Results outside the range are flagged, with what to raise with a doctor and what can wait.",
  },
  {
    icon: Users,
    title: "A profile per family member",
    text: "Reports, readings and chats stay separate for each person, so nothing gets mixed up.",
  },
  {
    icon: HeartPulse,
    title: "Blood pressure & pulse log",
    text: "Add a home reading in seconds and see whether it sits in the normal, raised or high band.",
  },
  {
    icon: TrendingUp,
    title: "Trends between visits",
    text: "Pick a marker and a time range to see how it moved, instead of judging one report on its own.",
  },
  {
    icon: FileText,
    title: "All your reports in one list",
    text: "Every saved report is searchable and filterable by category, with its date and values kept.",
  },
  {
    icon: Sparkles,
    title: "Ask the assistant",
    text: "Ask a question about a saved report — what a value means, what changed, what to ask your doctor.",
  },
  {
    icon: Stethoscope,
    title: "Doctor summary",
    text: "One printable page with recent values, home readings and the questions you want to ask.",
  },
  {
    icon: LineChart,
    title: "One dashboard per person",
    text: "Recent reports, the last reading and the week's snapshot on one screen, for the profile you pick.",
  },
];

export default function FeatureGrid() {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FEATURES.map(({ icon: Icon, title, text }) => (
        <div key={title} className="rounded-2xl border border-border bg-background p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </span>
          <h3 className="mt-4 font-heading text-[15px] font-semibold">{title}</h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{text}</p>
        </div>
      ))}
    </div>
  );
}