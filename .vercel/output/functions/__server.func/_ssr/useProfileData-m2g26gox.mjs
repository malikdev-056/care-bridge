import { __toESM } from "../_runtime.mjs";
import { useApp } from "./AppContext-BfO6SANY.mjs";
import { reportService } from "./reportService-3Ymql6P1.mjs";
import { newId, readJson, writeJson } from "./preferencesService-BpiRuIr2.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
// node_modules/.nitro/vite/services/ssr/assets/useProfileData-m2g26gox.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var vitalsService = {
	list(userId, { profileId } = {}) {
		return readJson(userId, "vitals", []).filter((v) => !profileId || v.profileId === profileId).sort((a, b) => new Date(b.date) - new Date(a.date));
	},
	create(userId, reading) {
		const record = {
			id: newId("vit"),
			categoryId: "heart",
			source: "manual",
			...reading,
			systolic: Number(reading.systolic),
			diastolic: Number(reading.diastolic),
			heartRate: Number(reading.heartRate)
		};
		writeJson(userId, "vitals", [record, ...readJson(userId, "vitals", [])]);
		return record;
	},
	remove(userId, id) {
		writeJson(userId, "vitals", readJson(userId, "vitals", []).filter((v) => v.id !== id));
	}
};
function useProfileData(categoryId) {
	const { userId, activeProfileId, version } = useApp();
	return (0, import_react.useMemo)(() => ({
		reports: reportService.list(userId, {
			profileId: activeProfileId,
			categoryId
		}),
		vitals: vitalsService.list(userId, { profileId: activeProfileId })
	}), [
		userId,
		activeProfileId,
		categoryId,
		version
	]);
}
export { useProfileData, vitalsService };
