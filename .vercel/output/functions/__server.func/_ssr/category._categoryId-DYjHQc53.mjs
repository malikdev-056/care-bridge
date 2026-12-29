import { getCategory, useApp } from "./AppContext-BfO6SANY.mjs";
import { useProfileData } from "./useProfileData-m2g26gox.mjs";
import { formatDate } from "./format-p9NLYasY.mjs";
import { cn } from "./authReturnTo-CCwKSlWW.mjs";
import { Route$6 } from "./router-BcXKflYU.mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { useLocation } from "../_libs/tanstack__react-router.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/category._categoryId-DYjHQc53.js
var import_jsx_runtime = require_jsx_runtime();
function CategoryLayout() {
	const { categoryId } = Route$6.useParams();
	const category = getCategory(categoryId);
	const { t, language, activeProfile } = useApp();
	const { reports } = useProfileData(categoryId);
	const { pathname } = useLocation();
	if (!category) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-border bg-card p-8 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-heading text-sm font-semibold",
			children: "This category could not be found."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/dashboard",
			className: "mt-3 inline-block text-sm font-medium text-primary hover:underline",
			children: "Back to dashboard"
		})]
	});
	const Icon = category.icon;
	const tabs = [
		{
			key: "",
			label: t("overview")
		},
		{
			key: "upload",
			label: t("uploadReport")
		},
		{
			key: "reports",
			label: t("previousReports")
		},
		{
			key: "analysis",
			label: t("aiAnalysis")
		},
		{
			key: "trends",
			label: t("trendsAndComparison")
		},
		{
			key: "assistant",
			label: t("aiAssistant")
		}
	];
	const latest = reports[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("mt-0.5 grid h-12 w-12 shrink-0 place-items-center rounded-xl", category.tone.icon),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10.5px] font-semibold uppercase tracking-[0.16em] text-primary",
								children: language === "ur" ? category.reportTypeUr : category.reportType
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-heading text-xl font-semibold tracking-tight sm:text-2xl",
								children: t(category.id)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 max-w-2xl text-[12.5px] leading-relaxed text-muted-foreground",
								children: language === "ur" ? category.descriptionUr : category.description
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-card px-3 py-2 text-[11.5px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: t("activeProfile")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: activeProfile?.name || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[10.5px] text-muted-foreground",
							children: latest ? `${t("latestReading")}: ${formatDate(latest.date)}` : t("noReports")
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex gap-1 overflow-x-auto border-b border-border pb-px no-scrollbar",
				"aria-label": "Category sections",
				children: tabs.map((tab) => {
					const to = tab.key ? `/category/$categoryId/${tab.key}` : "/category/$categoryId";
					const params = { categoryId: category.id };
					const path = `/category/${category.id}${tab.key ? `/${tab.key}` : ""}`;
					const active = tab.key ? pathname === path || pathname.startsWith(`${path}/`) : pathname === path;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to,
						params,
						className: cn("shrink-0 border-b-2 px-3 py-2.5 text-[12.5px] font-medium transition-colors", active ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"),
						children: tab.label
					}, tab.key || "overview");
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		]
	});
}
export { CategoryLayout as component };
