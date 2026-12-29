import { __toESM } from "../_runtime.mjs";
import { useApp } from "./AppContext-BfO6SANY.mjs";
import { useProfileData, vitalsService } from "./useProfileData-m2g26gox.mjs";
import { BP_ADVICE, bpStatus } from "./vitals-Df5_E-6i.mjs";
import { formatDateTime, toLocalInputValue } from "./format-p9NLYasY.mjs";
import { StatusBadge } from "./StatusBadge-BYTJKqAJ.mjs";
import { TrendChart } from "./TrendChart-CLMyXKOC.mjs";
import { PageHeader } from "./PageHeader-DDYqrvgf.mjs";
import { Disclaimer } from "./Disclaimer-C8-jyqfV.mjs";
import { EmptyState } from "./EmptyState-DElzNfIJ.mjs";
import { ConfirmDialog } from "./ConfirmDialog-wAtrP8ot.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { toast } from "../_libs/sonner.mjs";
import { HeartPulse } from "../_libs/lucide-react18.mjs";
import { Plus } from "../_libs/lucide-react28.mjs";
import { Trash2 } from "../_libs/lucide-react34.mjs";
// node_modules/.nitro/vite/services/ssr/assets/vitals-aB6E4uGZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var initialForm = () => ({
	systolic: "",
	diastolic: "",
	heartRate: "",
	date: toLocalInputValue(),
	note: ""
});
function VitalsPage() {
	const { t, language, userId, activeProfile, bump } = useApp();
	const { vitals } = useProfileData("heart");
	const [form, setForm] = (0, import_react.useState)(initialForm);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	const update = (key, value) => {
		setForm((prev) => ({
			...prev,
			[key]: value
		}));
		setErrors((prev) => ({
			...prev,
			[key]: void 0
		}));
	};
	const validate = () => {
		const next = {};
		const s = Number(form.systolic);
		const d = Number(form.diastolic);
		const hr = Number(form.heartRate);
		if (!form.systolic) next.systolic = "Systolic is required.";
		else if (s < 60 || s > 260) next.systolic = "Enter a value between 60 and 260 mmHg.";
		if (!form.diastolic) next.diastolic = "Diastolic is required.";
		else if (d < 40 || d > 160) next.diastolic = "Enter a value between 40 and 160 mmHg.";
		if (!form.heartRate) next.heartRate = "Heart rate is required.";
		else if (hr < 30 || hr > 220) next.heartRate = "Enter a value between 30 and 220 bpm.";
		if (!form.date) next.date = "Date and time are required.";
		if (!next.systolic && !next.diastolic && s <= d) next.systolic = "Systolic should be higher than diastolic.";
		setErrors(next);
		return Object.keys(next).length === 0;
	};
	const save = (e) => {
		e.preventDefault();
		if (!activeProfile || !validate()) return;
		vitalsService.create(userId, {
			profileId: activeProfile.id,
			systolic: form.systolic,
			diastolic: form.diastolic,
			heartRate: form.heartRate,
			date: new Date(form.date).toISOString(),
			note: form.note.trim()
		});
		bump();
		setForm(initialForm());
		toast.success(t("readingSaved"));
	};
	const remove = () => {
		if (pendingDelete) {
			vitalsService.remove(userId, pendingDelete.id);
			bump();
		}
		setPendingDelete(null);
	};
	const latest = vitals[0];
	const latestStatus = latest ? bpStatus(latest.systolic, latest.diastolic) : null;
	const chartData = [...vitals].slice(0, 14).reverse().map((v) => ({
		label: new Date(v.date).toLocaleDateString("en-GB", {
			day: "2-digit",
			month: "short"
		}),
		systolic: v.systolic,
		diastolic: v.diastolic,
		heartRate: v.heartRate
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: t("activeProfile"),
			title: t("heartReadings"),
			description: `${activeProfile?.name || "—"} · ${t("vitalType")}`,
			icon: HeartPulse
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-[340px_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: save,
				className: "h-fit rounded-2xl border border-border bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-3 font-heading text-sm font-semibold",
						children: t("enterReading")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [{
							key: "systolic",
							label: t("systolic"),
							placeholder: "120"
						}, {
							key: "diastolic",
							label: t("diastolic"),
							placeholder: "80"
						}].map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								htmlFor: field.key,
								className: "mb-1 block text-[11px] font-medium",
								children: [
									field.label,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "mmHg"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: field.key,
								inputMode: "numeric",
								value: form[field.key],
								onChange: (e) => update(field.key, e.target.value.replace(/[^\d]/g, "")),
								placeholder: field.placeholder,
								className: "w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
							}),
							errors[field.key] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-destructive",
								children: errors[field.key]
							})
						] }, field.key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								htmlFor: "heartRate",
								className: "mb-1 block text-[11px] font-medium",
								children: [
									t("heartRate"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "bpm"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "heartRate",
								inputMode: "numeric",
								value: form.heartRate,
								onChange: (e) => update("heartRate", e.target.value.replace(/[^\d]/g, "")),
								placeholder: "76",
								className: "w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
							}),
							errors.heartRate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-destructive",
								children: errors.heartRate
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "date",
								className: "mb-1 block text-[11px] font-medium",
								children: t("dateTime")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "date",
								type: "datetime-local",
								value: form.date,
								onChange: (e) => update("date", e.target.value),
								className: "w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
							}),
							errors.date && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10px] text-destructive",
								children: errors.date
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							htmlFor: "note",
							className: "mb-1 block text-[11px] font-medium",
							children: [
								t("notes"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "(optional)"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "note",
							rows: 2,
							value: form.note,
							onChange: (e) => update("note", e.target.value),
							className: "w-full resize-none rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: !activeProfile,
						className: "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-primary-foreground disabled:opacity-50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }),
							" ",
							t("addReading")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-[10px] leading-relaxed text-muted-foreground",
						children: "Readings are user-entered and are not laboratory reports."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					latest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10.5px] uppercase tracking-wide text-muted-foreground",
								children: t("latestReading")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-heading text-2xl font-semibold",
								children: [
									latest.systolic,
									"/",
									latest.diastolic,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ms-1.5 text-[11px] font-normal text-muted-foreground",
										children: "mmHg"
									})
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-end",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10.5px] uppercase tracking-wide text-muted-foreground",
										children: t("heartRate")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-heading text-lg font-semibold",
										children: [latest.heartRate, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ms-1 text-[10px] font-normal text-muted-foreground",
											children: "bpm"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: latestStatus })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 rounded-xl bg-accent/50 px-3 py-2 text-[11.5px] leading-relaxed text-accent-foreground",
							children: BP_ADVICE[latestStatus][language === "ur" ? "ur" : "en"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-2 font-heading text-sm font-semibold",
							children: [
								t("bloodPressure"),
								" · ",
								t("heartRate")
							]
						}), chartData.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChart, {
							data: chartData,
							height: 260,
							series: [
								{
									key: "systolic",
									name: `${t("systolic")} (mmHg)`,
									color: "hsl(var(--chart-1))"
								},
								{
									key: "diastolic",
									name: `${t("diastolic")} (mmHg)`,
									color: "hsl(var(--chart-2))"
								},
								{
									key: "heartRate",
									name: `${t("heartRate")} (bpm)`,
									color: "hsl(var(--chart-3))"
								}
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							icon: HeartPulse,
							title: t("noReadings"),
							description: t("moreReadings")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-heading text-sm font-semibold",
								children: [
									t("records"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted-foreground",
										children: [
											"(",
											vitals.length,
											")"
										]
									})
								]
							})
						}), vitals.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-4 pb-4 text-xs text-muted-foreground",
							children: t("noReadings")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-h-[360px] overflow-y-auto border-t border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y divide-border",
								children: vitals.map((reading) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center justify-between gap-3 px-4 py-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[12.5px] font-medium",
												children: [
													reading.systolic,
													"/",
													reading.diastolic,
													" mmHg · ",
													reading.heartRate,
													" bpm"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10.5px] text-muted-foreground",
												children: [
													formatDateTime(reading.date),
													" · ",
													t("vitalType")
												]
											}),
											reading.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 truncate text-[10.5px] text-muted-foreground",
												children: reading.note
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex shrink-0 items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: bpStatus(reading.systolic, reading.diastolic) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPendingDelete(reading),
											"aria-label": "Delete reading",
											className: "grid h-7 w-7 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
										})]
									})]
								}, reading.id))
							})
						})]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: !!pendingDelete,
			onOpenChange: (open) => !open && setPendingDelete(null),
			title: t("delete"),
			description: t("deleteConfirm"),
			confirmLabel: t("delete"),
			onConfirm: remove,
			destructive: true
		})
	] });
}
export { VitalsPage as component };
