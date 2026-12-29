import { CATEGORIES, useApp } from "./AppContext-BfO6SANY.mjs";
import { useProfileData } from "./useProfileData-m2g26gox.mjs";
import { formatDate, longDate } from "./format-p9NLYasY.mjs";
import { bpStatus } from "./vitals-Df5_E-6i.mjs";
import { StatusBadge } from "./StatusBadge-BYTJKqAJ.mjs";
import { TrendChart } from "./TrendChart-CLMyXKOC.mjs";
import { PageHeader } from "./PageHeader-DDYqrvgf.mjs";
import { Disclaimer } from "./Disclaimer-C8-jyqfV.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { Download } from "../_libs/lucide-react12.mjs";
import { Stethoscope } from "../_libs/lucide-react33.mjs";
import { require_jspdf_node_min } from "../_libs/jspdf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/doctor-summary-CIiAlhaN.js
var import_jsx_runtime = require_jsx_runtime();
var import_jspdf_node_min = require_jspdf_node_min();
function DoctorSummary() {
	const { t, language, activeProfile } = useApp();
	const { reports, vitals } = useProfileData();
	const latestByCategory = CATEGORIES.map((category) => ({
		category,
		report: reports.find((r) => r.categoryId === category.id)
	})).filter((entry) => entry.report);
	const latestVital = vitals[0];
	const chartData = [...vitals].slice(0, 12).reverse().map((v) => ({
		label: new Date(v.date).toLocaleDateString("en-GB", {
			day: "2-digit",
			month: "short"
		}),
		systolic: v.systolic,
		diastolic: v.diastolic,
		heartRate: v.heartRate
	}));
	const download = () => {
		const doc = new import_jspdf_node_min.jsPDF({
			unit: "pt",
			format: "a4"
		});
		const margin = 44;
		let y = 56;
		doc.setFont("helvetica", "bold");
		doc.setFontSize(17);
		doc.text("CareBridge AI — Doctor Summary (DEMO)", margin, y);
		y += 18;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(9.5);
		doc.setTextColor(120);
		doc.text(`Generated ${(/* @__PURE__ */ new Date()).toLocaleString("en-GB")} · Synthetic demo data — not a real medical record`, margin, y);
		doc.setTextColor(20);
		y += 26;
		doc.setFont("helvetica", "bold");
		doc.setFontSize(11.5);
		doc.text("Profile", margin, y);
		y += 15;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(10.5);
		doc.text(`${activeProfile?.name || "—"} · ${activeProfile?.relation || ""} · ${activeProfile?.sex || ""} · ${activeProfile?.age || "—"} years`, margin, y);
		y += 24;
		doc.setFont("helvetica", "bold");
		doc.setFontSize(11.5);
		doc.text("Latest reports by category", margin, y);
		y += 16;
		doc.setFontSize(10);
		latestByCategory.forEach(({ category, report }) => {
			doc.setFont("helvetica", "bold");
			doc.text(`${category.name} — ${report.title}`, margin, y);
			y += 13;
			doc.setFont("helvetica", "normal");
			const line = report.values.map((v) => `${v.name} ${v.value} ${v.unit} (${v.status})`).join(", ");
			const wrapped = doc.splitTextToSize(`${formatDate(report.date)} · ${line}`, 500);
			doc.text(wrapped, 52, y);
			y += wrapped.length * 12 + 8;
			if (y > 700) {
				doc.addPage();
				y = 56;
			}
		});
		y += 6;
		doc.setFont("helvetica", "bold");
		doc.setFontSize(11.5);
		doc.text("Blood pressure & heart rate", margin, y);
		y += 16;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(10);
		if (latestVital) {
			doc.text(`Latest ${latestVital.systolic}/${latestVital.diastolic} mmHg, ${latestVital.heartRate} bpm (${formatDate(latestVital.date)}) — user-entered`, margin, y);
			y += 14;
			const avgS = Math.round(vitals.reduce((sum, v) => sum + v.systolic, 0) / vitals.length);
			const avgD = Math.round(vitals.reduce((sum, v) => sum + v.diastolic, 0) / vitals.length);
			const avgHr = Math.round(vitals.reduce((sum, v) => sum + v.heartRate, 0) / vitals.length);
			doc.text(`Average across ${vitals.length} readings: ${avgS}/${avgD} mmHg, ${avgHr} bpm`, margin, y);
			y += 14;
		} else {
			doc.text("No readings recorded.", margin, y);
			y += 14;
		}
		y += 12;
		doc.setFont("helvetica", "bold");
		doc.setFontSize(11.5);
		doc.text("Notes", margin, y);
		y += 15;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(10);
		const notes = doc.splitTextToSize("All values in this summary come from clearly-labelled synthetic demo fixtures and user-entered readings. Reference ranges vary by laboratory, age and sex. Please review the original reports before drawing conclusions.", 500);
		doc.text(notes, margin, y);
		y += notes.length * 12 + 18;
		doc.setFont("helvetica", "bold");
		doc.setFontSize(10);
		doc.setTextColor(150, 90, 0);
		const disclaimer = doc.splitTextToSize("This is not a diagnosis. This information is for educational purposes and does not replace advice from a qualified healthcare professional.", 500);
		doc.text(disclaimer, margin, y);
		doc.save(`carebridge-demo-${(activeProfile?.name || "profile").replace(/\s+/g, "-").toLowerCase()}.pdf`);
	};
	if (!activeProfile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: t("profileRequired")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: t("activeProfile"),
		title: t("doctorSummary"),
		description: `${t("summaryFor")} ${activeProfile.name} · ${longDate(/* @__PURE__ */ new Date())}`,
		icon: Stethoscope,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: download,
			className: "inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }),
				" ",
				t("samplePdf")
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[1fr_320px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-heading text-sm font-semibold",
						children: t("profile")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-2 grid gap-2 text-[12px] sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-2 border-b border-border pb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted-foreground",
									children: t("name")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "font-medium",
									children: activeProfile.name
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-2 border-b border-border pb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted-foreground",
									children: t("relation")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "font-medium",
									children: activeProfile.relation
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-2 border-b border-border pb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted-foreground",
									children: t("age")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "font-medium",
									children: activeProfile.age
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-2 border-b border-border pb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted-foreground",
									children: t("sex")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "font-medium",
									children: activeProfile.sex === "male" ? t("male") : t("female")
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-3 font-heading text-sm font-semibold",
						children: t("recentReports")
					}), latestByCategory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("noReports")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: latestByCategory.map(({ category, report }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-xl border border-border bg-background/50 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[12.5px] font-semibold",
										children: [
											t(category.id),
											" · ",
											report.title
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: report.status })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10.5px] text-muted-foreground",
									children: formatDate(report.date)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground",
									children: report.values.map((v) => `${language === "ur" ? v.nameUr : v.name} ${v.value} ${v.unit} (${t(v.status)})`).join(" · ")
								})
							]
						}, category.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-2 font-heading text-sm font-semibold",
						children: t("healthTrends")
					}), chartData.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChart, {
						data: chartData,
						height: 240,
						series: [{
							key: "systolic",
							name: `${t("systolic")} (mmHg)`,
							color: "hsl(var(--chart-1))"
						}, {
							key: "diastolic",
							name: `${t("diastolic")} (mmHg)`,
							color: "hsl(var(--chart-2))"
						}]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("moreReadings")
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-heading text-sm font-semibold",
						children: t("bloodPressure")
					}), latestVital ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 space-y-2 text-[12px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: t("latestReading")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-medium",
									children: [
										latestVital.systolic,
										"/",
										latestVital.diastolic,
										" mmHg"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: t("heartRate")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-medium",
									children: [latestVital.heartRate, " bpm"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: t("status")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: bpStatus(latestVital.systolic, latestVital.diastolic) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10.5px] text-muted-foreground",
								children: [vitals.length, " user-entered readings · not laboratory results."]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: t("noReadings")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-heading text-sm font-semibold",
						children: t("notes")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-[11.5px] leading-relaxed text-muted-foreground",
						children: "Every value in this summary is synthetic demo data or a user-entered reading. Reference ranges vary by laboratory, age and sex — review the original reports before drawing conclusions."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {})
			]
		})]
	})] });
}
export { DoctorSummary as component };
