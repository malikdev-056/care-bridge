import { Link } from "@tanstack/react-router";
import { Menu, ChevronDown, Check, LogOut, Settings as SettingsIcon, Users, HeartPulse, Globe } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function initials(name) {
  return (name || "?")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export default function Topbar({ onMenu }) {
  const { user, logout } = useAuth();
  const { t, profiles, activeProfile, setActiveProfile, language, setLanguage } = useApp();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onMenu}
        className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-muted lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-4 w-4" />
      </button>

      <Link to="/dashboard" className="flex items-center gap-2 lg:hidden">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
          <HeartPulse className="h-4 w-4" />
        </span>
        <span className="font-heading text-sm font-semibold max-[380px]:hidden">{t("appName")}</span>
      </Link>

      <div className="ms-auto flex items-center gap-2 sm:gap-3">
        <span className="hidden rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary sm:inline">
          {t("demoData")}
        </span>

        <div className="flex items-center rounded-lg border border-border bg-card p-0.5" role="group" aria-label={t("language")}>
          <button
            type="button"
            onClick={() => setLanguage("en")}
            aria-pressed={language === "en"}
            className={cn(
              "rounded-md px-2 py-1 text-xs font-medium transition-colors",
              language === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLanguage("ur")}
            aria-pressed={language === "ur"}
            className={cn(
              "rounded-md px-2 py-1 text-xs font-medium transition-colors",
              language === "ur" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            اردو
          </button>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-1 rounded-xl border border-border bg-card px-1.5 py-1.5 text-start hover:bg-muted/60 sm:gap-2 sm:px-2"
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent text-[11px] font-semibold text-accent-foreground">
                {initials(activeProfile?.name)}
              </span>
              <span className="hidden min-w-0 sm:block">
                <span className="block text-[10px] uppercase tracking-wide text-muted-foreground">{t("activeProfile")}</span>
                <span className="block max-w-[120px] truncate text-xs font-semibold">{activeProfile?.name || t("noDataYet")}</span>
              </span>
              <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuLabel>{t("switchProfile")}</DropdownMenuLabel>
            {profiles.map((profile) => (
              <DropdownMenuItem key={profile.id} onSelect={() => setActiveProfile(profile.id)} className="gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-md bg-accent text-[10px] font-semibold text-accent-foreground">
                  {initials(profile.name)}
                </span>
                <span className="flex-1 truncate">{profile.name}</span>
                {activeProfile?.id === profile.id && <Check className="h-3.5 w-3.5 text-primary" />}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/profiles" className="gap-2">
                <Users className="h-4 w-4" /> {t("manageProfiles")}
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
              aria-label={t("signedInAs")}
            >
              {initials(user?.full_name || user?.email)}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuLabel className="font-normal">
              <span className="block text-[11px] text-muted-foreground">{t("signedInAs")}</span>
              <span className="block truncate text-sm font-medium">{user?.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/settings" className="gap-2">
                <SettingsIcon className="h-4 w-4" /> {t("settings")}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => logout()} className="gap-2 text-destructive focus:text-destructive">
              <LogOut className="h-4 w-4" /> {t("signOut")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}