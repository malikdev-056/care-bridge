import { require_jsx_runtime } from "../_libs/react.mjs";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "../_libs/recharts+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/TrendChart-CLMyXKOC.js
var import_jsx_runtime = require_jsx_runtime();
function TrendChart({ data, series, unit = "", height = 240 }) {
	if (!data || data.length < 2) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			width: "100%",
			height
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
			data,
			margin: {
				top: 8,
				right: 12,
				bottom: 0,
				left: -8
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
					strokeDasharray: "3 3",
					stroke: "hsl(var(--border))",
					vertical: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					dataKey: "label",
					tick: {
						fontSize: 11,
						fill: "hsl(var(--muted-foreground))"
					},
					tickLine: false,
					axisLine: false,
					interval: "preserveStartEnd"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
					tick: {
						fontSize: 11,
						fill: "hsl(var(--muted-foreground))"
					},
					tickLine: false,
					axisLine: false,
					width: 44,
					domain: ["auto", "auto"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
					contentStyle: {
						borderRadius: 12,
						border: "1px solid hsl(var(--border))",
						background: "hsl(var(--card))",
						fontSize: 12
					},
					formatter: (value) => [`${value}${unit ? ` ${unit}` : ""}`, ""]
				}),
				series.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
					wrapperStyle: {
						fontSize: 11,
						paddingTop: 6
					},
					iconType: "plainline"
				}),
				series.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
					type: "monotone",
					dataKey: s.key,
					name: s.name,
					stroke: s.color,
					strokeWidth: 2,
					dot: {
						r: 2.5,
						strokeWidth: 0,
						fill: s.color
					},
					activeDot: { r: 4 },
					connectNulls: true
				}, s.key))
			]
		}) })
	});
}
export { TrendChart };
