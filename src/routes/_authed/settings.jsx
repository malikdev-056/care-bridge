import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Settings as SettingsIcon, RotateCcw, LogOut, Users, Globe } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/lib/AuthContext";
import PageHeader from "@/components/common/PageHeader";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { toast } from "sonner";

export const Route = createFileRoute("/_authed/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { t, language, setLanguage, resetDemo, activeProfile } = useApp();
  const { user, logout } = useAuth();
  const [confirmReset, setConfirmReset] = useState(false);

  const reset = () => {
    resetDemo();
    setConfirmReset(false);
    toast.success("Demo data restored");
  };

  return (
    <div>
      <PageHeader
        eyebrow={t("signedInAs")}
        title={t("settings")}
        description={user?.email || ""}
        icon={SettingsIcon}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary" />
            <h2 className="font-heading text-sm font-semibold">{t("language")}</h2>
          </div>
          <p className="mt-1 text-[11.5px] text-muted-foreground">
            Urdu switches the interface to a right-to-left layout with Nastaliq typography.
          </p>
          <div className="mt-3 flex gap-2">
            {[
              { value: "en", label: "English" },
              { value: "ur", label: "اردو" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setLanguage(option.value)}
                aria-pressed={language === option.value}
                className={`rounded-xl border px-3.5 py-2 text-[12px] font-medium ${
                  language === option.value
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:bg-muted"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            <h2 className="font-heading text-sm font-semibold">{t("profiles")}</h2>
          </div>
          <p className="mt-1 text-[11.5px] text-muted-foreground">
            {t("activeProfile")}: {activeProfile?.name || "—"}
          </p>
          <Link
            to="/profiles"
            className="mt-3 inline-flex rounded-xl border border-border px-3.5 py-2 text-[12px] font-medium hover:bg-muted"
          >
            {t("manageProfiles")}
          </Link>
        </section>

        <section className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4 text-primary" />
            <h2 className="font-heading text-sm font-semibold">{t("dataControls")}</h2>
          </div>
          <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">{t("resetDemoHint")}</p>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="mt-3 inline-flex items-center gap-2 rounded-xl border border-destructive/30 px-3.5 py-2 text-[12px] font-medium text-destructive hover:bg-destructive/10"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t("resetDemo")}
          </button>
        </section>

        <section className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-2">
            <LogOut className="h-4 w-4 text-primary" />
            <h2 className="font-heading text-sm font-semibold">{t("signOut")}</h2>
          </div>
          <p className="mt-1 text-[11.5px] text-muted-foreground">
            Signing out keeps this browser's demo data. {t("securityNote")}
          </p>
          <button
            type="button"
            onClick={() => logout()}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground"
          >
            <LogOut className="h-3.5 w-3.5" /> {t("signOut")}
          </button>
        </section>
      </div>

      <p className="mt-4 text-[10.5px] leading-relaxed text-muted-foreground">
        Signed in as {user?.email}. CareBridge AI stores demo records in this browser only; no backend requests are
        made in this prototype.
      </p>

      <ConfirmDialog
        open={confirmReset}
        onOpenChange={setConfirmReset}
        title={t("resetDemo")}
        description={t("resetConfirm")}
        confirmLabel={t("resetDemo")}
        onConfirm={reset}
        destructive
      />
    </div>
  );
}