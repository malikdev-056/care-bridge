import { __toESM } from "../_runtime.mjs";
import { useAuth } from "./router-BcXKflYU.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { Link, useNavigate } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { Activity, ChartLine, Droplet, FlaskConical, ListChecks } from "../_libs/lucide-react2.mjs";
import { ArrowRight } from "../_libs/lucide-react4.mjs";
import { Droplets } from "../_libs/lucide-react13.mjs";
import { FileText } from "../_libs/lucide-react15.mjs";
import { HeartPulse } from "../_libs/lucide-react18.mjs";
import { Languages } from "../_libs/lucide-react19.mjs";
import { ShieldAlert } from "../_libs/lucide-react30.mjs";
import { ShieldCheck } from "../_libs/lucide-react31.mjs";
import { Sparkles } from "../_libs/lucide-react32.mjs";
import { Stethoscope } from "../_libs/lucide-react33.mjs";
import { TrendingUp } from "../_libs/lucide-react35.mjs";
import { Upload } from "../_libs/lucide-react37.mjs";
import { Users } from "../_libs/lucide-react40.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-Dv4rbzRb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var VALUES = [
	{
		label: "Hemoglobin",
		value: "11.2 g/dL",
		range: "12 – 16",
		state: "Low",
		tone: "low"
	},
	{
		label: "White blood cells",
		value: "7.4 ×10⁹/L",
		range: "4 – 11",
		state: "Normal",
		tone: "ok"
	},
	{
		label: "Platelets",
		value: "250 ×10⁹/L",
		range: "150 – 400",
		state: "Normal",
		tone: "ok"
	},
	{
		label: "Fasting glucose",
		value: "118 mg/dL",
		range: "70 – 99",
		state: "Borderline",
		tone: "warn"
	}
];
var TONES = {
	low: "bg-destructive/10 text-destructive",
	ok: "bg-primary/10 text-primary",
	warn: "bg-chart-4/15 text-[hsl(32_85%_32%)]"
};
function ReportPreview() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "absolute -inset-3 -z-10 rounded-[28px] bg-primary/5 blur-xl"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl border border-border bg-card p-5 shadow-[0_24px_60px_-40px_hsl(var(--foreground)/0.45)] sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 border-b border-border pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted-foreground",
								children: "Blood Health · demo report"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 truncate font-heading text-[15px] font-semibold",
								children: "Complete Blood Count"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11.5px] text-muted-foreground",
								children: "Ayesha Khan · 22 Dec 2026"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: VALUES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-[12.5px] font-medium",
								children: item.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-muted-foreground",
								children: ["Ref. ", item.range]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[12px] font-semibold tabular-nums",
								children: item.value
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `rounded-full px-2 py-0.5 text-[10px] font-medium ${TONES[item.tone]}`,
								children: item.state
							})]
						})]
					}, item.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 rounded-2xl bg-muted/70 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted-foreground",
						children: "In plain Urdu"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "urdu-prose mt-1.5 text-[13px] text-foreground",
						dir: "rtl",
						lang: "ur",
						children: "خون میں ہیموگلوبن معمول سے کچھ کم ہے، جس سے تھکاوٹ ہو سکتی ہے۔ باقی قدریں ٹھیک ہیں — اپنے ڈاکٹر سے آئرن کے بارے میں ضرور بات کریں۔"
					})]
				})
			]
		})]
	});
}
var CATEGORIES = [
	{
		icon: Droplet,
		name: "Blood Health",
		text: "Complete blood count, hemoglobin, white cells and platelets — what a low or high result can mean."
	},
	{
		icon: Activity,
		name: "Diabetes Health",
		text: "HbA1c, fasting and random glucose, explained against the ranges that separate normal, prediabetes and diabetes."
	},
	{
		icon: Droplets,
		name: "Kidney Health",
		text: "Creatinine, eGFR and urea in plain words, with what a falling filtration rate means for follow-up."
	},
	{
		icon: FlaskConical,
		name: "Liver Health",
		text: "ALT, AST, bilirubin and albumin — which raised enzymes are worth a conversation with your doctor."
	},
	{
		icon: HeartPulse,
		name: "Heart & Blood Pressure",
		text: "Blood pressure and pulse readings with normal ranges, plus home logging between visits."
	}
];
function CategoryList() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
		children: [CATEGORIES.map(({ icon: Icon, name, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-border bg-card p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-10 w-10 place-items-center rounded-xl bg-accent text-accent-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-4 font-heading text-[15px] font-semibold",
					children: name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-[13px] leading-relaxed text-muted-foreground",
					children: text
				})
			]
		}, name)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col justify-center rounded-2xl border border-dashed border-border bg-background p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-heading text-[13px] font-semibold",
				children: "Not sure which one?"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground",
				children: "Pick the category printed on your report. Each saved report stays with the person it belongs to."
			})]
		})]
	});
}
var FEATURES = [
	{
		icon: ListChecks,
		title: "Every value explained",
		text: "Name, your result, the normal range and one line on what it means — no medical dictionary needed."
	},
	{
		icon: Languages,
		title: "English and اردو",
		text: "Switch the whole app to Urdu at any time; the layout reads right to left and keeps the same detail."
	},
	{
		icon: ShieldAlert,
		title: "Values that need attention",
		text: "Results outside the range are flagged, with what to raise with a doctor and what can wait."
	},
	{
		icon: Users,
		title: "A profile per family member",
		text: "Reports, readings and chats stay separate for each person, so nothing gets mixed up."
	},
	{
		icon: HeartPulse,
		title: "Blood pressure & pulse log",
		text: "Add a home reading in seconds and see whether it sits in the normal, raised or high band."
	},
	{
		icon: TrendingUp,
		title: "Trends between visits",
		text: "Pick a marker and a time range to see how it moved, instead of judging one report on its own."
	},
	{
		icon: FileText,
		title: "All your reports in one list",
		text: "Every saved report is searchable and filterable by category, with its date and values kept."
	},
	{
		icon: Sparkles,
		title: "Ask the assistant",
		text: "Ask a question about a saved report — what a value means, what changed, what to ask your doctor."
	},
	{
		icon: Stethoscope,
		title: "Doctor summary",
		text: "One printable page with recent values, home readings and the questions you want to ask."
	},
	{
		icon: ChartLine,
		title: "One dashboard per person",
		text: "Recent reports, the last reading and the week's snapshot on one screen, for the profile you pick."
	}
];
function FeatureGrid() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
		children: FEATURES.map(({ icon: Icon, title, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-border bg-background p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-4 font-heading text-[15px] font-semibold",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-[13px] leading-relaxed text-muted-foreground",
					children: text
				})
			]
		}, title))
	});
}
var STEPS = [
	{
		icon: Upload,
		title: "Upload your report",
		text: "Choose the report type, then add a PDF or a photo of the printed page."
	},
	{
		icon: Languages,
		title: "Read what it means",
		text: "Every value is shown with its normal range and a plain explanation in English or Urdu."
	},
	{
		icon: Stethoscope,
		title: "Track and share",
		text: "Log home readings, watch the trend, then print a one-page summary for your appointment."
	}
];
function IntroPage() {
	const { isAuthenticated, isLoadingAuth } = useAuth();
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (!isLoadingAuth && isAuthenticated) navigate({
			to: "/dashboard",
			replace: true
		});
	}, [
		isLoadingAuth,
		isAuthenticated,
		navigate
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-heading text-[15px] font-semibold leading-tight",
								children: "CareBridge AI"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-[11px] text-muted-foreground",
								children: "Reports, in plain words"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							className: "rounded-xl px-3.5 py-2 text-[13px] font-medium text-foreground hover:bg-muted",
							children: "Log in"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/register",
							className: "inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-[13px] font-semibold text-primary-foreground hover:bg-primary/90",
							children: "Sign up"
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative overflow-hidden border-b border-border",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_0%,hsl(var(--accent))_0%,transparent_55%)]"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-primary",
								children: "For families · English & اردو"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-4 font-heading text-[32px] font-semibold leading-[1.1] tracking-tight sm:text-[44px]",
								children: [
									"Your medical report,",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"in words you actually understand."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground",
								children: "CareBridge AI reads your blood, diabetes, kidney, liver and heart reports and explains every value in English and Urdu. Keep your family's readings in one place, follow the changes over time, and walk into your appointment with a summary your doctor can read in a minute."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-7 flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/register",
									className: "inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90",
									children: ["Create your account ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/login",
									className: "inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium hover:bg-muted",
									children: "Log in"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 flex items-center gap-2 text-[12px] text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-primary" }), "Helps you understand your results. It does not diagnose or prescribe."]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportPreview, {})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto w-full max-w-6xl px-4 py-14 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-heading text-2xl font-semibold tracking-tight sm:text-[30px]",
							children: "Five kinds of reports, all in one place"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-[14px] leading-relaxed text-muted-foreground",
							children: "Each category knows its own markers, normal ranges and what to watch for — so you are never comparing your result to the wrong chart."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryList, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-y border-border bg-card/60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto w-full max-w-6xl px-4 py-14 sm:px-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-2xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-heading text-2xl font-semibold tracking-tight sm:text-[30px]",
								children: "Everything the app does"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-[14px] leading-relaxed text-muted-foreground",
								children: "One account for the whole family: reports, home readings, trends, questions and the summary you take to the clinic."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureGrid, {})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto w-full max-w-6xl px-4 py-14 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-heading text-2xl font-semibold tracking-tight sm:text-[30px]",
						children: "How it works"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 md:grid-cols-3",
						children: STEPS.map(({ icon: Icon, title, text }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative rounded-2xl border border-border bg-card p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "absolute end-4 top-4 font-heading text-2xl font-semibold text-primary/15",
									children: ["0", index + 1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-4 font-heading text-[15px] font-semibold",
									children: title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-[13px] leading-relaxed text-muted-foreground",
									children: text
								})
							]
						}, title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-[hsl(186_60%_32%)] p-7 text-primary-foreground sm:p-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute -end-12 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex flex-wrap items-center justify-between gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-heading text-2xl font-semibold tracking-tight sm:text-[30px]",
									children: "Start understanding your reports today"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-[13.5px] leading-relaxed text-primary-foreground/85",
									children: "Create an account to keep reports, blood pressure readings and notes together — or log in if you already have one."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/register",
									className: "inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary shadow-sm hover:bg-white/90",
									children: ["Sign up free ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/login",
									className: "inline-flex items-center gap-2 rounded-xl border border-white/50 px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-white/10",
									children: "Log in"
								})]
							})]
						})]
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-[11.5px] text-muted-foreground sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CareBridge AI · English & اردو" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Educational tool for understanding reports — not a diagnosis." })]
				})
			})
		]
	});
}
export { IntroPage as component };
