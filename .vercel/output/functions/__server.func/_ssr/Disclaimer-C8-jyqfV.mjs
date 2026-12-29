import { require_jsx_runtime } from "../_libs/react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/Disclaimer-C8-jyqfV.js
var import_jsx_runtime = require_jsx_runtime();
function Disclaimer({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: `rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-amber-900 ${className}`,
		children: "This is not a diagnosis. This information is for educational purposes and does not replace advice from a qualified healthcare professional."
	});
}
export { Disclaimer };
