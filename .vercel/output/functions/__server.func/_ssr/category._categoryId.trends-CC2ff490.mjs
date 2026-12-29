import { __toESM } from "../_runtime.mjs";
import { getCategory, useApp } from "./AppContext-BfO6SANY.mjs";
import { useProfileData } from "./useProfileData-m2g26gox.mjs";
import { TrendChart } from "./TrendChart-CLMyXKOC.mjs";
import { EmptyState } from "./EmptyState-DElzNfIJ.mjs";
import { StatusBadge } from "./StatusBadge-BYTJKqAJ.mjs";
import { formatDate } from "./format-p9NLYasY.mjs";
import { Route$1 } from "./router-BcXKflYU.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { TrendingUp } from "../_libs/lucide-react35.mjs";
// node_modules/.nitro/vite/services/ssr/assets/category._categoryId.trends-CC2ff490.js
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
function CategoryTrends() {
	const { categoryId } = Route$1.useParams();
	const category = getCategory(categoryId);
	const { t, language } = useApp();
	const { reports, vitals } = useProfileData(categoryId);
	const [markerKey, setMarkerKey] = (0, import_react.useState)(category?.markers[0]?.key);
	const [range, setRange] = (0, import_react.useState)("12");
	if (!category) return null;
	const marker = category.markers.find((m) => m.key === markerKey) || category.markers[0];
	const months = Number(range);
	const cutoff = /* @__PURE__ */ new Date();
	cutoff.setMonth(cutoff.getMonth() - months);
	const points = reports.filter((r) => new Date(r.date) >= cutoff).map((r) => {
		const value = r.values.find((v) => v.key === marker.key);
		return value ? {
			date: r.date,
			label: new Date(r.date).toLocaleDateString("en-GB", {
				day: "2-digit",
				month: "short"
			}),
			value: value.value,
			status: value.status
		} : null;
	}).filter(Boolean).sort((a, b) => new Date(a.date) - new Date(b.date));
	const latest = points[points.length - 1];
	const previous = points[points.length - 2];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-heading text-base font-semibold",
					children: t("trendsAndComparison")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11.5px] text-muted-foreground",
					children: t(category.id)
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: marker.key,
						onChange: (e) => setMarkerKey(e.target.value),
						"aria-label": t("marker"),
						className: "rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11.5px]",
						children: category.markers.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: m.key,
							children: [
								language === "ur" ? m.nameUr : m.name,
								" (",
								m.unit,
								")"
							]
						}, m.key))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-1 rounded-lg border border-border bg-card p-0.5",
						children: RANGES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setRange(r.key),
							"aria-pressed": range === r.key,
							className: `rounded-md px-2 py-1 text-[11px] font-medium ${range === r.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`,
							children: r.label
						}, r.key))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-border bg-card p-4",
				children: points.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChart, {
					data: points,
					unit: marker.unit,
					height: 280,
					series: [{
						key: "value",
						name: `${language === "ur" ? marker.nameUr : marker.name} (${marker.unit})`,
						color: category.tone.bar
					}]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: TrendingUp,
					title: t("noDataYet"),
					description: t("moreReadings")
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] uppercase tracking-wide text-muted-foreground",
						children: t("latestReading")
					}), latest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-heading text-xl font-semibold",
							children: [
								latest.value,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-normal text-muted-foreground",
									children: marker.unit
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: formatDate(latest.date)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: latest.status })
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: t("noDataYet")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] uppercase tracking-wide text-muted-foreground",
						children: t("comparedTo")
					}), latest && previous ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-heading text-xl font-semibold",
							children: [
								latest.value > previous.value ? "+" : "",
								(latest.value - previous.value).toFixed(1),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-normal text-muted-foreground",
									children: marker.unit
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground",
							children: [
								formatDate(previous.date),
								" → ",
								formatDate(latest.date)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[10.5px] text-muted-foreground",
							children: [
								"Reference ",
								marker.ref,
								" · a change is not a diagnosis; discuss it with your doctor."
							]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: t("moreReadings")
					})]
				})]
			}),
			categoryId === "heart" && vitals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 font-heading text-sm font-semibold",
					children: t("heartReadings")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChart, {
					data: [...vitals].slice(0, 12).reverse().map((v) => ({
						label: new Date(v.date).toLocaleDateString("en-GB", {
							day: "2-digit",
							month: "short"
						}),
						systolic: v.systolic,
						diastolic: v.diastolic,
						heartRate: v.heartRate
					})),
					height: 240,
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
				})]
			})
		]
	});
}
export { CategoryTrends as component };
