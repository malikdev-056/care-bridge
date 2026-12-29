import { readJson, writeJson } from "@/services/db";

const DEFAULTS = { language: "en", activeProfileId: null, welcomed: false };

export const preferencesService = {
  get(userId) {
    return { ...DEFAULTS, ...readJson(userId, "prefs", {}) };
  },
  update(userId, patch) {
    const next = { ...this.get(userId), ...patch };
    writeJson(userId, "prefs", next);
    return next;
  },
};