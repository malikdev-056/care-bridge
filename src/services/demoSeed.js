import { readJson, writeJson } from "@/services/db";
import { buildProfiles, buildReports, buildVitals, buildChats } from "@/data/demoFixtures";

/**
 * Seeds clearly-labelled synthetic demo data once per account.
 * Everything lives in this browser only — no network calls.
 */
export function ensureDemoData(userId) {
  if (!userId) return;
  if (readJson(userId, "seeded", false)) return;

  const profiles = buildProfiles();
  writeJson(userId, "profiles", profiles);
  writeJson(userId, "reports", profiles.flatMap((p) => buildReports(p.id)));
  writeJson(userId, "vitals", profiles.flatMap((p) => buildVitals(p.id)));
  writeJson(userId, "chats", profiles.flatMap((p) => buildChats(p.id)));
  writeJson(userId, "prefs", { language: "en", activeProfileId: profiles[0]?.id || null });
  writeJson(userId, "seeded", true);
}