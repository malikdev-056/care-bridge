import { Link } from "@tanstack/react-router";
import { Sparkles, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function AssistantPreview() {
  const { t, language } = useApp();
  const questions = [
    {
      en: "What does a low haemoglobin value mean?",
      ur: "ہیموگلوبن کم ہونے کا کیا مطلب ہے؟",
    },
    {
      en: "How is HbA1c different from fasting glucose?",
      ur: "ایچ بی اے ون سی اور فاسٹنگ گلوکوز میں کیا فرق ہے؟",
    },
  ];

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="font-heading text-sm font-semibold">{t("aiAssistant")}</p>
          <p className="text-[11px] text-muted-foreground">{t("assistantIntro")}</p>
        </div>
      </div>
      <ul className="mt-3 space-y-2">
        {questions.map((q) => (
          <li key={q.en}>
            <Link
              to="/category/$categoryId/assistant"
              params={{ categoryId: "diabetes" }}
              className="block rounded-lg border border-border bg-background/60 px-3 py-2 text-[11.5px] leading-snug hover:border-primary/40 hover:bg-accent/40"
            >
              {language === "ur" ? q.ur : q.en}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        to="/category/$categoryId/assistant"
        params={{ categoryId: "diabetes" }}
        className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[11.5px] font-medium text-primary hover:underline"
      >
        Open assistant <ArrowRight className="h-3 w-3 rtl:rotate-180" />
      </Link>
    </div>
  );
}