import { __toESM } from "../_runtime.mjs";
import { useApp } from "./AppContext-BfO6SANY.mjs";
import { useAuth } from "./router-BcXKflYU.mjs";
import { PageHeader } from "./PageHeader-DDYqrvgf.mjs";
import { ConfirmDialog } from "./ConfirmDialog-wAtrP8ot.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { toast } from "../_libs/sonner.mjs";
import { Globe, RotateCcw } from "../_libs/lucide-react17.mjs";
import { LogOut, Settings } from "../_libs/lucide-react23.mjs";
import { Users } from "../_libs/lucide-react40.mjs";
// node_modules/.nitro/vite/services/ssr/assets/settings-D6Tfy53_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SettingsPage() {
	const { t, language, setLanguage, resetDemo, activeProfile } = useApp();
	const { user, logout } = useAuth();
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	const reset = () => {
		resetDemo();
		setConfirmReset(false);
		toast.success("Demo data restored");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: t("signedInAs"),
			title: t("settings"),
			description: user?.email || "",
			icon: Settings
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-heading text-sm font-semibold",
								children: t("language")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[11.5px] text-muted-foreground",
							children: "Urdu switches the interface to a right-to-left layout with Nastaliq typography."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex gap-2",
							children: [{
								value: "en",
								label: "English"
							}, {
								value: "ur",
								label: "اردو"
							}].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setLanguage(option.value),
								"aria-pressed": language === option.value,
								className: `rounded-xl border px-3.5 py-2 text-[12px] font-medium ${language === option.value ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`,
								children: option.label
							}, option.value))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-heading text-sm font-semibold",
								children: t("profiles")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-[11.5px] text-muted-foreground",
							children: [
								t("activeProfile"),
								": ",
								activeProfile?.name || "—"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/profiles",
							className: "mt-3 inline-flex rounded-xl border border-border px-3.5 py-2 text-[12px] font-medium hover:bg-muted",
							children: t("manageProfiles")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-heading text-sm font-semibold",
								children: t("dataControls")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[11.5px] leading-relaxed text-muted-foreground",
							children: t("resetDemoHint")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setConfirmReset(true),
							className: "mt-3 inline-flex items-center gap-2 rounded-xl border border-destructive/30 px-3.5 py-2 text-[12px] font-medium text-destructive hover:bg-destructive/10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }),
								" ",
								t("resetDemo")
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-heading text-sm font-semibold",
								children: t("signOut")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-[11.5px] text-muted-foreground",
							children: ["Signing out keeps this browser's demo data. ", t("securityNote")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => logout(),
							className: "mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" }),
								" ",
								t("signOut")
							]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-[10.5px] leading-relaxed text-muted-foreground",
			children: [
				"Signed in as ",
				user?.email,
				". CareBridge AI stores demo records in this browser only; no backend requests are made in this prototype."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: confirmReset,
			onOpenChange: setConfirmReset,
			title: t("resetDemo"),
			description: t("resetConfirm"),
			confirmLabel: t("resetDemo"),
			onConfirm: reset,
			destructive: true
		})
	] });
}
export { SettingsPage as component };
