import { __toESM } from "../_runtime.mjs";
import { getCategory, useApp } from "./AppContext-BfO6SANY.mjs";
import { useProfileData } from "./useProfileData-m2g26gox.mjs";
import { reportService } from "./reportService-3Ymql6P1.mjs";
import { ReportTable } from "./ReportTable-BkbDG4js.mjs";
import { EmptyState } from "./EmptyState-DElzNfIJ.mjs";
import { ConfirmDialog } from "./ConfirmDialog-wAtrP8ot.mjs";
import { Route$2 } from "./router-BcXKflYU.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { FileText } from "../_libs/lucide-react15.mjs";
import { Trash2 } from "../_libs/lucide-react34.mjs";
import { Upload } from "../_libs/lucide-react37.mjs";
// node_modules/.nitro/vite/services/ssr/assets/category._categoryId.reports-COpRzJvk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CategoryReports() {
	const { categoryId } = Route$2.useParams();
	const category = getCategory(categoryId);
	const { t, userId, bump } = useApp();
	const { reports } = useProfileData(categoryId);
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	const confirmDelete = () => {
		if (pendingDelete) {
			reportService.remove(userId, pendingDelete.id);
			bump();
		}
		setPendingDelete(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-heading text-base font-semibold",
					children: [
						t("previousReports"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: [
								"(",
								reports.length,
								")"
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/category/$categoryId/upload",
					params: { categoryId },
					className: "inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }),
						" ",
						t("uploadNewReport")
					]
				})]
			}),
			reports.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: FileText,
				title: t("noReports"),
				description: `${t(category?.id || "")} — upload a report to start the history.`
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportTable, {
				reports,
				onDelete: setPendingDelete
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: !!pendingDelete,
				onOpenChange: (open) => !open && setPendingDelete(null),
				title: `${t("delete")} ${pendingDelete?.title || ""}`,
				description: t("deleteConfirm"),
				confirmLabel: t("delete"),
				onConfirm: confirmDelete,
				destructive: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10.5px] text-muted-foreground",
				children: "Deleting removes the record from this browser only. Records are demo fixtures."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
			})
		]
	});
}
export { CategoryReports as component };
