import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Users, Pencil, Trash2, Plus, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { profileService } from "@/services/profileService";
import PageHeader from "@/components/common/PageHeader";
import ProfileDialog from "@/components/profiles/ProfileDialog";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/_authed/profiles")({
  component: ProfilesPage,
});

function ProfilesPage() {
  const { t, language, userId, profiles, activeProfile, setActiveProfile, bump } = useApp();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  useEffect(() => {
    setEditing(null);
  }, [dialogOpen]);

  const remove = () => {
    if (pendingDelete) {
      const remaining = profileService.remove(userId, pendingDelete.id);
      if (activeProfile?.id === pendingDelete.id && remaining[0]) setActiveProfile(remaining[0].id);
      bump();
    }
    setPendingDelete(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow={t("activeProfile")}
        title={t("profiles")}
        description="Each profile keeps its own reports, readings, trends and assistant chats."
        icon={Users}
        actions={
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setDialogOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground"
          >
            <Plus className="h-3.5 w-3.5" /> {t("addProfile")}
          </button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {profiles.map((profile) => {
          const isActive = profile.id === activeProfile?.id;
          return (
            <article
              key={profile.id}
              className={`rounded-2xl border bg-card p-4 ${isActive ? "border-primary/50 ring-1 ring-primary/20" : "border-border"}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-[12px] font-semibold text-accent-foreground">
                    {profile.name.split(" ").slice(0, 2).map((p) => p[0]).join("")}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-heading text-sm font-semibold">{profile.name}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {profile.relation} · {profile.age} {language === "ur" ? "سال" : "yrs"}
                    </p>
                  </div>
                </div>
                {isActive && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                    <Check className="h-3 w-3" /> {t("activeProfile")}
                  </span>
                )}
              </div>

              <p className="mt-2 text-[10.5px] text-muted-foreground">
                {profile.sex === "male" ? t("male") : t("female")} · since {formatDate(profile.createdAt)}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveProfile(profile.id)}
                  disabled={isActive}
                  className="rounded-lg border border-border px-2.5 py-1 text-[11px] font-medium hover:bg-muted disabled:opacity-50"
                >
                  {isActive ? t("activeProfile") : t("switchProfile")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(profile);
                    setDialogOpen(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-[11px] font-medium hover:bg-muted"
                >
                  <Pencil className="h-3 w-3" /> {t("edit")}
                </button>
                <button
                  type="button"
                  onClick={() => setPendingDelete(profile)}
                  className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-[11px] font-medium text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3 w-3" /> {t("delete")}
                </button>
              </div>
            </article>
          );
        })}

        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
          className="flex min-h-[148px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-card/60 p-4 text-muted-foreground hover:border-primary/40 hover:text-primary"
        >
          <Plus className="h-5 w-5" />
          <span className="text-[12px] font-medium">{t("addProfile")}</span>
        </button>
      </div>

      <p className="mt-4 text-[10.5px] text-muted-foreground">
        Deleting a profile also removes its reports, readings and chats from this browser.
      </p>

      <ProfileDialog open={dialogOpen} onOpenChange={setDialogOpen} profile={editing} />

      <ConfirmDialog
        open={!!pendingDelete}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title={`${t("delete")} ${pendingDelete?.name || ""}`}
        description="This also removes this profile's reports, readings and chats. This action cannot be undone."
        confirmLabel={t("delete")}
        onConfirm={remove}
        destructive
      />
    </div>
  );
}