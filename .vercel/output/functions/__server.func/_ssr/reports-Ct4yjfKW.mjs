import { __toESM } from "../_runtime.mjs";
import { CATEGORIES, STATUS_META, useApp } from "./AppContext-BfO6SANY.mjs";
import { useProfileData } from "./useProfileData-m2g26gox.mjs";
import { reportService } from "./reportService-3Ymql6P1.mjs";
import { ReportTable } from "./ReportTable-BkbDG4js.mjs";
import { EmptyState } from "./EmptyState-DElzNfIJ.mjs";
import { ConfirmDialog } from "./ConfirmDialog-wAtrP8ot.mjs";
import { PageHeader } from "./PageHeader-DDYqrvgf.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { FileText } from "../_libs/lucide-react15.mjs";
import { Search } from "../_libs/lucide-react29.mjs";
import { Upload } from "../_libs/lucide-react37.mjs";
// node_modules/.nitro/vite/services/ssr/assets/reports-Ct4yjfKW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReportHistory() {
	const { t, userId, bump, activeProfile } = useApp();
	const { reports } = useProfileData();
	const [query, setQuery] = (0, import_react.useState)("");
	const [categoryFilter, setCategoryFilter] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("");
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	const filtered = (0, import_react.useMemo)(() => reports.filter((report) => {
		const matchesQuery = !query || report.title.toLowerCase().includes(query.toLowerCase());
		const matchesCategory = !categoryFilter || report.categoryId === categoryFilter;
		const matchesStatus = !statusFilter || report.status === statusFilter;
		return matchesQuery && matchesCategory && matchesStatus;
	}), [
		reports,
		query,
		categoryFilter,
		statusFilter
	]);
	const confirmDelete = () => {
		if (pendingDelete) {
			reportService.remove(userId, pendingDelete.id);
			bump();
		}
		setPendingDelete(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: t("activeProfile"),
			title: t("reportHistory"),
			description: `${activeProfile?.name || "—"} · ${reports.length} ${t("records")}`,
			icon: FileText,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/category/$categoryId/upload",
				params: { categoryId: "blood" },
				className: "inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }),
					" ",
					t("uploadNewReport")
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 grid gap-2 sm:grid-cols-[1fr_auto_auto]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute inset-y-0 start-3 my-auto h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: `${t("search")}…`,
						"aria-label": t("search"),
						className: "w-full rounded-xl border border-border bg-card py-2 pe-3 ps-9 text-[12px] outline-none focus:border-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: categoryFilter,
					onChange: (e) => setCategoryFilter(e.target.value),
					"aria-label": t("category"),
					className: "rounded-xl border border-border bg-card px-2.5 py-2 text-[12px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: t("filterCategory")
					}), CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: category.id,
						children: t(category.id)
					}, category.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: statusFilter,
					onChange: (e) => setStatusFilter(e.target.value),
					"aria-label": t("status"),
					className: "rounded-xl border border-border bg-card px-2.5 py-2 text-[12px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: t("filterStatus")
					}), Object.keys(STATUS_META).map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: status,
						children: t(STATUS_META[status].labelKey)
					}, status))]
				})
			]
		}),
		filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: FileText,
			title: reports.length === 0 ? t("noReports") : t("noResults"),
			description: reports.length === 0 ? "Upload a report for this profile to start the history." : "Try a different search or filter."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportTable, {
			reports: filtered,
			onDelete: setPendingDelete,
			showCategory: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: !!pendingDelete,
			onOpenChange: (open) => !open && setPendingDelete(null),
			title: `${t("delete")} ${pendingDelete?.title || ""}`,
			description: t("deleteConfirm"),
			confirmLabel: t("delete"),
			onConfirm: confirmDelete,
			destructive: true
		})
	] });
}
export { ReportHistory as component };
