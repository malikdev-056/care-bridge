import { STATUS_META, useApp } from "./AppContext-BfO6SANY.mjs";
import { cn } from "./authReturnTo-CCwKSlWW.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/StatusBadge-BYTJKqAJ.js
var import_jsx_runtime = require_jsx_runtime();
function StatusBadge({ status, className }) {
	const { t } = useApp();
	const meta = STATUS_META[status] || STATUS_META.normal;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold", meta.className, className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: "h-1.5 w-1.5 rounded-full bg-current"
		}), t(meta.labelKey)]
	});
}
export { StatusBadge };
