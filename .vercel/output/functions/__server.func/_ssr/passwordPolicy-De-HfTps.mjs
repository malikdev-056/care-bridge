import { require_jsx_runtime } from "../_libs/react.mjs";
import { Check } from "../_libs/lucide-react6.mjs";
import { Circle } from "../_libs/lucide-react11.mjs";
import { ShieldAlert } from "../_libs/lucide-react30.mjs";
import { X } from "../_libs/lucide-react42.mjs";
// node_modules/.nitro/vite/services/ssr/assets/passwordPolicy-De-HfTps.js
var import_jsx_runtime = require_jsx_runtime();
function PasswordRequirements({ id, rules }) {
	if (!rules.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		id,
		"aria-label": "Password requirements",
		className: "space-y-1 pt-1 text-xs",
		children: rules.map((rule) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: `flex items-center gap-2 ${rule.met ? "text-foreground" : rule.exceeded ? "text-destructive" : "text-muted-foreground"}`,
			children: [
				rule.met ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
					className: "w-3.5 h-3.5 shrink-0 text-primary",
					"aria-hidden": "true"
				}) : rule.exceeded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
					className: "w-3.5 h-3.5 shrink-0",
					"aria-hidden": "true"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, {
					className: "w-3.5 h-3.5 shrink-0",
					"aria-hidden": "true"
				}),
				rule.label,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: rule.met ? "(done)" : rule.exceeded ? "(too long)" : "(missing)"
				})
			]
		}, rule.code))
	});
}
function BreachedPasswordNote() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		className: "mb-4 flex gap-2 p-3 rounded-lg border border-border bg-muted text-sm text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
			className: "w-4 h-4 mt-0.5 shrink-0 text-muted-foreground",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "This password has appeared in a data breach. We recommend changing it to one you don't use anywhere else." })]
	});
}
function passwordRules(policy, password) {
	if (!policy) return [];
	const chars = [...password];
	const rules = [{
		code: "min_length",
		label: `At least ${policy.min_length} characters`,
		met: chars.length >= policy.min_length
	}];
	if (chars.length > policy.max_length) rules.push({
		code: "max_length",
		label: `At most ${policy.max_length} characters`,
		met: false,
		exceeded: true
	});
	if (policy.require_uppercase) rules.push({
		code: "uppercase",
		label: "An uppercase letter",
		met: /\p{Uppercase}/u.test(password)
	});
	if (policy.require_lowercase) rules.push({
		code: "lowercase",
		label: "A lowercase letter",
		met: /\p{Lowercase}/u.test(password)
	});
	if (policy.require_digit) rules.push({
		code: "digit",
		label: "A number (0-9)",
		met: /[0-9]/.test(password)
	});
	if (policy.require_symbol) rules.push({
		code: "symbol",
		label: "A symbol, such as ! or #",
		met: /[^\p{L}\p{N}\s]/u.test(password)
	});
	return rules;
}
var UNMET_POLICY_MESSAGE = "Your password doesn't meet the requirements below.";
function passwordErrorMessage(err, rules, fallback) {
	if (err?.code === "password_policy_violation" && rules.some((rule) => !rule.met)) return UNMET_POLICY_MESSAGE;
	return err?.message || fallback;
}
export { BreachedPasswordNote, PasswordRequirements, UNMET_POLICY_MESSAGE, passwordErrorMessage, passwordRules };
