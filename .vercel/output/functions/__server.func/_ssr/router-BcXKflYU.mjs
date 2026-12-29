import { __toESM } from "../_runtime.mjs";
import { Button, base44, currentUrl, isLocalAuthMode } from "./authReturnTo-CCwKSlWW.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { ErrorComponent, Outlet, redirect, rootRouteId, useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { HeadContent, Link, Scripts, createFileRoute, createRootRoute, createRouter, lazyRouteComponent, useMatch } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { setupRouterSsrQueryIntegration } from "../_libs/@tanstack/react-router-ssr-query+[...].mjs";
import { z } from "../_libs/next-themes.mjs";
import { Toaster } from "../_libs/sonner.mjs";
import { QueryClient } from "../_libs/tanstack__query-core.mjs";
import { queryOptions, useQuery, useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { UserX } from "../_libs/lucide-react39.mjs";
// node_modules/.nitro/vite/services/ssr/assets/localAuth-BmB8s8Sr.js
var ACCOUNTS_KEY = "carebridge.local.accounts";
var SESSION_KEY = "carebridge.local.session";
function readJson(key, fallback) {
	try {
		const value = window.localStorage.getItem(key);
		return value ? JSON.parse(value) : fallback;
	} catch {
		return fallback;
	}
}
function writeJson(key, value) {
	window.localStorage.setItem(key, JSON.stringify(value));
}
async function hashPassword(password) {
	const encoded = new TextEncoder().encode(password);
	const digest = await crypto.subtle.digest("SHA-256", encoded);
	return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function nameFromEmail(email) {
	const name = email.split("@")[0].replace(/[._-]+/g, " ").trim();
	if (!name) return "CareBridge User";
	return name.replace(/\b\w/g, (letter) => letter.toUpperCase());
}
function getLocalAuthUser() {
	const session = readJson(SESSION_KEY, null);
	if (!session?.email) return null;
	return {
		id: session.id,
		email: session.email,
		full_name: session.full_name || nameFromEmail(session.email)
	};
}
async function registerLocalAccount(email, password) {
	const normalizedEmail = email.trim().toLowerCase();
	const accounts = readJson(ACCOUNTS_KEY, {});
	if (accounts[normalizedEmail]) {
		const error = /* @__PURE__ */ new Error("An account with this email already exists");
		error.status = 409;
		throw error;
	}
	accounts[normalizedEmail] = {
		id: `local_${crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}_${Math.random()}`}`,
		email: normalizedEmail,
		full_name: nameFromEmail(normalizedEmail),
		password_hash: await hashPassword(password)
	};
	writeJson(ACCOUNTS_KEY, accounts);
	writeJson(SESSION_KEY, accounts[normalizedEmail]);
	return getLocalAuthUser();
}
async function loginLocalAccount(email, password) {
	const normalizedEmail = email.trim().toLowerCase();
	const account = readJson(ACCOUNTS_KEY, {})[normalizedEmail];
	if (!account || account.password_hash !== await hashPassword(password)) {
		const error = /* @__PURE__ */ new Error("Invalid email or password");
		error.status = 401;
		throw error;
	}
	writeJson(SESSION_KEY, account);
	return getLocalAuthUser();
}
function logoutLocalAccount() {
	window.localStorage.removeItem(SESSION_KEY);
}
// node_modules/.nitro/vite/services/ssr/assets/router-BcXKflYU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function DefaultCatchBoundary({ error }) {
	const router = useRouter();
	const isRoot = useMatch({
		strict: false,
		select: (state) => state.id === rootRouteId
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-2xl flex-col items-center gap-4 py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorComponent, { error }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => router.invalidate(),
				children: "Try again"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				children: isRoot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: "Home"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					onClick: (e) => {
						e.preventDefault();
						window.history.back();
					},
					children: "Go back"
				})
			})]
		})]
	});
}
function NotFound({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-lg flex-col items-center gap-4 py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-6xl font-semibold tracking-tight",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground",
				children: children ?? "The page you are looking for does not exist."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => window.history.back(),
					children: "Go back"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "Start over"
					})
				})]
			})
		]
	});
}
var Toaster$1 = ({ ...props }) => {
	const { theme = "system" } = z();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		theme,
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
/**
* The visitor, resolved once per page load and cached in the router's QueryClient:
* the login gate (src/components/auth/AuthGate.jsx) reads it with
* `context.queryClient.ensureQueryData(authQuery)`, components with `useAuth()`.
* Resolves to `{ user, error }`: an anonymous visitor (no token, or a 401/403) is `{ user: null, error: null }`.
* Anything else, an outage (429, 503) or a request that never got an answer, rejects instead,
* so it is never cached as "signed out" and the next read asks again.
*/
var authQuery = queryOptions({
	queryKey: ["auth", "me"],
	queryFn: async () => {
		if (isLocalAuthMode()) return {
			user: getLocalAuthUser(),
			error: null
		};
		if (!base44.auth.hasToken()) return {
			user: null,
			error: null
		};
		try {
			return {
				user: await base44.auth.me(),
				error: null
			};
		} catch (err) {
			if (err?.data?.extra_data?.reason === "user_not_registered") return {
				user: null,
				error: {
					type: "user_not_registered",
					message: "Not registered"
				}
			};
			if (err?.status === 401 || err?.status === 403) return {
				user: null,
				error: null
			};
			throw err;
		}
	},
	staleTime: Infinity,
	retry: false
});
var AuthContext = (0, import_react.createContext)(null);
/**
* Client-side session state. The server renders every page anonymously and the
* query only runs in the browser after hydration, so the first client render
* matches the server markup. Gate user-specific UI on `isLoadingAuth`.
*/
function AuthProvider({ children }) {
	const queryClient = useQueryClient();
	const { data, error, isPending } = useQuery(authQuery);
	const value = (0, import_react.useMemo)(() => ({
		user: data?.user ?? null,
		isAuthenticated: !!data?.user,
		isLoadingAuth: isPending,
		authError: data?.error ?? (error ? {
			type: "unknown",
			message: error.message ?? "Failed to load session"
		} : null),
		refresh: () => queryClient.fetchQuery({
			...authQuery,
			staleTime: 0
		}),
		logout: () => {
			queryClient.setQueryData(authQuery.queryKey, {
				user: null,
				error: null
			});
			if (isLocalAuthMode()) {
				logoutLocalAccount();
				window.location.assign("/");
				return;
			}
			base44.auth.logout(window.location.origin);
		},
		navigateToLogin: () => base44.auth.redirectToLogin(currentUrl())
	}), [
		data,
		error,
		isPending,
		queryClient
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value,
		children
	});
}
function useAuth() {
	const ctx = (0, import_react.useContext)(AuthContext);
	if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
	return ctx;
}
var SCRIPTS = [];
function Base44Scripts() {
	return (0, import_react.createElement)(import_react.Fragment, null, ...SCRIPTS.map((script, index) => "src" in script ? (0, import_react.createElement)("script", {
		key: index,
		type: script.classic ? void 0 : "module",
		src: script.src
	}) : (0, import_react.createElement)("script", {
		key: index,
		type: "module",
		suppressHydrationWarning: true,
		dangerouslySetInnerHTML: { __html: script.children }
	})));
}
var src_default = "/assets/index-CaQu8m5F.css";
var Route$23 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "CareBridge AI — Bilingual Medical Report Understanding" },
			{
				name: "description",
				content: "CareBridge AI helps families upload medical reports, understand extracted values in English and Urdu, track blood pressure and prepare a doctor summary. Educational demo."
			}
		],
		links: [{
			rel: "stylesheet",
			href: src_default
		}]
	}),
	errorComponent: DefaultCatchBoundary,
	notFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {}),
	shellComponent: RootDocument,
	component: RootComponent
});
function RootComponent() {
	(0, import_react.useEffect)(() => {
		if (!(/* @__PURE__ */ new Set([
			"localhost",
			"127.0.0.1",
			"[::1]"
		])).has(window.location.hostname) || !("serviceWorker" in navigator)) return;
		let active = true;
		const isStaleWorker = (scriptUrl) => {
			try {
				const url = new URL(scriptUrl);
				return url.origin === window.location.origin && url.pathname.endsWith("/sw.js");
			} catch {
				return false;
			}
		};
		async function removeStaleWorker() {
			try {
				const staleRegistrations = (await navigator.serviceWorker.getRegistrations()).filter((registration) => [
					registration.active,
					registration.waiting,
					registration.installing
				].filter(Boolean).some((worker) => isStaleWorker(worker.scriptURL)));
				if (!staleRegistrations.length) return;
				const controlledByStaleWorker = isStaleWorker(navigator.serviceWorker.controller?.scriptURL);
				const removed = await Promise.all(staleRegistrations.map((registration) => registration.unregister()));
				if (active && controlledByStaleWorker && removed.some(Boolean)) window.location.reload();
			} catch (error) {
				console.error("Could not remove the stale local service worker", error);
			}
		}
		removeStaleWorker();
		return () => {
			active = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {})] });
}
function RootDocument({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			"data-react-root": "true",
			children: [
				children,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Base44Scripts, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	});
}
var $$splitComponentImporter$22 = () => import("./routes-Dv4rbzRb.mjs");
var Route$22 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "CareBridge AI — Understand your medical reports" }, {
		name: "description",
		content: "CareBridge AI explains blood, diabetes, kidney, liver and heart reports in English and Urdu, tracks your family's blood pressure and readings, and prepares a one-page summary for your doctor."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
function AuthLayout({ icon: Icon, title, subtitle, footer, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] text-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "h-7 w-7 text-primary-foreground",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl font-bold tracking-tight",
							children: title
						}),
						subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: subtitle
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-sm",
					children
				}),
				footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-center text-sm text-muted-foreground",
					children: footer
				})
			]
		})
	});
}
function UserNotRegistered() {
	const { logout } = useAuth();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: UserX,
		title: "Access not granted",
		subtitle: "Your account is not registered for this app.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-6 text-center text-sm text-foreground",
			children: "Ask the app owner for an invitation, or sign in with a different account."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			className: "h-12 w-full font-medium",
			onClick: logout,
			children: "Sign out"
		})]
	});
}
var NotRegisteredError = class extends Error {};
/**
* The login gate for a pathless layout route (src/routes/_authed.jsx), which gates
* every route under src/routes/_authed/ (their URLs carry no "_authed" segment):
*
*   createFileRoute("/_authed")({ ssr: false, beforeLoad: requireSignedIn, errorComponent: AuthGateError })
*
* TanStack Router's authenticated-routes pattern: beforeLoad reads the visitor from the
* router context (the QueryClient's cached `authQuery`, shared with useAuth()), so a
* child's loader never runs as an anonymous visitor. Signed out → /login with the way
* back; signed in but not a user of this app → the not-registered screen. Children read
* the visitor with `Route.useRouteContext().user`. `ssr: false` — the server is anonymous,
* so these pages render in the browser only, and children inherit that.
*/
async function requireSignedIn({ context, location }) {
	const { user, error } = await context.queryClient.ensureQueryData(authQuery);
	if (user) return { user };
	if (error?.type === "user_not_registered") throw new NotRegisteredError(error.message);
	throw redirect({
		to: "/login",
		search: {
			returnTo: location.href,
			from_url: location.href
		},
		reloadDocument: true
	});
}
function AuthGateError({ error }) {
	return error instanceof NotRegisteredError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserNotRegistered, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DefaultCatchBoundary, { error });
}
var $$splitComponentImporter$21 = () => import("../_authed-C0ArqsqG.mjs");
var $$splitErrorComponentImporter$1 = () => import("../_authed-0nHQEydp.mjs");
var Route$21 = createFileRoute("/_authed")({
	ssr: false,
	beforeLoad: requireSignedIn,
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter$1, "errorComponent"),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("./forgot-password-DXIl3fUM.mjs");
var Route$20 = createFileRoute("/forgot-password")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./login-BeCj_frH.mjs");
var Route$19 = createFileRoute("/login")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./mfa-H2VKqLiU.mjs");
var Route$18 = createFileRoute("/mfa")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./register-Dx-0LvLa.mjs");
var Route$17 = createFileRoute("/register")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./reset-password-CGBH7uQh.mjs");
var Route$16 = createFileRoute("/reset-password")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./welcome-LZw02atc.mjs");
var $$splitErrorComponentImporter = () => import("./welcome-BNaoBcTH.mjs");
var Route$15 = createFileRoute("/welcome")({
	ssr: false,
	beforeLoad: requireSignedIn,
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	head: () => ({ meta: [{ title: "Welcome — CareBridge AI" }] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./dashboard-DLccI97E.mjs");
var Route$14 = createFileRoute("/_authed/dashboard")({
	head: () => ({ meta: [{ title: "Dashboard — CareBridge AI" }] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./doctor-summary-CIiAlhaN.mjs");
var Route$13 = createFileRoute("/_authed/doctor-summary")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./help-kM0BJ3lY.mjs");
var Route$12 = createFileRoute("/_authed/help")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./profiles-uOhHOl7R.mjs");
var Route$11 = createFileRoute("/_authed/profiles")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./reports-Ct4yjfKW.mjs");
var Route$10 = createFileRoute("/_authed/reports")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./settings-D6Tfy53_.mjs");
var Route$9 = createFileRoute("/_authed/settings")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./trends-BpqMXmfi.mjs");
var Route$8 = createFileRoute("/_authed/trends")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./vitals-aB6E4uGZ.mjs");
var Route$7 = createFileRoute("/_authed/vitals")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./category._categoryId-DYjHQc53.mjs");
var Route$6 = createFileRoute("/_authed/category/$categoryId")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./category._categoryId.index-CA7M2CC9.mjs");
var Route$5 = createFileRoute("/_authed/category/$categoryId/")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./category._categoryId.analysis-C7JwcNme.mjs");
var Route$4 = createFileRoute("/_authed/category/$categoryId/analysis")({
	validateSearch: (search) => ({ reportId: typeof search.reportId === "string" ? search.reportId : void 0 }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./category._categoryId.assistant-B4cujHzI.mjs");
var Route$3 = createFileRoute("/_authed/category/$categoryId/assistant")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./category._categoryId.reports-COpRzJvk.mjs");
var Route$2 = createFileRoute("/_authed/category/$categoryId/reports")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./category._categoryId.trends-CC2ff490.mjs");
var Route$1 = createFileRoute("/_authed/category/$categoryId/trends")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./category._categoryId.upload-In9CwJjQ.mjs");
var Route = createFileRoute("/_authed/category/$categoryId/upload")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$22.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$23
});
var AuthedRoute = Route$21.update({
	id: "/_authed",
	getParentRoute: () => Route$23
});
var ForgotPasswordRoute = Route$20.update({
	id: "/forgot-password",
	path: "/forgot-password",
	getParentRoute: () => Route$23
});
var LoginRoute = Route$19.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$23
});
var MfaRoute = Route$18.update({
	id: "/mfa",
	path: "/mfa",
	getParentRoute: () => Route$23
});
var RegisterRoute = Route$17.update({
	id: "/register",
	path: "/register",
	getParentRoute: () => Route$23
});
var ResetPasswordRoute = Route$16.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$23
});
var WelcomeRoute = Route$15.update({
	id: "/welcome",
	path: "/welcome",
	getParentRoute: () => Route$23
});
var AuthedDashboardRoute = Route$14.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AuthedRoute
});
var AuthedDoctorSummaryRoute = Route$13.update({
	id: "/doctor-summary",
	path: "/doctor-summary",
	getParentRoute: () => AuthedRoute
});
var AuthedHelpRoute = Route$12.update({
	id: "/help",
	path: "/help",
	getParentRoute: () => AuthedRoute
});
var AuthedProfilesRoute = Route$11.update({
	id: "/profiles",
	path: "/profiles",
	getParentRoute: () => AuthedRoute
});
var AuthedReportsRoute = Route$10.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => AuthedRoute
});
var AuthedSettingsRoute = Route$9.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AuthedRoute
});
var AuthedTrendsRoute = Route$8.update({
	id: "/trends",
	path: "/trends",
	getParentRoute: () => AuthedRoute
});
var AuthedVitalsRoute = Route$7.update({
	id: "/vitals",
	path: "/vitals",
	getParentRoute: () => AuthedRoute
});
var AuthedCategoryCategoryIdRoute = Route$6.update({
	id: "/category/$categoryId",
	path: "/category/$categoryId",
	getParentRoute: () => AuthedRoute
});
var AuthedCategoryCategoryIdIndexRoute = Route$5.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthedCategoryCategoryIdRoute
});
var AuthedCategoryCategoryIdRouteChildren = {
	AuthedCategoryCategoryIdAnalysisRoute: Route$4.update({
		id: "/analysis",
		path: "/analysis",
		getParentRoute: () => AuthedCategoryCategoryIdRoute
	}),
	AuthedCategoryCategoryIdAssistantRoute: Route$3.update({
		id: "/assistant",
		path: "/assistant",
		getParentRoute: () => AuthedCategoryCategoryIdRoute
	}),
	AuthedCategoryCategoryIdReportsRoute: Route$2.update({
		id: "/reports",
		path: "/reports",
		getParentRoute: () => AuthedCategoryCategoryIdRoute
	}),
	AuthedCategoryCategoryIdTrendsRoute: Route$1.update({
		id: "/trends",
		path: "/trends",
		getParentRoute: () => AuthedCategoryCategoryIdRoute
	}),
	AuthedCategoryCategoryIdUploadRoute: Route.update({
		id: "/upload",
		path: "/upload",
		getParentRoute: () => AuthedCategoryCategoryIdRoute
	}),
	AuthedCategoryCategoryIdIndexRoute
};
var AuthedRouteChildren = {
	AuthedDashboardRoute,
	AuthedDoctorSummaryRoute,
	AuthedHelpRoute,
	AuthedProfilesRoute,
	AuthedReportsRoute,
	AuthedSettingsRoute,
	AuthedTrendsRoute,
	AuthedVitalsRoute,
	AuthedCategoryCategoryIdRoute: AuthedCategoryCategoryIdRoute._addFileChildren(AuthedCategoryCategoryIdRouteChildren)
};
var rootRouteChildren = {
	IndexRoute,
	AuthedRoute: AuthedRoute._addFileChildren(AuthedRouteChildren),
	ForgotPasswordRoute,
	LoginRoute,
	MfaRoute,
	RegisterRoute,
	ResetPasswordRoute,
	WelcomeRoute
};
var routeTree = Route$23._addFileChildren(rootRouteChildren)._addFileTypes();
var createQueryClient = () => new QueryClient({ defaultOptions: { queries: {
	staleTime: 3e4,
	refetchOnWindowFocus: false
} } });
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	const queryClient = createQueryClient();
	const router = createRouter({
		routeTree,
		context: { queryClient },
		defaultPreload: "intent",
		defaultPreloadStaleTime: 0,
		defaultErrorComponent: DefaultCatchBoundary,
		defaultNotFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {}),
		scrollRestoration: true
	});
	setupRouterSsrQueryIntegration({
		router,
		queryClient
	});
	return router;
}
export { AuthGateError, AuthLayout, Route, Route$1, Route$2, Route$3, Route$4, Route$5, Route$6, loginLocalAccount, registerLocalAccount, router_exports, useAuth };
