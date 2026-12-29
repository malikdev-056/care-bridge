import { __toESM } from "../_runtime.mjs";
import { getCategory, useApp } from "./AppContext-BfO6SANY.mjs";
import { useProfileData } from "./useProfileData-m2g26gox.mjs";
import { ValuesTable } from "./ValuesTable-DJ_k6-Jc.mjs";
import { StatusBadge } from "./StatusBadge-BYTJKqAJ.mjs";
import { Disclaimer } from "./Disclaimer-C8-jyqfV.mjs";
import { EmptyState } from "./EmptyState-DElzNfIJ.mjs";
import { formatDate } from "./format-p9NLYasY.mjs";
import { cn } from "./authReturnTo-CCwKSlWW.mjs";
import { Route$4 } from "./router-BcXKflYU.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { Link, useNavigate } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { FileText } from "../_libs/lucide-react15.mjs";
import { ShieldAlert } from "../_libs/lucide-react30.mjs";
import { Volume2 } from "../_libs/lucide-react41.mjs";
import { Markdown } from "../_libs/react-markdown+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/category._categoryId.analysis-C7JwcNme.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AnalysisPage() {
	const { categoryId } = Route$4.useParams();
	const { reportId } = Route$4.useSearch();
	const category = getCategory(categoryId);
	const { t, language } = useApp();
	const { reports } = useProfileData(categoryId);
	const [tab, setTab] = (0, import_react.useState)(language === "ur" ? "ur" : "en");
	const navigate = useNavigate();
	const selected = (0, import_react.useMemo)(() => reports.find((r) => r.id === reportId) || reports[0] || null, [reports, reportId]);
	if (!category) return null;
	if (!selected) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: FileText,
		title: t("noReports"),
		description: "Upload a report to see its extracted values, bilingual explanation and sources.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/category/$categoryId/upload",
			params: { categoryId },
			className: "rounded-xl bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground",
			children: t("uploadNewReport")
		})
	});
	const explanation = tab === "ur" ? selected.explanationUr : selected.explanationEn;
	const warnings = tab === "ur" ? selected.warningsUr : selected.warnings;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-heading text-base font-semibold",
					children: selected.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11.5px] text-muted-foreground",
					children: [
						formatDate(selected.date),
						" · ",
						t("demoData"),
						" · ",
						selected.fileName || "synthetic fixture"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: selected.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: selected.id,
						onChange: (e) => navigate({
							to: "/category/$categoryId/analysis",
							params: { categoryId },
							search: { reportId: e.target.value }
						}),
						className: "rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11.5px]",
						"aria-label": t("selectReport"),
						children: reports.map((report) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: report.id,
							children: [
								report.title,
								" · ",
								formatDate(report.date)
							]
						}, report.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-3 font-heading text-sm font-semibold",
					children: t("value")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValuesTable, { values: selected.values })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-1 rounded-lg bg-muted p-0.5",
						role: "tablist",
						"aria-label": "Explanation language",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === "en",
							onClick: () => setTab("en"),
							className: cn("rounded-md px-3 py-1.5 text-[11.5px] font-medium", tab === "en" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"),
							children: "English"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === "ur",
							onClick: () => setTab("ur"),
							className: cn("rounded-md px-3 py-1.5 text-[11.5px] font-medium", tab === "ur" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"),
							children: "اردو"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: true,
						title: "Audio playback will be enabled when the Urdu audio endpoint is connected.",
						className: "inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground opacity-60",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" }),
							" ",
							t("listen"),
							" (demo)"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("px-4 py-4", tab === "ur" && "urdu-prose text-start"),
					dir: tab === "ur" ? "rtl" : "ltr",
					lang: tab === "ur" ? "ur" : "en",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, {
						components: {
							h3: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mb-2 mt-1 font-heading text-sm font-semibold",
								children
							}),
							p: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-[12.5px] leading-relaxed text-foreground/85",
								children
							}),
							ul: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mb-2 list-disc space-y-1 ps-5 text-[12.5px] leading-relaxed",
								children
							}),
							li: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children }),
							strong: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-semibold",
								children
							})
						},
						children: explanation
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-amber-200 bg-amber-50/70 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-1.5 text-[11.5px] font-semibold text-amber-900",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3.5 w-3.5" }),
							" ",
							t("warnings")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-2 list-disc space-y-1 ps-4 text-[11.5px] leading-relaxed text-amber-900",
						children: [warnings.map((warning) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: warning }, warning)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Unreadable or skipped fields are not shown in this demo fixture." })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11.5px] font-semibold",
							children: t("sources")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1.5 text-[11.5px] leading-relaxed text-muted-foreground",
							children: selected.sources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" }), source]
							}, source))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-[10.5px] text-muted-foreground",
							children: "Reference ranges vary by laboratory. Check every value against your original report."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {})
		]
	});
}
export { AnalysisPage as component };
