import { __toESM } from "../_runtime.mjs";
import { CATEGORIES, getCategory, useApp } from "./AppContext-BfO6SANY.mjs";
import { useProfileData } from "./useProfileData-m2g26gox.mjs";
import { formatDate, longDate } from "./format-p9NLYasY.mjs";
import { StatusBadge } from "./StatusBadge-BYTJKqAJ.mjs";
import { TrendChart } from "./TrendChart-CLMyXKOC.mjs";
import { Disclaimer } from "./Disclaimer-C8-jyqfV.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { Link, useNavigate } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { ArrowRight } from "../_libs/lucide-react4.mjs";
import { Bell, History } from "../_libs/lucide-react5.mjs";
import { ChevronRight } from "../_libs/lucide-react8.mjs";
import { FileText } from "../_libs/lucide-react15.mjs";
import { HeartPulse } from "../_libs/lucide-react18.mjs";
import { Sparkles } from "../_libs/lucide-react32.mjs";
import { Stethoscope } from "../_libs/lucide-react33.mjs";
import { TrendingUp } from "../_libs/lucide-react35.mjs";
import { Upload } from "../_libs/lucide-react37.mjs";
import { Users } from "../_libs/lucide-react40.mjs";
// node_modules/.nitro/vite/services/ssr/assets/dashboard-DLccI97E.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var GOAL_BP = 120;
var REPORT_GOAL = 10;
var READING_GOAL = 20;
var DAYS_GOAL = 60;
var sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
function buildWeek(now) {
	const start = new Date(now);
	start.setHours(0, 0, 0, 0);
	start.setDate(start.getDate() - (start.getDay() + 6) % 7);
	return Array.from({ length: 7 }, (_, i) => {
		const d = new Date(start);
		d.setDate(start.getDate() + i);
		return d;
	});
}
function Radial({ value, goal }) {
	const pct = Math.min(1, goal ? value / goal : 0);
	const n = 40;
	const on = Math.round(pct * n);
	const lines = [];
	const dots = [];
	for (let i = 0; i < n; i++) {
		const a = i / n * 2 * Math.PI;
		const s = Math.sin(a);
		const c = -Math.cos(a);
		lines.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: 72 + 36.6 * s,
			y1: 72 + 36.6 * c,
			x2: 72 + 62.7 * s,
			y2: 72 + 62.7 * c,
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeOpacity: i >= on ? .28 : 1
		}, `l${i}`));
		if (i % 5 === 0) dots.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: 72 + 71.1 * Math.sin(a),
			cy: 72 - 71.1 * Math.cos(a),
			r: "1.3",
			fill: "currentColor",
			fillOpacity: i >= on ? .28 : 1
		}, `d${i}`));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "snap-gauge",
		role: "img",
		"aria-label": `${Math.round(pct * 100)}% of the demo goal`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 144 144",
			"aria-hidden": "true",
			children: [lines, dots]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "snap-pct",
			"aria-hidden": "true",
			children: [Math.round(pct * 100), "%"]
		})]
	});
}
function Strip({ value, goal }) {
	const n = 49;
	const on = Math.round(Math.min(1, value / goal) * n);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "snap-ticks",
		role: "img",
		"aria-label": `${value} of ${goal} demo goal`,
		children: Array.from({ length: n }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "snap-tcell",
			children: [i % 12 === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `snap-mark ${i >= on ? "is-off" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `snap-t ${i >= on ? "is-off" : ""}` })]
		}, i))
	});
}
function Grouped({ value, goal }) {
	const groups = 12;
	const per = 5;
	const total = 60;
	const lit = Math.min(total, Math.round(Math.min(value, goal) / goal * total));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "snap-groups",
		role: "img",
		"aria-label": `${value} of ${goal} demo goal`,
		children: Array.from({ length: groups }, (_, g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "snap-group",
			children: Array.from({ length: per }, (_, j) => {
				const idx = g * per + j;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `snap-t ${idx >= lit ? "is-off" : ""} ${j === 0 ? "is-major" : ""}` }, j);
			})
		}, g))
	});
}
function HealthSnapshot({ profile, reports, vitals }) {
	const { t, language } = useApp();
	const rootRef = (0, import_react.useRef)(null);
	const [entering, setEntering] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)(null);
	const [notifOpen, setNotifOpen] = (0, import_react.useState)(false);
	const notifRef = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		setEntering(true);
		const id = setTimeout(() => setEntering(false), 1600);
		return () => clearTimeout(id);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!notifOpen) return;
		const onKey = (e) => e.key === "Escape" && setNotifOpen(false);
		const onClick = (e) => {
			if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
		};
		document.addEventListener("keydown", onKey);
		document.addEventListener("pointerdown", onClick);
		return () => {
			document.removeEventListener("keydown", onKey);
			document.removeEventListener("pointerdown", onClick);
		};
	}, [notifOpen]);
	const week = (0, import_react.useMemo)(() => buildWeek(/* @__PURE__ */ new Date()), []);
	const todayIndex = (0, import_react.useMemo)(() => week.findIndex((d) => sameDay(d, /* @__PURE__ */ new Date())), [week]);
	const dayValues = (0, import_react.useMemo)(() => week.map((day) => {
		const reading = vitals.find((v) => sameDay(new Date(v.date), day));
		return reading ? reading.systolic : null;
	}), [week, vitals]);
	const trackedDays = (0, import_react.useMemo)(() => {
		const cutoff = /* @__PURE__ */ new Date();
		cutoff.setDate(cutoff.getDate() - DAYS_GOAL);
		const days = /* @__PURE__ */ new Set();
		vitals.forEach((v) => {
			const d = new Date(v.date);
			if (d >= cutoff) days.add(d.toDateString());
		});
		reports.forEach((r) => {
			const d = new Date(r.date);
			if (d >= cutoff) days.add(d.toDateString());
		});
		return days.size;
	}, [vitals, reports]);
	const filled = dayValues.filter((v) => v != null);
	const max = filled.length ? Math.max(...filled) : 0;
	const top = Math.max(GOAL_BP, max) + GOAL_BP * .08;
	const avg = filled.length ? Math.round(filled.reduce((a, b) => a + b, 0) / filled.length) : 0;
	const activeIndex = active != null && dayValues[active] != null ? active : todayIndex;
	const activeValue = dayValues[activeIndex];
	const weekTracked = week.filter((d, i) => i <= todayIndex && (dayValues[i] != null || reports.some((r) => sameDay(new Date(r.date), d)))).length;
	const headline = reports.length === 0 && vitals.length === 0 ? "No health records yet" : weekTracked === 0 ? "No readings logged this week" : `Today, ${weekTracked} of ${todayIndex + 1} days tracked`;
	const metricLabel = activeValue == null ? "No readings" : activeIndex === todayIndex ? `Avg ${avg} / day` : `${week[activeIndex].toLocaleDateString("en-GB", { weekday: "short" })} ${activeValue} mmHg`;
	const recent = reports.slice(0, 3);
	const notifications = [
		reports[0] && {
			text: `${reports[0].title} analysis ready`,
			time: formatDate(reports[0].date),
			unread: true
		},
		vitals[0] && {
			text: `Last BP reading ${vitals[0].systolic}/${vitals[0].diastolic} mmHg`,
			time: formatDate(vitals[0].date),
			unread: false
		},
		{
			text: `${reports.length} reports stored for ${profile?.name || "this profile"}`,
			time: t("demoData"),
			unread: false
		}
	].filter(Boolean);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `snap ${entering ? "snap-enter" : ""}`,
		ref: rootRef,
		"aria-label": "Health snapshot",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "snap-stage",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "snap-head",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "snap-date",
						children: longDate(/* @__PURE__ */ new Date())
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "snap-title",
						children: headline
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "snap-bellwrap",
					ref: notifRef,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "snap-bell",
						"aria-label": "Notifications",
						"aria-haspopup": "dialog",
						"aria-expanded": notifOpen,
						onClick: () => setNotifOpen((v) => !v),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" })
					}), notifOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "snap-notif",
						role: "dialog",
						"aria-label": "Notifications",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "snap-notif-head",
							children: "Notifications"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-3",
							children: notifications.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${n.unread ? "bg-primary" : "bg-transparent"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[12.5px] font-medium leading-snug",
										children: n.text
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-mono text-[10.5px] text-muted-foreground",
										children: n.time
									})]
								})]
							}, n.text))
						})]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "snap-cards",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "snap-kpis",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
							className: "snap-card snap-kpi snap-kpi--radial",
							style: { "--snap-j": 0 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "snap-kpi-body",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "snap-copy",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "snap-label",
											children: t("reports")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "snap-num",
											children: reports.length
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "snap-note",
											children: [
												reports.length,
												" / ",
												REPORT_GOAL,
												" demo report goal"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radial, {
									value: reports.length,
									goal: REPORT_GOAL
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
							className: "snap-card snap-kpi",
							style: { "--snap-j": 1 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "snap-kpi-body",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "snap-label",
										children: t("heartReadings")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "snap-num",
										children: [vitals.length, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["/ ", READING_GOAL] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Strip, {
										value: vitals.length,
										goal: READING_GOAL
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "snap-note",
										children: "User-entered BP readings"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
							className: "snap-card snap-kpi",
							style: { "--snap-j": 2 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "snap-kpi-body",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "snap-label",
										children: t("trackedDays")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "snap-num",
										children: [trackedDays, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
											"/ ",
											DAYS_GOAL,
											" days"
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grouped, {
										value: trackedDays,
										goal: DAYS_GOAL
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "snap-note",
										children: "Days with a record, last 60"
									})
								]
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "snap-main",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "snap-card snap-chart",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "snap-cardhead",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "snap-h3",
									children: [
										t("systolic"),
										" (",
										t("last7Days"),
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "snap-avg",
									"aria-live": "polite",
									children: [
										activeIndex === todayIndex ? "Avg" : "",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: activeValue == null ? "—" : activeValue }),
										" ",
										activeIndex === todayIndex ? "mmHg / day" : "mmHg"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "snap-plotwrap",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "snap-plot",
									style: { "--snap-goal": `${GOAL_BP / top * 100}%` },
									role: "group",
									"aria-label": "Systolic blood pressure this week",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "snap-goal",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Goal ", GOAL_BP] })
									}), week.map((day, i) => {
										const value = dayValues[i];
										const future = i > todayIndex;
										const isActive = i === activeIndex;
										const label = day.toLocaleDateString("en-GB", { weekday: "short" });
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: future,
											className: `snap-col ${isActive ? "is-active" : ""} ${i === todayIndex ? "is-today" : ""} ${future ? "is-future" : ""}`,
											style: {
												"--snap-h": value ? `${value / top * 100}%` : "0%",
												"--snap-i": i
											},
											onMouseEnter: () => !future && value != null && setActive(i),
											onFocus: () => !future && value != null && setActive(i),
											onMouseLeave: () => setActive(null),
											onBlur: () => setActive(null),
											onClick: () => !future && value != null && setActive(i),
											"aria-label": `${day.toLocaleDateString("en-GB", { weekday: "long" })}${i === todayIndex ? " (today)" : ""}, ${value == null ? "no reading" : `${value} mmHg`}`,
											children: [value != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "snap-reveal",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "snap-fill",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "snap-grad" })
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "snap-day",
												"aria-hidden": "true",
												children: label
											})]
										}, day.toISOString());
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "snap-note",
								"aria-live": "polite",
								children: metricLabel
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "snap-card snap-recent",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "snap-h3",
									children: t("recentReports")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/reports",
									className: "text-[11px] font-medium text-primary hover:underline",
									children: t("viewAll")
								})]
							}),
							recent.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "snap-empty",
								children: t("noReports")
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "snap-list",
								children: recent.map((report, i) => {
									const category = getCategory(report.categoryId);
									const Icon = category?.icon || FileText;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "snap-item",
										style: { "--snap-j": i },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/category/$categoryId/analysis",
											params: { categoryId: report.categoryId },
											search: { reportId: report.id },
											className: "snap-row",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "snap-tile",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "snap-item-body",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "snap-item-title",
													children: report.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "snap-item-text",
													children: [
														formatDate(report.date),
														" · ",
														language === "ur" ? category?.nameUr : category?.name
													]
												})]
											})]
										})
									}, report.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/doctor-summary",
								className: "inline-flex items-center gap-1.5 text-[11.5px] font-medium text-primary hover:underline",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { className: "h-3.5 w-3.5" }),
									" ",
									t("doctorSummary"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })
								]
							})
						]
					})]
				})]
			})]
		})
	});
}
function CategoryCards({ reports }) {
	const { t, language } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-5",
		children: CATEGORIES.map((category) => {
			const latest = reports.find((r) => r.categoryId === category.id);
			const marker = latest?.values?.[0];
			const Icon = category.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/category/$categoryId",
				params: { categoryId: category.id },
				className: "group flex flex-col rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent/30",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `grid h-10 w-10 place-items-center rounded-xl ${category.tone.icon}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-heading text-[13.5px] font-semibold leading-snug",
						children: t(category.id)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-[11px] text-muted-foreground",
						children: latest ? formatDate(latest.date) : t("noReports")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex items-end justify-between gap-2",
						children: marker ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate text-[11px] text-muted-foreground",
							children: language === "ur" ? marker.nameUr : marker.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "shrink-0 font-heading text-sm font-semibold",
							children: [
								marker.value,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-normal text-muted-foreground",
									children: marker.unit
								})
							]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-medium text-primary",
							children: t("uploadNewReport")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 min-h-[20px]",
						children: latest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: latest.status })
					})
				]
			}, category.id);
		})
	});
}
function QuickActions() {
	const { t } = useApp();
	const actions = [
		{
			to: "/category/$categoryId/upload",
			params: { categoryId: "blood" },
			label: t("uploadReport"),
			icon: Upload
		},
		{
			to: "/vitals",
			label: t("addReading"),
			icon: HeartPulse
		},
		{
			to: "/reports",
			label: t("reportHistory"),
			icon: History
		},
		{
			to: "/doctor-summary",
			label: t("doctorSummary"),
			icon: Stethoscope
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-3",
		children: actions.map(({ to, params, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to,
			params,
			className: "flex flex-col gap-2 rounded-xl border border-border bg-card p-3 text-start transition-colors hover:border-primary/40 hover:bg-accent/40",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[12px] font-medium leading-snug",
				children: label
			})]
		}, to))
	});
}
function AssistantPreview() {
	const { t, language } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col rounded-2xl border border-border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-heading text-sm font-semibold",
					children: t("aiAssistant")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-muted-foreground",
					children: t("assistantIntro")
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-2",
				children: [{
					en: "What does a low haemoglobin value mean?",
					ur: "ہیموگلوبن کم ہونے کا کیا مطلب ہے؟"
				}, {
					en: "How is HbA1c different from fasting glucose?",
					ur: "ایچ بی اے ون سی اور فاسٹنگ گلوکوز میں کیا فرق ہے؟"
				}].map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/category/$categoryId/assistant",
					params: { categoryId: "diabetes" },
					className: "block rounded-lg border border-border bg-background/60 px-3 py-2 text-[11.5px] leading-snug hover:border-primary/40 hover:bg-accent/40",
					children: language === "ur" ? q.ur : q.en
				}) }, q.en))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/category/$categoryId/assistant",
				params: { categoryId: "diabetes" },
				className: "mt-auto inline-flex items-center gap-1.5 pt-3 text-[11.5px] font-medium text-primary hover:underline",
				children: ["Open assistant ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 rtl:rotate-180" })]
			})
		]
	});
}
function DoctorSummaryPreview({ profile, reports, vitals }) {
	const { t } = useApp();
	const latest = reports[0];
	const latestVital = vitals[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col rounded-2xl border border-border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-heading text-sm font-semibold",
					children: t("doctorSummary")
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-3 space-y-2 text-[11.5px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted-foreground",
							children: t("profile")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "truncate font-medium",
							children: profile?.name || "—"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted-foreground",
							children: t("reports")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-medium",
							children: reports.length
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted-foreground",
							children: t("latestReading")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-medium",
							children: latestVital ? `${latestVital.systolic}/${latestVital.diastolic} mmHg` : "—"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted-foreground",
							children: t("newReport")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "truncate font-medium",
							children: latest?.title || "—"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/doctor-summary",
				className: "mt-auto inline-flex items-center gap-1.5 pt-3 text-[11.5px] font-medium text-primary hover:underline",
				children: [
					t("viewDetails"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 rtl:rotate-180" })
				]
			})
		]
	});
}
function Dashboard() {
	const { t, activeProfile, ready, profiles, welcomed } = useApp();
	const { reports, vitals } = useProfileData();
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (ready && !welcomed) navigate({
			to: "/welcome",
			replace: true
		});
	}, [
		ready,
		welcomed,
		navigate
	]);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-40 animate-pulse rounded-3xl bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-32 animate-pulse rounded-2xl bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-32 animate-pulse rounded-2xl bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-32 animate-pulse rounded-2xl bg-muted" })
			]
		})]
	});
	if (!activeProfile) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-md rounded-2xl border border-border bg-card p-8 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 font-heading text-lg font-semibold",
				children: t("profileRequired")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: profiles.length === 0 ? "Profiles keep reports, readings and chats separate for each family member." : ""
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/profiles",
				className: "mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" }),
					" ",
					t("addFirstProfile")
				]
			})
		]
	});
	const trendData = [...vitals].slice(0, 10).reverse().map((v) => ({
		label: new Date(v.date).toLocaleDateString("en-GB", {
			day: "2-digit",
			month: "short"
		}),
		systolic: v.systolic,
		heartRate: v.heartRate
	}));
	const lastReport = reports[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary via-primary to-[hsl(186_60%_32%)] p-6 text-primary-foreground sm:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute -end-10 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex flex-wrap items-end justify-between gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-medium uppercase tracking-[0.18em] text-primary-foreground/70",
								children: [
									t("activeProfile"),
									" · ",
									activeProfile.relation
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-1.5 font-heading text-2xl font-semibold tracking-tight sm:text-[28px]",
								children: activeProfile.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 max-w-xl text-[13px] leading-relaxed text-primary-foreground/80",
								children: [
									t("tagline"),
									" ",
									lastReport ? `Latest report: ${lastReport.title}, ${formatDate(lastReport.date)}.` : ""
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/category/$categoryId/upload",
							params: { categoryId: "blood" },
							className: "inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[13px] font-semibold text-primary shadow-sm hover:bg-white/90",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4" }),
								" ",
								t("uploadNewReport")
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/vitals",
							className: "inline-flex items-center gap-2 rounded-xl border border-white/40 px-4 py-2.5 text-[13px] font-medium text-primary-foreground hover:bg-white/10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, { className: "h-4 w-4" }),
								" ",
								t("addReading")
							]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HealthSnapshot, {
				profile: activeProfile,
				reports,
				vitals
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex items-end justify-between gap-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-heading text-base font-semibold",
					children: t("category")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[12px] text-muted-foreground",
					children: [
						t("demoData"),
						" · ",
						t("last7Days")
					]
				})] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryCards, { reports })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4 lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-heading text-sm font-semibold",
							children: t("healthTrends")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground",
							children: [
								t("bloodPressure"),
								" · ",
								t("heartRate")
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/trends",
							className: "inline-flex items-center gap-1 text-[11.5px] font-medium text-primary hover:underline",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-3.5 w-3.5" }),
								" ",
								t("viewDetails")
							]
						})]
					}), trendData.length >= 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChart, {
						data: trendData,
						unit: "",
						height: 220,
						series: [{
							key: "systolic",
							name: `${t("systolic")} (mmHg)`,
							color: "hsl(var(--chart-1))"
						}, {
							key: "heartRate",
							name: `${t("heartRate")} (bpm)`,
							color: "hsl(var(--chart-3))"
						}]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-10 text-center text-xs text-muted-foreground",
						children: t("moreReadings")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3 font-heading text-sm font-semibold",
							children: t("quickActions")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickActions, {})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssistantPreview, {})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl border border-border bg-card p-4 lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-heading text-sm font-semibold",
							children: t("recentReports")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/reports",
							className: "text-[11.5px] font-medium text-primary hover:underline",
							children: t("viewAll")
						})]
					}), reports.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-6 text-center text-xs text-muted-foreground",
						children: t("noReports")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: reports.slice(0, 4).map((report) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/category/$categoryId/analysis",
							params: { categoryId: report.categoryId },
							search: { reportId: report.id },
							className: "flex items-center justify-between gap-3 py-2.5 text-[12.5px] hover:text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 truncate font-medium",
								children: report.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 text-[11px] text-muted-foreground",
								children: formatDate(report.date)
							})]
						}) }, report.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DoctorSummaryPreview, {
					profile: activeProfile,
					reports,
					vitals
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-primary" }), " Synthetic demo data"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] text-muted-foreground",
					children: "No real patient information is stored."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {})
		]
	});
}
export { Dashboard as component };
