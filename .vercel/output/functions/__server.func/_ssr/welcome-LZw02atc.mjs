import { useAuth } from "./router-BcXKflYU.mjs";
import { preferencesService } from "./preferencesService-BpiRuIr2.mjs";
import { useNavigate } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { ArrowRight } from "../_libs/lucide-react4.mjs";
import { FileText } from "../_libs/lucide-react15.mjs";
import { HeartPulse } from "../_libs/lucide-react18.mjs";
import { Languages } from "../_libs/lucide-react19.mjs";
import { Stethoscope } from "../_libs/lucide-react33.mjs";
import { Upload } from "../_libs/lucide-react37.mjs";
import { Users } from "../_libs/lucide-react40.mjs";
// node_modules/.nitro/vite/services/ssr/assets/welcome-LZw02atc.js
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	{
		icon: Users,
		title: "Two family profiles are ready",
		text: "Ayesha and Bilal Khan already have reports, readings and trends. Switch between them from the top bar."
	},
	{
		icon: Upload,
		title: "Walk through a report",
		text: "Open any category, upload a PDF or photo, and review the extracted values before saving."
	},
	{
		icon: Languages,
		title: "Flip everything to Urdu",
		text: "The EN / اردو switch changes the whole screen and reads right to left."
	},
	{
		icon: Stethoscope,
		title: "Finish at the doctor summary",
		text: "The last screen collects recent values into one printable page — the best place to end a demo."
	}
];
function WelcomePage() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const firstName = (user?.full_name || "").split(" ").filter(Boolean)[0];
	function enterDashboard() {
		if (user?.id) preferencesService.update(user.id, { welcomed: true });
		navigate({
			to: "/dashboard",
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_0%,hsl(var(--accent))_0%,transparent_60%)]"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-4 py-12 sm:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-60px_hsl(var(--foreground)/0.5)] sm:p-9",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground",
							children: "CareBridge AI"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-heading text-[13px] font-semibold",
							children: "A quick tour before you start"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-6 font-heading text-[26px] font-semibold leading-tight tracking-tight sm:text-[32px]",
						children: firstName ? `Welcome, ${firstName}.` : "Welcome to CareBridge AI."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-xl text-[14px] leading-relaxed text-muted-foreground",
						children: "Here is how CareBridge AI helps you read a lab report, keep home readings in one place and prepare for a doctor visit. Two family profiles are already filled in, so you can try every screen right away."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 grid gap-3 sm:grid-cols-2",
						children: STEPS.map(({ icon: Icon, title, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl border border-border bg-background p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-heading text-[13px] font-semibold",
									children: title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-[12px] leading-relaxed text-muted-foreground",
									children: text
								})
							]
						}, title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: enterDashboard,
							className: "inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90",
							children: ["Enter my dashboard ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 text-primary" }), "Educational demo — not a diagnosis."]
						})]
					})
				]
			})
		})]
	});
}
export { WelcomePage as component };
