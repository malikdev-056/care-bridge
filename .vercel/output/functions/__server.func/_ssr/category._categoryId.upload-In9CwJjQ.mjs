import { __toESM } from "../_runtime.mjs";
import { getCategory, useApp } from "./AppContext-BfO6SANY.mjs";
import { reportService } from "./reportService-3Ymql6P1.mjs";
import { ValuesTable } from "./ValuesTable-DJ_k6-Jc.mjs";
import { Disclaimer } from "./Disclaimer-C8-jyqfV.mjs";
import { Route } from "./router-BcXKflYU.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { Link, useNavigate } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { toast } from "../_libs/sonner.mjs";
import { ArrowLeft } from "../_libs/lucide-react3.mjs";
import { FileCheck2 } from "../_libs/lucide-react14.mjs";
import { LoaderCircle } from "../_libs/lucide-react21.mjs";
import { Upload } from "../_libs/lucide-react37.mjs";
import { X } from "../_libs/lucide-react42.mjs";
// node_modules/.nitro/vite/services/ssr/assets/category._categoryId.upload-In9CwJjQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MAX_BYTES = 5242880;
var ALLOWED = [
	"application/pdf",
	"image/png",
	"image/jpeg",
	"image/jpg"
];
function UploadReport() {
	const { categoryId } = Route.useParams();
	const category = getCategory(categoryId);
	const { t, userId, activeProfile, bump } = useApp();
	const navigate = useNavigate();
	const [file, setFile] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [stage, setStage] = (0, import_react.useState)("select");
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [draft, setDraft] = (0, import_react.useState)(null);
	const timer = (0, import_react.useRef)(null);
	const inputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => () => clearInterval(timer.current), []);
	if (!category) return null;
	const pick = (selected) => {
		setError("");
		if (!selected) return;
		if (!(ALLOWED.includes(selected.type) || /\.(pdf|png|jpe?g)$/i.test(selected.name))) {
			setError("Only PDF, PNG and JPG files are supported.");
			return;
		}
		if (selected.size > MAX_BYTES) {
			setError("This file is larger than 5 MB. Choose a smaller file.");
			return;
		}
		setFile(selected);
		setDraft(null);
		setStage("select");
		setProgress(0);
	};
	const start = () => {
		if (!file || !activeProfile) return;
		setStage("uploading");
		setProgress(0);
		let p = 0;
		timer.current = setInterval(() => {
			p += Math.random() * 16 + 9;
			if (p >= 100) {
				clearInterval(timer.current);
				setProgress(100);
				setStage("processing");
				setTimeout(() => {
					setDraft(reportService.createPending(userId, {
						profileId: activeProfile.id,
						categoryId,
						fileName: file.name
					}));
					setStage("review");
				}, 1400);
			} else setProgress(Math.round(p));
		}, 260);
	};
	const save = () => {
		const saved = reportService.save(userId, draft);
		bump();
		toast.success(t("reportSaved"));
		navigate({
			to: "/category/$categoryId/analysis",
			params: { categoryId },
			search: { reportId: saved.id }
		});
	};
	const reset = () => {
		clearInterval(timer.current);
		setFile(null);
		setDraft(null);
		setStage("select");
		setProgress(0);
		setError("");
		if (inputRef.current) inputRef.current.value = "";
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-heading text-base font-semibold",
					children: t("uploadNewReport")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11.5px] text-muted-foreground",
					children: [
						t(category.id),
						" · ",
						t("uploadHint")
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "rounded-full bg-muted px-2.5 py-1 text-[10.5px] font-medium text-muted-foreground",
					children: [
						t("uploadStep"),
						" ",
						stage === "review" ? 2 : 1,
						" ",
						t("ofStep"),
						" 2"
					]
				})]
			}),
			!activeProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] text-amber-900",
				children: [
					t("profileRequired"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/profiles",
						className: "font-semibold underline",
						children: t("addFirstProfile")
					})
				]
			}),
			stage === "select" || stage === "uploading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: "report-file",
						className: "flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background/60 px-4 py-10 text-center transition-colors hover:border-primary/50 hover:bg-accent/20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-3 text-[13px] font-medium",
								children: file ? file.name : t("chooseFile")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 text-[11px] text-muted-foreground",
								children: t("uploadHint")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: inputRef,
								id: "report-file",
								type: "file",
								accept: ".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg",
								className: "sr-only",
								onChange: (e) => pick(e.target.files?.[0])
							})
						]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-[11.5px] font-medium text-destructive",
						children: error
					}),
					file && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background/60 px-3 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-[12px] font-medium",
								children: file.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10.5px] text-muted-foreground",
								children: [
									(file.size / 1024 / 1024).toFixed(2),
									" MB · ",
									file.type || "file"
								]
							})]
						}), stage === "select" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: reset,
							className: "inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-[11px] text-muted-foreground hover:bg-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" }),
								" ",
								t("removeFile")
							]
						})]
					}),
					stage === "uploading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 w-full overflow-hidden rounded-full bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full bg-primary transition-all",
								style: { width: `${progress}%` }
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[11px] text-muted-foreground",
							children: [
								progress,
								"% · ",
								t("processing")
							]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: start,
						disabled: !file || !activeProfile,
						className: "mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4" }),
							" ",
							t("uploadReport")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 rounded-xl bg-muted/60 px-3 py-2 text-[10.5px] leading-relaxed text-muted-foreground",
						children: "Demo mode: the uploaded file is not read, stored or sent anywhere. Extracted values come from a clearly-labelled synthetic fixture so the workflow can be reviewed before the backend is connected."
					})
				]
			}) : stage === "processing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-16 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-7 w-7 animate-spin text-primary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-heading text-sm font-semibold",
						children: t("processing")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 max-w-sm text-[11.5px] leading-relaxed text-muted-foreground",
						children: "Simulating extraction and status checks locally. No OCR or AI model is running in demo mode."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 rounded-2xl border border-border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-600",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-heading text-sm font-semibold",
							children: t("reviewReport")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground",
							children: [
								draft.fileName,
								" · ",
								draft.title,
								" · ",
								t("demoData")
							]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValuesTable, { values: draft.values }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-amber-200 bg-amber-50/80 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold text-amber-900",
							children: t("warnings")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-1 list-disc space-y-1 ps-4 text-[11px] leading-relaxed text-amber-900",
							children: draft.warnings.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: w }, w))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: save,
							className: "rounded-xl bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-primary-foreground",
							children: t("saveReport")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: reset,
							className: "inline-flex items-center gap-1.5 rounded-xl border border-border px-4 py-2.5 text-[12.5px] font-medium hover:bg-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5 rtl:rotate-180" }),
								" ",
								t("chooseFile")
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {})
				]
			})
		]
	});
}
export { UploadReport as component };
