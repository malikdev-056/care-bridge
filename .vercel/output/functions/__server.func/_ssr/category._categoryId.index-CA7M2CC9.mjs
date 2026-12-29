import { getCategory, useApp } from "./AppContext-BfO6SANY.mjs";
import { useProfileData } from "./useProfileData-m2g26gox.mjs";
import { StatusBadge } from "./StatusBadge-BYTJKqAJ.mjs";
import { Disclaimer } from "./Disclaimer-C8-jyqfV.mjs";
import { EmptyState } from "./EmptyState-DElzNfIJ.mjs";
import { formatDate } from "./format-p9NLYasY.mjs";
import { Route$5 } from "./router-BcXKflYU.mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { FileText } from "../_libs/lucide-react15.mjs";
import { HeartPulse } from "../_libs/lucide-react18.mjs";
import { Sparkles } from "../_libs/lucide-react32.mjs";
import { TrendingUp } from "../_libs/lucide-react35.mjs";
import { Upload } from "../_libs/lucide-react37.mjs";
// node_modules/.nitro/vite/services/ssr/assets/category._categoryId.index-CA7M2CC9.js
var import_jsx_runtime = require_jsx_runtime();
function CategoryOverview() {
	const { categoryId } = Route$5.useParams();
	getCategory(categoryId);
	const { t, language } = useApp();
	const { reports, vitals } = useProfileData(categoryId);
	const latest = reports[0];
	const latestVital = vitals[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/category/$categoryId/upload",
						params: { categoryId },
						className: "flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[12.5px] font-medium",
							children: t("uploadNewReport")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/category/$categoryId/trends",
						params: { categoryId },
						className: "flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[12.5px] font-medium",
							children: t("trendsAndComparison")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/category/$categoryId/assistant",
						params: { categoryId },
						className: "flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[12.5px] font-medium",
							children: t("aiAssistant")
						})]
					})
				]
			}),
			latest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-border bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-heading text-sm font-semibold",
							children: t("latestReading")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground",
							children: [
								latest.title,
								" · ",
								formatDate(latest.date)
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: latest.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/category/$categoryId/analysis",
								params: { categoryId },
								search: { reportId: latest.id },
								className: "text-[11.5px] font-medium text-primary hover:underline",
								children: t("aiAnalysis")
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4",
						children: latest.values.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-background/60 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-[11px] text-muted-foreground",
									children: language === "ur" ? value.nameUr : value.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 font-heading text-lg font-semibold leading-none",
									children: [value.value, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ms-1 text-[10px] font-normal text-muted-foreground",
										children: value.unit
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1.5 text-[10px] text-muted-foreground",
									children: [
										t("referenceRange"),
										": ",
										value.ref
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: value.status })
								})
							]
						}, value.key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-[10.5px] text-muted-foreground",
						children: [t("demoData"), " · synthetic fixture, no OCR or model processing."]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: FileText,
				title: t("noReports"),
				description: "Upload a report to see extracted values, explanations and trends for this category.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/category/$categoryId/upload",
					params: { categoryId },
					className: "inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }),
						" ",
						t("uploadNewReport")
					]
				})
			}),
			categoryId === "heart" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-border bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-heading text-sm font-semibold",
						children: t("heartReadings")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/vitals",
						className: "inline-flex items-center gap-1 text-[11.5px] font-medium text-primary hover:underline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, { className: "h-3.5 w-3.5" }),
							" ",
							t("addReading")
						]
					})]
				}), latestVital ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-6 text-[12.5px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10.5px] uppercase tracking-wide text-muted-foreground",
							children: t("bloodPressure")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-heading text-lg font-semibold",
							children: [
								latestVital.systolic,
								"/",
								latestVital.diastolic,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ms-1 text-[10px] font-normal text-muted-foreground",
									children: "mmHg"
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10.5px] uppercase tracking-wide text-muted-foreground",
							children: t("heartRate")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-heading text-lg font-semibold",
							children: [latestVital.heartRate, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ms-1 text-[10px] font-normal text-muted-foreground",
								children: "bpm"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10.5px] uppercase tracking-wide text-muted-foreground",
							children: t("date")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: formatDate(latestVital.date)
						})] })
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: t("noReadings")
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {})
		]
	});
}
export { CategoryOverview as component };
