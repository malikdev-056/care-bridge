const PREFIX = "carebridge.v1";

const keyOf = (userId, name) => `${PREFIX}.${userId}.${name}`;

export function readJson(userId, name, fallback) {
  if (typeof window === "undefined" || !userId) return fallback;
  try {
    const raw = window.localStorage.getItem(keyOf(userId, name));
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJson(userId, name, value) {
  if (typeof window === "undefined" || !userId) return;
  try {
    window.localStorage.setItem(keyOf(userId, name), JSON.stringify(value));
  } catch {
    /* storage full or unavailable — the UI keeps working in memory */
  }
}

export function clearUser(userId) {
  if (typeof window === "undefined" || !userId) return;
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith(`${PREFIX}.${userId}.`))
      .forEach((k) => window.localStorage.removeItem(k));
  } catch {
    /* ignore */
  }
}

export function newId(prefix = "rec") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-4)}`;
}

export function daysAgo(n, hour = 9) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(hour, 15, 0, 0);
  return d.toISOString();
}