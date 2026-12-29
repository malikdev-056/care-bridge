import { Button, returnToSearch } from "./authReturnTo-CCwKSlWW.mjs";
import { GoogleIcon, signInWithProvider } from "./label-CL5R4_7s.mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { LoaderCircle } from "../_libs/lucide-react21.mjs";
// node_modules/.nitro/vite/services/ssr/assets/parts-A9ktphBK.js
var import_jsx_runtime = require_jsx_runtime();
function AuthError({ children }) {
	if (!children) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "alert",
		className: "mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive",
		children
	});
}
function SubmitButton({ busy, busyLabel, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type: "submit",
		className: "h-12 w-full font-medium",
		disabled: busy,
		...props,
		children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
			className: "mr-2 h-4 w-4 animate-spin",
			"aria-hidden": "true"
		}), busyLabel] }) : children
	});
}
function GoogleButton({ returnTo, onError }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		type: "button",
		variant: "outline",
		className: "mb-6 h-12 w-full text-sm font-medium",
		onClick: () => signInWithProvider("google", returnTo).catch((err) => onError(err.message || "Unable to sign in with Google")),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleIcon, { className: "mr-2 h-5 w-5" }), "Continue with Google"]
	});
}
function OrDivider() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative mb-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 flex items-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full border-t border-border" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative flex justify-center text-xs uppercase",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "bg-card px-3 text-muted-foreground",
				children: "or"
			})
		})]
	});
}
function AuthLink({ to, returnTo, className = "font-medium text-primary hover:underline", children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		search: returnToSearch(returnTo),
		className,
		children
	});
}
export { AuthError, AuthLink, GoogleButton, OrDivider, SubmitButton };
