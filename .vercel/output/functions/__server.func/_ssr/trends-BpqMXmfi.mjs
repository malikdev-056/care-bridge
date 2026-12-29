import { __toESM } from "../_runtime.mjs";
import { CATEGORIES, getCategory, useApp } from "./AppContext-BfO6SANY.mjs";
import { useProfileData } from "./useProfileData-m2g26gox.mjs";
import { TrendChart } from "./TrendChart-CLMyXKOC.mjs";
import { PageHeader } from "./PageHeader-DDYqrvgf.mjs";
import { EmptyState } from "./EmptyState-DElzNfIJ.mjs";
import { Disclaimer } from "./Disclaimer-C8-jyqfV.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { TrendingUp } from "../_libs/lucide-react35.mjs";
// node_modules/.nitro/vite/services/ssr/assets/trends-BpqMXmfi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RANGES = [
	{
		key: "1",
		label: "1M",
		months: 1
	},
	{
		key: "3",
		label: "3M",
		months: 3
	},
	{
		key: "6",
		label: "6M",
		months: 6
	},
	{
		key: "12",
		label: "12M",
		months: 12
	}
];
function HealthTrends() {
	const { t, language, activeProfile } = useApp();
	const [categoryId, setCategoryId] = (0, import_react.useState)("heart");
	const [markerKey, setMarkerKey] = (0, import_react.useState)("vitals");
	const [range, setRange] = (0, import_react.useState)("12");
	const { reports, vitals } = useProfileData();
	const category = getCategory(categoryId);
	const months = Number(range);
	const cutoff = /* @__PURE__ */ new Date();
	cutoff.setMonth(cutoff.getMonth() - months);
	const isVitals = markerKey === "vitals" && categoryId === "heart";
	const reportPoints = reports.filter((r) => r.categoryId === categoryId && new Date(r.date) >= cutoff).map((r) => {
		const value = r.values.find((v) => v.key === markerKey);
		return value ? {
			date: r.date,
			label: new Date(r.date).toLocaleDateString("en-GB", {
				day: "2-digit",
				month: "short"
			}),
			value: value.value
		} : null;
	}).filter(Boolean).sort((a, b) => new Date(a.date) - new Date(b.date));
	const vitalPoints = [...vitals].filter((v) => new Date(v.date) >= cutoff).reverse().map((v) => ({
		label: new Date(v.date).toLocaleDateString("en-GB", {
			day: "2-digit",
			month: "short"
		}),
		systolic: v.systolic,
		diastolic: v.diastolic,
		heartRate: v.heartRate
	}));
	const marker = category?.markers.find((m) => m.key === markerKey);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: t("activeProfile"),
			title: t("healthTrends"),
			description: `${activeProfile?.name || "—"} · ${t("trendsAndComparison")}`,
			icon: TrendingUp
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: categoryId,
					onChange: (e) => {
						const next = e.target.value;
						setCategoryId(next);
						setMarkerKey(next === "heart" ? "vitals" : getCategory(next).markers[0].key);
					},
					"aria-label": t("category"),
					className: "rounded-xl border border-border bg-card px-2.5 py-2 text-[12px]",
					children: CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: item.id,
						children: t(item.id)
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: markerKey,
					onChange: (e) => setMarkerKey(e.target.value),
					"aria-label": t("marker"),
					className: "rounded-xl border border-border bg-card px-2.5 py-2 text-[12px]",
					children: [categoryId === "heart" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: "vitals",
						children: [
							t("bloodPressure"),
							" / ",
							t("heartRate")
						]
					}), category?.markers.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: m.key,
						children: [
							language === "ur" ? m.nameUr : m.name,
							" (",
							m.unit,
							")"
						]
					}, m.key))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1 rounded-lg border border-border bg-card p-0.5",
					children: RANGES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setRange(r.key),
						"aria-pressed": range === r.key,
						className: `rounded-md px-2.5 py-1 text-[11px] font-medium ${range === r.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`,
						children: r.label
					}, r.key))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-2xl border border-border bg-card p-4",
			children: isVitals ? vitalPoints.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChart, {
				data: vitalPoints,
				height: 320,
				series: [
					{
						key: "systolic",
						name: `${t("systolic")} (mmHg)`,
						color: "hsl(var(--chart-1))"
					},
					{
						key: "diastolic",
						name: `${t("diastolic")} (mmHg)`,
						color: "hsl(var(--chart-2))"
					},
					{
						key: "heartRate",
						name: `${t("heartRate")} (bpm)`,
						color: "hsl(var(--chart-3))"
					}
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: TrendingUp,
				title: t("noDataYet"),
				description: t("moreReadings")
			}) : reportPoints.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChart, {
				data: reportPoints,
				unit: marker?.unit || "",
				height: 320,
				series: [{
					key: "value",
					name: `${language === "ur" ? marker?.nameUr : marker?.name} (${marker?.unit})`,
					color: category.tone.bar
				}]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: TrendingUp,
				title: t("noDataYet"),
				description: t("moreReadings")
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {})
		})
	] });
}
export { HealthTrends as component };
