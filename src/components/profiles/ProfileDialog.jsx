import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { profileService } from "@/services/profileService";

const EMPTY = { name: "", relation: "Self", sex: "female", age: "" };

export default function ProfileDialog({ open, onOpenChange, profile }) {
  const { t, userId, bump, setActiveProfile } = useApp();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(
        profile
          ? { name: profile.name, relation: profile.relation, sex: profile.sex, age: String(profile.age) }
          : EMPTY
      );
      setErrors({});
    }
  }, [open, profile]);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.relation.trim()) next.relation = "Relation is required.";
    const age = Number(form.age);
    if (!form.age) next.age = "Age is required.";
    else if (age < 0 || age > 120) next.age = "Enter an age between 0 and 120.";
    setErrors(next);
    if (Object.keys(next).length) return;

    if (profile) {
      profileService.update(userId, profile.id, form);
    } else {
      const created = profileService.create(userId, form);
      setActiveProfile(created.id);
    }
    bump();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-base">
            {profile ? t("editProfile") : t("addProfile")}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label htmlFor="profile-name" className="mb-1 block text-[11.5px] font-medium">
              {t("name")}
            </label>
            <input
              id="profile-name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
            />
            {errors.name && <p className="mt-1 text-[10.5px] text-destructive">{errors.name}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="profile-relation" className="mb-1 block text-[11.5px] font-medium">
                {t("relation")}
              </label>
              <input
                id="profile-relation"
                value={form.relation}
                onChange={(e) => update("relation", e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
              />
              {errors.relation && <p className="mt-1 text-[10.5px] text-destructive">{errors.relation}</p>}
            </div>
            <div>
              <label htmlFor="profile-age" className="mb-1 block text-[11.5px] font-medium">
                {t("age")}
              </label>
              <input
                id="profile-age"
                inputMode="numeric"
                value={form.age}
                onChange={(e) => update("age", e.target.value.replace(/[^\d]/g, ""))}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
              />
              {errors.age && <p className="mt-1 text-[10.5px] text-destructive">{errors.age}</p>}
            </div>
          </div>

          <div>
            <span className="mb-1 block text-[11.5px] font-medium">{t("sex")}</span>
            <div className="flex gap-2">
              {[
                { value: "female", label: t("female") },
                { value: "male", label: t("male") },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => update("sex", option.value)}
                  aria-pressed={form.sex === option.value}
                  className={`rounded-lg border px-3 py-1.5 text-[11.5px] font-medium ${
                    form.sex === option.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => onOpenChange(false)}>
              {t("cancel")}
            </Button>
            <Button type="submit" size="sm">
              {profile ? t("saveChanges") : t("save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}