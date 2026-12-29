import { useApp } from "./AppContext-BfO6SANY.mjs";
import { PageHeader } from "./PageHeader-DDYqrvgf.mjs";
import { Disclaimer } from "./Disclaimer-C8-jyqfV.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { CircleHelp } from "../_libs/lucide-react10.mjs";
import { LayoutGrid, MessageCircleQuestion } from "../_libs/lucide-react20.mjs";
import { ShieldAlert } from "../_libs/lucide-react30.mjs";
import { Upload } from "../_libs/lucide-react37.mjs";
// node_modules/.nitro/vite/services/ssr/assets/help-kM0BJ3lY.js
var import_jsx_runtime = require_jsx_runtime();
var FAQS = [
	{
		q: "Does CareBridge AI diagnose conditions?",
		a: "No. It explains what a report value means in educational language and tracks readings over time. It never diagnoses, prescribes or suggests dosages."
	},
	{
		q: "Where does the demo data come from?",
		a: "All reports, readings and assistant replies are synthetic fixtures generated in this browser. No real patient information is used or stored."
	},
	{
		q: "Why do reference ranges differ from my report?",
		a: "Ranges vary by laboratory, age, sex and method. Always compare with the range printed on your own report."
	},
	{
		q: "What happens to uploaded files?",
		a: "In this prototype the file is validated in the browser and never uploaded, stored or sent anywhere. The extracted values are demo fixtures."
	},
	{
		q: "Can I use it for a family member?",
		a: "Yes. Add a family profile and switch between profiles in the header. Reports, readings, trends and chats stay separate per profile."
	}
];
function HelpPage() {
	const { t } = useApp();
	const sections = [
		{
			icon: Upload,
			title: t("helpUploadTitle"),
			body: t("helpUploadBody")
		},
		{
			icon: LayoutGrid,
			title: t("helpCategoryTitle"),
			body: t("helpCategoryBody")
		},
		{
			icon: ShieldAlert,
			title: t("helpLimitsTitle"),
			body: t("helpLimitsBody")
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: t("appName"),
			title: t("help"),
			description: t("tagline"),
			icon: CircleHelp
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 md:grid-cols-3",
			children: sections.map(({ icon: Icon, title, body }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-border bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2.5 font-heading text-sm font-semibold",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-[11.5px] leading-relaxed text-muted-foreground",
						children: body
					})
				]
			}, title))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-4 rounded-2xl border border-border bg-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircleQuestion, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-heading text-sm font-semibold",
					children: "Frequently asked"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-3 divide-y divide-border",
				children: FAQS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-3 first:pt-0 last:pb-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-[12.5px] font-medium",
						children: item.q
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 text-[11.5px] leading-relaxed text-muted-foreground",
						children: item.a
					})]
				}, item.q))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-heading text-sm font-semibold",
					children: "Support"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-[11.5px] leading-relaxed text-muted-foreground",
					children: "This demo does not include a support channel yet. For urgent symptoms, contact your local emergency service (Rescue 1122 in Pakistan) or the nearest emergency department."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {})]
		})
	] });
}
export { HelpPage as component };
