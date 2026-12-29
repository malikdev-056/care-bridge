import { __toESM } from "../_runtime.mjs";
import { clsx, cva } from "../_libs/class-variance-authority+clsx.mjs";
import { twMerge } from "../_libs/tailwind-merge.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { Slot } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { createClient, getAccessToken } from "../_libs/@base44/sdk.mjs";
// node_modules/.nitro/vite/services/ssr/assets/utils-C7v5BdHf.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
// node_modules/.nitro/vite/services/ssr/assets/button-CUnuFrCk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
// node_modules/.nitro/vite/services/ssr/assets/authReturnTo-CCwKSlWW.js
var isBrowser = typeof window !== "undefined";
var isClearAccessTokenRequested = () => isBrowser && new URLSearchParams(window.location.search).get("clear_access_token") === "true";
var readAccessToken = () => {
	if (!isBrowser) return null;
	try {
		if (isClearAccessTokenRequested()) {
			const { localStorage } = window;
			if (localStorage == null) return null;
			try {
				localStorage.removeItem("base44_access_token");
				localStorage.removeItem("token");
			} catch (error) {
				if (error?.name !== "SecurityError") throw error;
			}
			if (localStorage.getItem("base44_access_token") || localStorage.getItem("token")) throw new Error("Could not clear the previous session");
		}
		return getAccessToken();
	} catch (error) {
		if (error?.name === "SecurityError") return null;
		throw error;
	}
};
function getAppParams() {
	return {
		appId: void 0,
		token: readAccessToken(),
		functionsVersion: isBrowser && new URLSearchParams(window.location.search).get("functions_version")?.trim() || void 0,
		appBaseUrl: void 0
	};
}
function isLocalAuthMode() {
	if (!isBrowser) return false;
	const hostname = window.location.hostname;
	const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
	const { appId } = getAppParams();
	return isLocalhost && !/^[a-f0-9]{24}$/i.test(appId);
}
var { appId, token, functionsVersion, appBaseUrl } = getAppParams();
var base44 = createClient({
	appId,
	token: token ?? void 0,
	functionsVersion,
	serverUrl: "",
	appBaseUrl,
	analytics: { enabled: /^[a-f0-9]{24}$/i.test(appId) }
});
var AUTH_PAGES = /* @__PURE__ */ new Set([
	"/login",
	"/register",
	"/forgot-password",
	"/reset-password"
]);
function safeReturnTo(search) {
	if (typeof window === "undefined") return "/";
	const params = new URLSearchParams(search ?? window.location.search);
	return sanitizeReturnTo(params.get("returnTo") || params.get("from_url"));
}
function sanitizeReturnTo(raw) {
	if (!raw || typeof window === "undefined") return "/";
	try {
		const url = new URL(raw, window.location.origin);
		if (url.origin !== window.location.origin) return "/";
		for (const p of [
			"access_token",
			"clear_access_token",
			"app_id",
			"app_base_url",
			"functions_version",
			"from_url",
			"returnTo"
		]) url.searchParams.delete(p);
		if (AUTH_PAGES.has(url.pathname.replace(/\/+$/, "") || "/")) return "/";
		const path = url.pathname + url.search;
		if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return "/";
		return path;
	} catch {
		return "/";
	}
}
function currentPath() {
	if (typeof window === "undefined") return "/";
	return sanitizeReturnTo(window.location.pathname + window.location.search);
}
function currentUrl() {
	if (typeof window === "undefined") return "/";
	return window.location.origin + currentPath();
}
function returnToSearch(returnTo) {
	return returnTo && returnTo !== "/" ? { returnTo } : {};
}
export { Button, base44, cn, currentUrl, getAppParams, isLocalAuthMode, returnToSearch, safeReturnTo };
