import { newId, readJson, writeJson } from "./preferencesService-BpiRuIr2.mjs";
import { FIXTURES, buildReport } from "./AppContext-BfO6SANY.mjs";
// node_modules/.nitro/vite/services/ssr/assets/reportService-3Ymql6P1.js
var reportService = {
	list(userId, { profileId, categoryId } = {}) {
		return readJson(userId, "reports", []).filter((r) => (!profileId || r.profileId === profileId) && (!categoryId || r.categoryId === categoryId)).sort((a, b) => new Date(b.date) - new Date(a.date));
	},
	get(userId, id) {
		return readJson(userId, "reports", []).find((r) => r.id === id) || null;
	},
	create(userId, { profileId, categoryId, fileName }) {
		const existing = readJson(userId, "reports", []).filter((r) => r.profileId === profileId && r.categoryId === categoryId);
		const variants = FIXTURES[categoryId] || [];
		const variant = variants[existing.length % variants.length];
		const report = buildReport(profileId, categoryId, variant, 0, 0);
		report.uploadedAt = (/* @__PURE__ */ new Date()).toISOString();
		report.date = (/* @__PURE__ */ new Date()).toISOString();
		report.fileName = fileName || "demo-report.pdf";
		const all = readJson(userId, "reports", []);
		writeJson(userId, "reports", [report, ...all]);
		return report;
	},
	remove(userId, id) {
		const all = readJson(userId, "reports", []).filter((r) => r.id !== id);
		writeJson(userId, "reports", all);
		return all;
	},
	createPending(userId, { profileId, categoryId, fileName }) {
		const variants = FIXTURES[categoryId] || [];
		const existing = readJson(userId, "reports", []).filter((r) => r.profileId === profileId && r.categoryId === categoryId);
		const draft = buildReport(profileId, categoryId, variants[existing.length % variants.length], 0, 0);
		draft.fileName = fileName;
		draft.uploadedAt = (/* @__PURE__ */ new Date()).toISOString();
		draft.date = (/* @__PURE__ */ new Date()).toISOString();
		return draft;
	},
	save(userId, report) {
		const all = readJson(userId, "reports", []);
		const record = {
			...report,
			id: newId("rpt")
		};
		writeJson(userId, "reports", [record, ...all]);
		return record;
	}
};
export { reportService };
