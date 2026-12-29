import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { ensureDemoData } from "@/services/demoSeed";
import { profileService } from "@/services/profileService";
import { preferencesService } from "@/services/preferencesService";
import { clearUser } from "@/services/db";
import { translate } from "@/lib/i18n";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id;
  const [profiles, setProfiles] = useState([]);
  const [prefs, setPrefs] = useState({ language: "en", activeProfileId: null });
  const [version, setVersion] = useState(0);
  const [ready, setReady] = useState(false);

  const load = useCallback(() => {
    if (!userId) return;
    setProfiles(profileService.list(userId));
    setPrefs(preferencesService.get(userId));
    setReady(true);
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    ensureDemoData(userId);
    load();
  }, [userId, load]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = prefs.language;
    document.documentElement.dir = prefs.language === "ur" ? "rtl" : "ltr";
  }, [prefs.language]);

  const activeProfileId = profiles.some((p) => p.id === prefs.activeProfileId)
    ? prefs.activeProfileId
    : profiles[0]?.id || null;
  const activeProfile = profiles.find((p) => p.id === activeProfileId) || null;

  const setLanguage = useCallback(
    (language) => setPrefs(preferencesService.update(userId, { language })),
    [userId]
  );

  const setActiveProfile = useCallback(
    (id) => setPrefs(preferencesService.update(userId, { activeProfileId: id })),
    [userId]
  );

  const markWelcomed = useCallback(
    () => setPrefs(preferencesService.update(userId, { welcomed: true })),
    [userId]
  );

  const bump = useCallback(() => {
    setProfiles(profileService.list(userId));
    setVersion((v) => v + 1);
  }, [userId]);

  const resetDemo = useCallback(() => {
    const wasWelcomed = preferencesService.get(userId).welcomed;
    clearUser(userId);
    ensureDemoData(userId);
    setProfiles(profileService.list(userId));
    setPrefs(preferencesService.update(userId, { welcomed: wasWelcomed }));
    setVersion((v) => v + 1);
  }, [userId]);

  const value = useMemo(
    () => ({
      userId,
      ready,
      welcomed: !!prefs.welcomed,
      version,
      profiles,
      activeProfile,
      activeProfileId,
      language: prefs.language,
      dir: prefs.language === "ur" ? "rtl" : "ltr",
      t: (key) => translate(prefs.language, key),
      setLanguage,
      setActiveProfile,
      markWelcomed,
      bump,
      resetDemo,
    }),
    [userId, ready, version, profiles, activeProfile, activeProfileId, prefs.language, prefs.welcomed, setLanguage, setActiveProfile, markWelcomed, bump, resetDemo]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}