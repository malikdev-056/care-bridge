// node_modules/.nitro/vite/services/ssr/assets/preferencesService-BpiRuIr2.js
var PREFIX = "carebridge.v1";
var keyOf = (userId, name) => `${PREFIX}.${userId}.${name}`;
function readJson(userId, name, fallback) {
	if (typeof window === "undefined" || !userId) return fallback;
	try {
		const raw = window.localStorage.getItem(keyOf(userId, name));
		if (!raw) return fallback;
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
function writeJson(userId, name, value) {
	if (typeof window === "undefined" || !userId) return;
	try {
		window.localStorage.setItem(keyOf(userId, name), JSON.stringify(value));
	} catch {}
}
function clearUser(userId) {
	if (typeof window === "undefined" || !userId) return;
	try {
		Object.keys(window.localStorage).filter((k) => k.startsWith(`${PREFIX}.${userId}.`)).forEach((k) => window.localStorage.removeItem(k));
	} catch {}
}
function newId(prefix = "rec") {
	return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-4)}`;
}
function daysAgo(n, hour = 9) {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() - n);
	d.setHours(hour, 15, 0, 0);
	return d.toISOString();
}
var DEFAULTS = {
	language: "en",
	activeProfileId: null,
	welcomed: false
};
var preferencesService = {
	get(userId) {
		return {
			...DEFAULTS,
			...readJson(userId, "prefs", {})
		};
	},
	update(userId, patch) {
		const next = {
			...this.get(userId),
			...patch
		};
		writeJson(userId, "prefs", next);
		return next;
	}
};
export { clearUser, daysAgo, newId, preferencesService, readJson, writeJson };
