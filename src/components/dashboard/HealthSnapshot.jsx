import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bell, FileText, Stethoscope, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getCategory } from "@/config/categories";
import { formatDate, longDate } from "@/lib/format";
import "@/styles/snapshot.css";

const GOAL_BP = 120;
const REPORT_GOAL = 10;
const READING_GOAL = 20;
const DAYS_GOAL = 60;

const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

function buildWeek(now) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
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
    const a = (i / n) * 2 * Math.PI;
    const s = Math.sin(a);
    const c = -Math.cos(a);
    lines.push(
      <line
        key={`l${i}`}
        x1={72 + 36.6 * s}
        y1={72 + 36.6 * c}
        x2={72 + 62.7 * s}
        y2={72 + 62.7 * c}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity={i >= on ? 0.28 : 1}
      />
    );
    if (i % 5 === 0) {
      dots.push(
        <circle
          key={`d${i}`}
          cx={72 + 71.1 * Math.sin(a)}
          cy={72 - 71.1 * Math.cos(a)}
          r="1.3"
          fill="currentColor"
          fillOpacity={i >= on ? 0.28 : 1}
        />
      );
    }
  }
  return (
    <div className="snap-gauge" role="img" aria-label={`${Math.round(pct * 100)}% of the demo goal`}>
      <svg viewBox="0 0 144 144" aria-hidden="true">
        {lines}
        {dots}
      </svg>
      <span className="snap-pct" aria-hidden="true">
        {Math.round(pct * 100)}%
      </span>
    </div>
  );
}

function Strip({ value, goal }) {
  const n = 49;
  const on = Math.round(Math.min(1, value / goal) * n);
  return (
    <div className="snap-ticks" role="img" aria-label={`${value} of ${goal} demo goal`}>
      {Array.from({ length: n }, (_, i) => (
        <span className="snap-tcell" key={i}>
          {i % 12 === 0 && <span className={`snap-mark ${i >= on ? "is-off" : ""}`} />}
          <span className={`snap-t ${i >= on ? "is-off" : ""}`} />
        </span>
      ))}
    </div>
  );
}

function Grouped({ value, goal }) {
  const groups = 12;
  const per = 5;
  const total = groups * per;
  const lit = Math.min(total, Math.round((Math.min(value, goal) / goal) * total));
  return (
    <div className="snap-groups" role="img" aria-label={`${value} of ${goal} demo goal`}>
      {Array.from({ length: groups }, (_, g) => (
        <span className="snap-group" key={g}>
          {Array.from({ length: per }, (_, j) => {
            const idx = g * per + j;
            return (
              <span
                key={j}
                className={`snap-t ${idx >= lit ? "is-off" : ""} ${j === 0 ? "is-major" : ""}`}
              />
            );
          })}
        </span>
      ))}
    </div>
  );
}

export default function HealthSnapshot({ profile, reports, vitals }) {
  const { t, language } = useApp();
  const rootRef = useRef(null);
  const [entering, setEntering] = useState(false);
  const [active, setActive] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  useLayoutEffect(() => {
    setEntering(true);
    const id = setTimeout(() => setEntering(false), 1600);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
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

  const week = useMemo(() => buildWeek(new Date()), []);
  const todayIndex = useMemo(() => week.findIndex((d) => sameDay(d, new Date())), [week]);

  const dayValues = useMemo(
    () =>
      week.map((day) => {
        const reading = vitals.find((v) => sameDay(new Date(v.date), day));
        return reading ? reading.systolic : null;
      }),
    [week, vitals]
  );

  const trackedDays = useMemo(() => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - DAYS_GOAL);
    const days = new Set();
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
  const top = Math.max(GOAL_BP, max) + GOAL_BP * 0.08;
  const avg = filled.length ? Math.round(filled.reduce((a, b) => a + b, 0) / filled.length) : 0;
  const activeIndex = active != null && dayValues[active] != null ? active : todayIndex;
  const activeValue = dayValues[activeIndex];

  const weekTracked = week.filter(
    (d, i) =>
      i <= todayIndex &&
      (dayValues[i] != null || reports.some((r) => sameDay(new Date(r.date), d)))
  ).length;

  const headline =
    reports.length === 0 && vitals.length === 0
      ? "No health records yet"
      : weekTracked === 0
        ? "No readings logged this week"
        : `Today, ${weekTracked} of ${todayIndex + 1} days tracked`;

  const metricLabel =
    activeValue == null
      ? "No readings"
      : activeIndex === todayIndex
        ? `Avg ${avg} / day`
        : `${week[activeIndex].toLocaleDateString("en-GB", { weekday: "short" })} ${activeValue} mmHg`;

  const recent = reports.slice(0, 3);

  const notifications = [
    reports[0] && {
      text: `${reports[0].title} analysis ready`,
      time: formatDate(reports[0].date),
      unread: true,
    },
    vitals[0] && {
      text: `Last BP reading ${vitals[0].systolic}/${vitals[0].diastolic} mmHg`,
      time: formatDate(vitals[0].date),
      unread: false,
    },
    {
      text: `${reports.length} reports stored for ${profile?.name || "this profile"}`,
      time: t("demoData"),
      unread: false,
    },
  ].filter(Boolean);

  return (
    <section className={`snap ${entering ? "snap-enter" : ""}`} ref={rootRef} aria-label="Health snapshot">
      <div className="snap-stage">
        <header className="snap-head">
          <div className="min-w-0">
            <p className="snap-date">{longDate(new Date())}</p>
            <h2 className="snap-title">{headline}</h2>
          </div>
          <div className="snap-bellwrap" ref={notifRef}>
            <button
              type="button"
              className="snap-bell"
              aria-label="Notifications"
              aria-haspopup="dialog"
              aria-expanded={notifOpen}
              onClick={() => setNotifOpen((v) => !v)}
            >
              <Bell className="h-4 w-4" />
            </button>
            {notifOpen && (
              <div className="snap-notif" role="dialog" aria-label="Notifications">
                <p className="snap-notif-head">Notifications</p>
                <ul className="space-y-3">
                  {notifications.map((n) => (
                    <li key={n.text} className="flex gap-2.5">
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          n.unread ? "bg-primary" : "bg-transparent"
                        }`}
                      />
                      <span className="min-w-0">
                        <span className="block text-[12.5px] font-medium leading-snug">{n.text}</span>
                        <span className="block font-mono text-[10.5px] text-muted-foreground">{n.time}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </header>

        <div className="snap-cards">
          <div className="snap-kpis">
            <article className="snap-card snap-kpi snap-kpi--radial" style={{ "--snap-j": 0 }}>
              <div className="snap-kpi-body">
                <div className="snap-copy">
                  <p className="snap-label">{t("reports")}</p>
                  <p className="snap-num">{reports.length}</p>
                  <p className="snap-note">
                    {reports.length} / {REPORT_GOAL} demo report goal
                  </p>
                </div>
                <Radial value={reports.length} goal={REPORT_GOAL} />
              </div>
            </article>

            <article className="snap-card snap-kpi" style={{ "--snap-j": 1 }}>
              <div className="snap-kpi-body">
                <p className="snap-label">{t("heartReadings")}</p>
                <p className="snap-num">
                  {vitals.length}
                  <small>/ {READING_GOAL}</small>
                </p>
                <Strip value={vitals.length} goal={READING_GOAL} />
                <p className="snap-note">User-entered BP readings</p>
              </div>
            </article>

            <article className="snap-card snap-kpi" style={{ "--snap-j": 2 }}>
              <div className="snap-kpi-body">
                <p className="snap-label">{t("trackedDays")}</p>
                <p className="snap-num">
                  {trackedDays}
                  <small>/ {DAYS_GOAL} days</small>
                </p>
                <Grouped value={trackedDays} goal={DAYS_GOAL} />
                <p className="snap-note">Days with a record, last 60</p>
              </div>
            </article>
          </div>

          <div className="snap-main">
            <article className="snap-card snap-chart">
              <div className="snap-cardhead">
                <h3 className="snap-h3">{t("systolic")} ({t("last7Days")})</h3>
                <span className="snap-avg" aria-live="polite">
                  {activeIndex === todayIndex ? "Avg" : ""} <b>{activeValue == null ? "—" : activeValue}</b>{" "}
                  {activeIndex === todayIndex ? "mmHg / day" : "mmHg"}
                </span>
              </div>
              <div className="snap-plotwrap">
                <div
                  className="snap-plot"
                  style={{ "--snap-goal": `${(GOAL_BP / top) * 100}%` }}
                  role="group"
                  aria-label="Systolic blood pressure this week"
                >
                  <div className="snap-goal" aria-hidden="true">
                    <span>Goal {GOAL_BP}</span>
                  </div>
                  {week.map((day, i) => {
                    const value = dayValues[i];
                    const future = i > todayIndex;
                    const isActive = i === activeIndex;
                    const label = day.toLocaleDateString("en-GB", { weekday: "short" });
                    return (
                      <button
                        key={day.toISOString()}
                        type="button"
                        disabled={future}
                        className={`snap-col ${isActive ? "is-active" : ""} ${i === todayIndex ? "is-today" : ""} ${
                          future ? "is-future" : ""
                        }`}
                        style={{ "--snap-h": value ? `${(value / top) * 100}%` : "0%", "--snap-i": i }}
                        onMouseEnter={() => !future && value != null && setActive(i)}
                        onFocus={() => !future && value != null && setActive(i)}
                        onMouseLeave={() => setActive(null)}
                        onBlur={() => setActive(null)}
                        onClick={() => !future && value != null && setActive(i)}
                        aria-label={`${day.toLocaleDateString("en-GB", { weekday: "long" })}${
                          i === todayIndex ? " (today)" : ""
                        }, ${value == null ? "no reading" : `${value} mmHg`}`}
                      >
                        {value != null && (
                          <span className="snap-reveal">
                            <span className="snap-fill">
                              <span className="snap-grad" />
                            </span>
                          </span>
                        )}
                        <span className="snap-day" aria-hidden="true">
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="snap-note" aria-live="polite">
                {metricLabel}
              </p>
            </article>

            <article className="snap-card snap-recent">
              <div className="flex items-center justify-between gap-2">
                <h3 className="snap-h3">{t("recentReports")}</h3>
                <Link to="/reports" className="text-[11px] font-medium text-primary hover:underline">
                  {t("viewAll")}
                </Link>
              </div>
              {recent.length === 0 ? (
                <p className="snap-empty">{t("noReports")}</p>
              ) : (
                <ul className="snap-list">
                  {recent.map((report, i) => {
                    const category = getCategory(report.categoryId);
                    const Icon = category?.icon || FileText;
                    return (
                      <li key={report.id} className="snap-item" style={{ "--snap-j": i }}>
                        <Link
                          to="/category/$categoryId/analysis"
                          params={{ categoryId: report.categoryId }}
                          search={{ reportId: report.id }}
                          className="snap-row"
                        >
                          <span className="snap-tile" aria-hidden="true">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="snap-item-body">
                            <span className="snap-item-title">{report.title}</span>
                            <span className="snap-item-text">
                              {formatDate(report.date)} · {language === "ur" ? category?.nameUr : category?.name}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
              <Link
                to="/doctor-summary"
                className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-primary hover:underline"
              >
                <Stethoscope className="h-3.5 w-3.5" /> {t("doctorSummary")} <ArrowRight className="h-3 w-3" />
              </Link>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}