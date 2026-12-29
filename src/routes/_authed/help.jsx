import { createFileRoute } from "@tanstack/react-router";
import { HelpCircle, Upload, LayoutGrid, ShieldAlert, MessageCircleQuestion } from "lucide-react";
import { useApp } from "@/context/AppContext";
import PageHeader from "@/components/common/PageHeader";
import Disclaimer from "@/components/common/Disclaimer";

export const Route = createFileRoute("/_authed/help")({
  component: HelpPage,
});

const FAQS = [
  {
    q: "Does CareBridge AI diagnose conditions?",
    a: "No. It explains what a report value means in educational language and tracks readings over time. It never diagnoses, prescribes or suggests dosages.",
  },
  {
    q: "Where does the demo data come from?",
    a: "All reports, readings and assistant replies are synthetic fixtures generated in this browser. No real patient information is used or stored.",
  },
  {
    q: "Why do reference ranges differ from my report?",
    a: "Ranges vary by laboratory, age, sex and method. Always compare with the range printed on your own report.",
  },
  {
    q: "What happens to uploaded files?",
    a: "In this prototype the file is validated in the browser and never uploaded, stored or sent anywhere. The extracted values are demo fixtures.",
  },
  {
    q: "Can I use it for a family member?",
    a: "Yes. Add a family profile and switch between profiles in the header. Reports, readings, trends and chats stay separate per profile.",
  },
];

function HelpPage() {
  const { t } = useApp();

  const sections = [
    { icon: Upload, title: t("helpUploadTitle"), body: t("helpUploadBody") },
    { icon: LayoutGrid, title: t("helpCategoryTitle"), body: t("helpCategoryBody") },
    { icon: ShieldAlert, title: t("helpLimitsTitle"), body: t("helpLimitsBody") },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t("appName")}
        title={t("help")}
        description={t("tagline")}
        icon={HelpCircle}
      />

      <div className="grid gap-3 md:grid-cols-3">
        {sections.map(({ icon: Icon, title, body }) => (
          <section key={title} className="rounded-2xl border border-border bg-card p-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-4 w-4" />
            </span>
            <h2 className="mt-2.5 font-heading text-sm font-semibold">{title}</h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">{body}</p>
          </section>
        ))}
      </div>

      <section className="mt-4 rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <MessageCircleQuestion className="h-4 w-4 text-primary" />
          <h2 className="font-heading text-sm font-semibold">Frequently asked</h2>
        </div>
        <dl className="mt-3 divide-y divide-border">
          {FAQS.map((item) => (
            <div key={item.q} className="py-3 first:pt-0 last:pb-0">
              <dt className="text-[12.5px] font-medium">{item.q}</dt>
              <dd className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-4 space-y-3">
        <div className="rounded-2xl border border-border bg-card p-4">
          <h2 className="font-heading text-sm font-semibold">Support</h2>
          <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
            This demo does not include a support channel yet. For urgent symptoms, contact your local emergency
            service (Rescue 1122 in Pakistan) or the nearest emergency department.
          </p>
        </div>
        <Disclaimer />
      </div>
    </div>
  );
}