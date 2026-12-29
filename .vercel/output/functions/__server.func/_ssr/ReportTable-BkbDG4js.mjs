import { StatusBadge } from "./StatusBadge-BYTJKqAJ.mjs";
import { getCategory, useApp } from "./AppContext-BfO6SANY.mjs";
import { formatDate } from "./format-p9NLYasY.mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { ChevronRight } from "../_libs/lucide-react8.mjs";
import { Trash2 } from "../_libs/lucide-react34.mjs";
// node_modules/.nitro/vite/services/ssr/assets/ReportTable-BkbDG4js.js
var import_jsx_runtime = require_jsx_runtime();
function ReportTable({ reports, onDelete, showCategory = false }) {
	const { t, language } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto rounded-xl border border-border bg-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full min-w-[620px] border-collapse text-start text-[12px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "bg-muted/50 text-[10.5px] uppercase tracking-wide text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2.5 text-start font-semibold",
						children: t("reports")
					}),
					showCategory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2.5 text-start font-semibold",
						children: t("category")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2.5 text-start font-semibold",
						children: t("date")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2.5 text-start font-semibold",
						children: t("status")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-2.5 text-end font-semibold",
						children: t("delete")
					})
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: reports.map((report) => {
				const category = getCategory(report.categoryId);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-border hover:bg-accent/20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-2.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/category/$categoryId/analysis",
								params: { categoryId: report.categoryId },
								search: { reportId: report.id },
								className: "inline-flex items-center gap-1.5 font-medium hover:text-primary",
								children: [report.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5 rtl:rotate-180" })]
							})
						}),
						showCategory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-2.5 text-muted-foreground",
							children: language === "ur" ? category?.nameUr : category?.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-2.5 text-muted-foreground",
							children: formatDate(report.date)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-2.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: report.status })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-2.5 text-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onDelete(report),
								"aria-label": `Delete ${report.title}`,
								className: "grid h-7 w-7 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
							})
						})
					]
				}, report.id);
			}) })]
		})
	});
}
export { ReportTable };
