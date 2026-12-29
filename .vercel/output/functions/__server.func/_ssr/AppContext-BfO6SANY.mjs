import { __toESM } from "../_runtime.mjs";
import { useAuth } from "./router-BcXKflYU.mjs";
import { clearUser, daysAgo, newId, preferencesService, readJson, writeJson } from "./preferencesService-BpiRuIr2.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { Droplets } from "../_libs/lucide-react13.mjs";
import { Gauge, TestTube, Waves } from "../_libs/lucide-react16.mjs";
import { HeartPulse } from "../_libs/lucide-react18.mjs";
// node_modules/.nitro/vite/services/ssr/assets/AppContext-BfO6SANY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	{
		id: "blood",
		name: "Blood Health",
		nameUr: "خون کی صحت",
		icon: Droplets,
		reportType: "Complete Blood Count (CBC)",
		reportTypeUr: "مکمل خون کی گنتی (CBC)",
		tone: {
			icon: "bg-rose-50 text-rose-600",
			chip: "bg-rose-50 text-rose-700 border-rose-100",
			bar: "#e11d48"
		},
		description: "Haemoglobin, red and white cells and platelets from CBC reports — useful for understanding anaemia-related markers over time.",
		descriptionUr: "سی بی سی رپورٹ سے ہیموگلوبن، خون کے خلیے اور پلیٹ لیٹس — وقت کے ساتھ خون کی اقدار سمجھنے کے لیے۔",
		markers: [
			{
				key: "hemoglobin",
				name: "Hemoglobin",
				nameUr: "ہیموگلوبن",
				unit: "g/dL",
				min: 12,
				max: 17.5,
				ref: "12.0 – 17.5"
			},
			{
				key: "rbc",
				name: "RBC",
				nameUr: "خون کے سرخ خلیے",
				unit: "10⁶/µL",
				min: 4.2,
				max: 5.9,
				ref: "4.2 – 5.9"
			},
			{
				key: "wbc",
				name: "WBC",
				nameUr: "خون کے سفید خلیے",
				unit: "10³/µL",
				min: 4,
				max: 11,
				ref: "4.0 – 11.0"
			},
			{
				key: "platelets",
				name: "Platelets",
				nameUr: "پلیٹ لیٹس",
				unit: "10³/µL",
				min: 150,
				max: 450,
				ref: "150 – 450"
			},
			{
				key: "hematocrit",
				name: "Hematocrit",
				nameUr: "ہیماٹوکریٹ",
				unit: "%",
				min: 36,
				max: 50,
				ref: "36 – 50"
			}
		],
		suggestions: [
			{
				en: "What does a low haemoglobin value mean?",
				ur: "ہیموگلوبن کم ہونے کا کیا مطلب ہے؟"
			},
			{
				en: "How often should a CBC be repeated?",
				ur: "سی بی سی کتنی بار دہرانی چاہیے؟"
			},
			{
				en: "Which foods are linked to iron levels?",
				ur: "آئرن کی سطح سے کون سی غذائیں منسلک ہیں؟"
			}
		]
	},
	{
		id: "diabetes",
		name: "Diabetes Health",
		nameUr: "ذیابیطس کی صحت",
		icon: Gauge,
		reportType: "HbA1c & fasting glucose report",
		reportTypeUr: "ایچ بی اے ون سی اور فاسٹنگ گلوکوز رپورٹ",
		tone: {
			icon: "bg-amber-50 text-amber-600",
			chip: "bg-amber-50 text-amber-700 border-amber-100",
			bar: "#d97706"
		},
		description: "HbA1c and fasting glucose values from laboratory reports, plus your own blood sugar readings tracked over months.",
		descriptionUr: "لیبارٹری رپورٹس سے ایچ بی اے ون سی اور فاسٹنگ گلوکوز، اور آپ کی اپنی بلڈ شوگر ریڈنگز۔",
		markers: [
			{
				key: "hba1c",
				name: "HbA1c",
				nameUr: "ایچ بی اے ون سی",
				unit: "%",
				min: 4,
				max: 5.6,
				ref: "4.0 – 5.6"
			},
			{
				key: "fasting_glucose",
				name: "Fasting glucose",
				nameUr: "فاسٹنگ گلوکوز",
				unit: "mg/dL",
				min: 70,
				max: 99,
				ref: "70 – 99"
			},
			{
				key: "random_glucose",
				name: "Random glucose",
				nameUr: "رینڈم گلوکوز",
				unit: "mg/dL",
				min: 70,
				max: 140,
				ref: "70 – 140"
			}
		],
		suggestions: [
			{
				en: "What is HbA1c and why is it tracked?",
				ur: "ایچ بی اے ون سی کیا ہے اور کیوں دیکھا جاتا ہے؟"
			},
			{
				en: "How is fasting glucose measured?",
				ur: "فاسٹنگ گلوکوز کیسے ماپا جاتا ہے؟"
			},
			{
				en: "What does a borderline HbA1c suggest?",
				ur: "حد کے قریب ایچ بی اے ون سی کیا بتاتا ہے؟"
			}
		]
	},
	{
		id: "kidney",
		name: "Kidney Health",
		nameUr: "گردوں کی صحت",
		icon: Waves,
		reportType: "Kidney Function Test (KFT)",
		reportTypeUr: "گردوں کے فعل کا ٹیسٹ (KFT)",
		tone: {
			icon: "bg-sky-50 text-sky-600",
			chip: "bg-sky-50 text-sky-700 border-sky-100",
			bar: "#0284c7"
		},
		description: "Creatinine, urea and eGFR from kidney function reports — the markers doctors usually review together.",
		descriptionUr: "گردوں کے فعل کی رپورٹ سے کریٹینائن، یوریا اور ای جی ایف آر — وہی مارکرز جنہیں ڈاکٹر اکٹھے دیکھتے ہیں۔",
		markers: [
			{
				key: "creatinine",
				name: "Creatinine",
				nameUr: "کریٹینائن",
				unit: "mg/dL",
				min: .6,
				max: 1.3,
				ref: "0.6 – 1.3"
			},
			{
				key: "urea",
				name: "Urea",
				nameUr: "یوریا",
				unit: "mg/dL",
				min: 15,
				max: 40,
				ref: "15 – 40"
			},
			{
				key: "egfr",
				name: "eGFR",
				nameUr: "ای جی ایف آر",
				unit: "mL/min/1.73m²",
				min: 90,
				max: 140,
				ref: "Above 90"
			},
			{
				key: "uric_acid",
				name: "Uric acid",
				nameUr: "یورک ایسڈ",
				unit: "mg/dL",
				min: 2.4,
				max: 6,
				ref: "2.4 – 6.0"
			}
		],
		suggestions: [
			{
				en: "What does eGFR tell me?",
				ur: "ای جی ایف آر کیا بتاتا ہے؟"
			},
			{
				en: "Why are creatinine and urea read together?",
				ur: "کریٹینائن اور یوریا اکٹھے کیوں دیکھے جاتے ہیں؟"
			},
			{
				en: "Does drinking water change creatinine?",
				ur: "پانی پینے سے کریٹینائن بدلتا ہے؟"
			}
		]
	},
	{
		id: "liver",
		name: "Liver Health",
		nameUr: "جگر کی صحت",
		icon: TestTube,
		reportType: "Liver Function Test (LFT)",
		reportTypeUr: "جگر کے فعل کا ٹیسٹ (LFT)",
		tone: {
			icon: "bg-emerald-50 text-emerald-600",
			chip: "bg-emerald-50 text-emerald-700 border-emerald-100",
			bar: "#059669"
		},
		description: "ALT, AST, bilirubin and ALP from liver function reports, with historical comparison for the active profile.",
		descriptionUr: "جگر کے فعل کی رپورٹ سے ALT، AST، بلیروبن اور ALP، فعال پروفائل کے ساتھ تاریخی موازنہ۔",
		markers: [
			{
				key: "alt",
				name: "ALT",
				nameUr: "اے ایل ٹی",
				unit: "U/L",
				min: 7,
				max: 56,
				ref: "7 – 56"
			},
			{
				key: "ast",
				name: "AST",
				nameUr: "اے ایس ٹی",
				unit: "U/L",
				min: 10,
				max: 40,
				ref: "10 – 40"
			},
			{
				key: "bilirubin",
				name: "Bilirubin",
				nameUr: "بلیروبن",
				unit: "mg/dL",
				min: .1,
				max: 1.2,
				ref: "0.1 – 1.2"
			},
			{
				key: "alp",
				name: "ALP",
				nameUr: "اے ایل پی",
				unit: "U/L",
				min: 44,
				max: 147,
				ref: "44 – 147"
			}
		],
		suggestions: [
			{
				en: "What does a raised ALT mean?",
				ur: "ALT بڑھنے کا کیا مطلب ہے؟"
			},
			{
				en: "Are ALT and AST always read together?",
				ur: "کیا ALT اور AST ہمیشہ اکٹھے دیکھے جاتے ہیں؟"
			},
			{
				en: "What can affect bilirubin results?",
				ur: "بلیروبن کے نتائج پر کیا اثر ڈال سکتا ہے؟"
			}
		]
	},
	{
		id: "heart",
		name: "Heart & Blood Pressure",
		nameUr: "دل اور بلڈ پریشر",
		icon: HeartPulse,
		reportType: "Lipid profile & BP readings",
		reportTypeUr: "لپڈ پروفائل اور بلڈ پریشر ریڈنگز",
		tone: {
			icon: "bg-primary/10 text-primary",
			chip: "bg-primary/10 text-primary border-primary/20",
			bar: "#087f86"
		},
		description: "Total cholesterol, LDL, HDL and triglycerides from lipid reports, plus manual blood pressure and heart-rate readings.",
		descriptionUr: "لپڈ رپورٹ سے کولیسٹرول، LDL، HDL اور ٹرائگلیسرائیڈز، اور دستی بلڈ پریشر و دل کی دھڑکن کی ریڈنگز۔",
		markers: [
			{
				key: "total_cholesterol",
				name: "Total cholesterol",
				nameUr: "کل کولیسٹرول",
				unit: "mg/dL",
				min: 120,
				max: 200,
				ref: "Below 200"
			},
			{
				key: "ldl",
				name: "LDL",
				nameUr: "ایل ڈی ایل",
				unit: "mg/dL",
				min: 40,
				max: 100,
				ref: "Below 100"
			},
			{
				key: "hdl",
				name: "HDL",
				nameUr: "ایچ ڈی ایل",
				unit: "mg/dL",
				min: 40,
				max: 90,
				ref: "Above 40"
			},
			{
				key: "triglycerides",
				name: "Triglycerides",
				nameUr: "ٹرائگلیسرائیڈز",
				unit: "mg/dL",
				min: 40,
				max: 150,
				ref: "Below 150"
			}
		],
		suggestions: [
			{
				en: "What is the difference between LDL and HDL?",
				ur: "LDL اور HDL میں کیا فرق ہے؟"
			},
			{
				en: "When is a blood pressure reading high?",
				ur: "بلڈ پریشر کی ریڈنگ کب زیادہ سمجھی جاتی ہے؟"
			},
			{
				en: "How should I measure BP at home?",
				ur: "گھر پر بلڈ پریشر کیسے ماپیں؟"
			}
		]
	}
];
var getCategory = (id) => CATEGORIES.find((c) => c.id === id);
var STATUS_META = {
	normal: {
		labelKey: "normal",
		className: "bg-emerald-50 text-emerald-700 border-emerald-200"
	},
	borderline: {
		labelKey: "borderline",
		className: "bg-amber-50 text-amber-700 border-amber-200"
	},
	low: {
		labelKey: "low",
		className: "bg-red-50 text-red-700 border-red-200"
	},
	high: {
		labelKey: "high",
		className: "bg-red-50 text-red-700 border-red-200"
	},
	critical: {
		labelKey: "critical",
		className: "bg-rose-100 text-rose-900 border-rose-300"
	}
};
var STATUS_ORDER = {
	normal: 0,
	borderline: 1,
	low: 2,
	high: 2,
	critical: 3
};
function statusFor(value, marker) {
	if (value == null || Number.isNaN(Number(value))) return "normal";
	const v = Number(value);
	if (v > marker.max * 1.5 || v < marker.min * .5) return "critical";
	if (v > marker.max) return v <= marker.max * 1.08 ? "borderline" : "high";
	if (v < marker.min) return v >= marker.min * .92 ? "borderline" : "low";
	return "normal";
}
function worstStatus(statuses) {
	return statuses.reduce((worst, s) => STATUS_ORDER[s] > STATUS_ORDER[worst] ? s : worst, "normal");
}
var FIXTURES = {
	blood: [
		{
			hemoglobin: 11.2,
			rbc: 4.1,
			wbc: 7.2,
			platelets: 250,
			hematocrit: 35
		},
		{
			hemoglobin: 13.4,
			rbc: 4.8,
			wbc: 6.4,
			platelets: 275,
			hematocrit: 40
		},
		{
			hemoglobin: 12.1,
			rbc: 4.4,
			wbc: 8.1,
			platelets: 230,
			hematocrit: 37
		}
	],
	diabetes: [
		{
			hba1c: 6.1,
			fasting_glucose: 108,
			random_glucose: 142
		},
		{
			hba1c: 5.4,
			fasting_glucose: 92,
			random_glucose: 118
		},
		{
			hba1c: 6.4,
			fasting_glucose: 121,
			random_glucose: 156
		}
	],
	kidney: [
		{
			creatinine: 1.12,
			urea: 34,
			egfr: 88,
			uric_acid: 5.2
		},
		{
			creatinine: .95,
			urea: 28,
			egfr: 96,
			uric_acid: 4.6
		},
		{
			creatinine: 1.28,
			urea: 42,
			egfr: 79,
			uric_acid: 6.4
		}
	],
	liver: [
		{
			alt: 62,
			ast: 38,
			bilirubin: 1,
			alp: 120
		},
		{
			alt: 31,
			ast: 24,
			bilirubin: .7,
			alp: 88
		},
		{
			alt: 44,
			ast: 33,
			bilirubin: 1.1,
			alp: 104
		}
	],
	heart: [
		{
			total_cholesterol: 214,
			ldl: 132,
			hdl: 44,
			triglycerides: 168
		},
		{
			total_cholesterol: 186,
			ldl: 104,
			hdl: 52,
			triglycerides: 132
		},
		{
			total_cholesterol: 198,
			ldl: 118,
			hdl: 47,
			triglycerides: 145
		}
	]
};
var EXPLANATIONS = {
	blood: {
		en: `### What this report shows\n\nThis demo **Complete Blood Count** lists the main blood cell markers. Values outside the printed reference range are labelled so you can see which ones a clinician may want to review.\n\n- **Haemoglobin** carries oxygen. A value below the range may be associated with anaemia, which has many possible causes.\n- **WBC** is part of immune response and can change with infection or inflammation.\n- **Platelets** support clotting; small shifts are common.\n\n### What to do next\n\nCompare these numbers with the reference range printed on your own laboratory report, and discuss any repeated out-of-range value with your doctor.`,
		ur: `### اس رپورٹ میں کیا نظر آتا ہے\n\nیہ ڈیمو **مکمل خون کی گنتی** خون کے اہم مارکرز دکھاتی ہے۔ جو اقدار دی گئی حد سے باہر ہیں وہ نمایاں کی گئی ہیں تاکہ آپ دیکھ سکیں کون سی اقدار ڈاکٹر کے جائزے کی متقاضی ہیں۔\n\n- **ہیموگلوبن** آکسیجن پہنچاتا ہے۔ حد سے کم قدر خون کی کمی سے منسلک ہو سکتی ہے جس کی کئی وجوہات ہوتی ہیں۔\n- **سفید خلیے (WBC)** مدافعتی نظام کا حصہ ہیں اور انفیکشن یا سوزش سے بدل سکتے ہیں۔\n- **پلیٹ لیٹس** خون جمنے میں مدد دیتے ہیں۔\n\n### آگے کیا کریں\n\nان اقدار کا موازنہ اپنی لیبارٹری رپورٹ میں دی گئی حد سے کریں اور بار بار حد سے باہر آنے والی قدر اپنے ڈاکٹر سے ضرور زیرِ بحث لائیں۔`,
		warnings: ["One or more demo values fall outside the reference range — check them against your original report.", "Reference ranges vary by laboratory, age and sex."],
		warningsUr: ["ایک یا زیادہ ڈیمو اقدار حوالہ جاتی حد سے باہر ہیں — انہیں اپنی اصل رپورٹ سے ملائیں۔", "حوالہ جاتی حدیں لیبارٹری، عمر اور جنس کے مطابق مختلف ہوتی ہیں۔"],
		sources: [
			"Synthetic CBC demo fixture",
			"WHO anaemia guidance — educational summary",
			"Laboratory handbook: CBC interpretation (demo citation)"
		]
	},
	diabetes: {
		en: `### What this report shows\n\nThis demo **HbA1c and glucose** report reflects average blood sugar over recent months plus a single fasting sample.\n\n- **HbA1c** estimates the average glucose of roughly the last 2–3 months. Small changes between reports matter more than one reading.\n- **Fasting glucose** is a single point in time and is affected by the previous night's meal and sleep.\n\n### What to do next\n\nKeep the reports in order so the trend is visible, and review the pattern with your doctor rather than acting on one number.`,
		ur: `### اس رپورٹ میں کیا نظر آتا ہے\n\nیہ ڈیمو **ایچ بی اے ون سی اور گلوکوز** رپورٹ گزشتہ مہینوں کی اوسط بلڈ شوگر اور ایک فاسٹنگ نمونہ دکھاتی ہے۔\n\n- **ایچ بی اے ون سی** تقریباً پچھلے دو سے تین ماہ کی اوسط شوگر بتاتا ہے۔ ایک ریڈنگ سے زیادہ رپورٹس کے درمیان فرق اہم ہے۔\n- **فاسٹنگ گلوکوز** ایک وقت کی قدر ہے جو پچھلی رات کے کھانے اور نیند سے متاثر ہوتی ہے۔\n\n### آگے کیا کریں\n\nرپورٹس کو ترتیب سے رکھیں تاکہ رجحان نظر آئے، اور ایک عدد پر فیصلہ کرنے کے بجائے مجموعی رجحان اپنے ڈاکٹر سے زیرِ بحث لائیں۔`,
		warnings: ["HbA1c is an estimate and can be affected by some blood conditions.", "A single glucose reading does not establish a diagnosis."],
		warningsUr: ["ایچ بی اے ون سی ایک تخمینہ ہے اور بعض خون کی حالتوں سے متاثر ہو سکتا ہے۔", "ایک گلوکوز ریڈنگ سے تشخیص قائم نہیں ہوتی۔"],
		sources: [
			"Synthetic diabetes demo fixture",
			"ADA educational summary (demo citation)",
			"Laboratory handbook: HbA1c method notes"
		]
	},
	kidney: {
		en: `### What this report shows\n\nThis demo **Kidney Function Test** groups the markers clinicians usually read together.\n\n- **Creatinine** is a waste product filtered by the kidneys; it is influenced by muscle mass and hydration.\n- **Urea** rises with dehydration and protein intake as well as kidney function.\n- **eGFR** is an estimate of filtration, calculated from creatinine plus age and sex.\n\n### What to do next\n\nRead these together rather than in isolation, and ask your doctor how the values compare with your earlier reports.`,
		ur: `### اس رپورٹ میں کیا نظر آتا ہے\n\nیہ ڈیمو **گردوں کے فعل کا ٹیسٹ** وہ مارکرز اکٹھے دکھاتا ہے جنہیں ڈاکٹر عموماً ایک ساتھ دیکھتے ہیں۔\n\n- **کریٹینائن** ایک فضلہ مادہ ہے جسے گردے چھانتے ہیں؛ یہ عضلات اور پانی کی مقدار سے متاثر ہوتا ہے۔\n- **یوریا** پانی کی کمی اور پروٹین کے استعمال سے بھی بڑھتا ہے۔\n- **ای جی ایف آر** فلٹریشن کا تخمینہ ہے جو کریٹینائن، عمر اور جنس سے شمار ہوتا ہے۔\n\n### آگے کیا کریں\n\nانہیں الگ الگ نہیں بلکہ اکٹھے دیکھیں اور اپنے ڈاکٹر سے پوچھیں کہ یہ اقدار پچھلی رپورٹس کے مقابلے میں کیسی ہیں۔`,
		warnings: ["eGFR is an estimate, not a measured filtration rate.", "Hydration and recent exercise can change creatinine."],
		warningsUr: ["ای جی ایف آر ایک تخمینہ ہے، ناپا ہوا فلٹریشن ریٹ نہیں۔", "پانی کی مقدار اور حالیہ ورزش کریٹینائن بدل سکتی ہے۔"],
		sources: [
			"Synthetic KFT demo fixture",
			"KDIGO educational summary (demo citation)",
			"Laboratory handbook: creatinine assay notes"
		]
	},
	liver: {
		en: `### What this report shows\n\nThis demo **Liver Function Test** covers enzymes and bilirubin.\n\n- **ALT** is fairly liver-specific; **AST** is also found in muscle.\n- **ALP** relates to bile flow and bone.\n- **Bilirubin** is a breakdown product processed by the liver.\n\n### What to do next\n\nMild elevations are common and can be temporary. Ask your doctor whether the pattern should be repeated before drawing conclusions.`,
		ur: `### اس رپورٹ میں کیا نظر آتا ہے\n\nیہ ڈیمو **جگر کے فعل کا ٹیسٹ** انزائمز اور بلیروبن دکھاتا ہے۔\n\n- **ALT** خاص طور پر جگر سے متعلق ہے؛ **AST** عضلات میں بھی پایا جاتا ہے۔\n- **ALP** صفرا کی روانی اور ہڈیوں سے متعلق ہے۔\n- **بلیروبن** ایک ٹوٹنے والا مادہ ہے جسے جگر پر کارروائی کرتا ہے۔\n\n### آگے کیا کریں\n\nہلکا اضافہ عام اور عارضی ہو سکتا ہے۔ اپنے ڈاکٹر سے پوچھیں کہ نتیجہ اخذ کرنے سے پہلے ٹیسٹ دہرایا جانا چاہیے یا نہیں۔`,
		warnings: ["ALT and AST can rise temporarily after exercise or illness.", "Reference ranges differ between laboratories."],
		warningsUr: ["ALT اور AST ورزش یا بیماری کے بعد عارضی طور پر بڑھ سکتے ہیں۔", "حوالہ جاتی حدیں لیبارٹری کے لحاظ سے مختلف ہوتی ہیں۔"],
		sources: [
			"Synthetic LFT demo fixture",
			"AASLD educational summary (demo citation)",
			"Laboratory handbook: liver panel notes"
		]
	},
	heart: {
		en: `### What this report shows\n\nThis demo **lipid profile** lists cholesterol fractions and triglycerides.\n\n- **LDL** is often called the "bad" cholesterol fraction; **HDL** is the "good" fraction.\n- **Triglycerides** respond to recent meals, alcohol and activity.\n- **Total cholesterol** combines the fractions.\n\n### What to do next\n\nOne lipid report describes a moment in time. Review the trend with your doctor, who will consider your overall risk rather than a single number.`,
		ur: `### اس رپورٹ میں کیا نظر آتا ہے\n\nیہ ڈیمو **لپڈ پروفائل** کولیسٹرول کے حصے اور ٹرائگلیسرائیڈز دکھاتی ہے۔\n\n- **LDL** کو عموماً "خراب" کولیسٹرول کہا جاتا ہے؛ **HDL** "اچھا" حصہ ہے۔\n- **ٹرائگلیسرائیڈز** حالیہ کھانوں، الکحل اور سرگرمی سے متاثر ہوتے ہیں۔\n- **کل کولیسٹرول** تمام حصوں کا مجموعہ ہے۔\n\n### آگے کیا کریں\n\nایک لپڈ رپورٹ ایک وقت کی حالت بتاتی ہے۔ اپنے ڈاکٹر کے ساتھ رجحان دیکھیں، وہ ایک عدد کے بجائے مجموعی خطرے کو مدنظر رکھیں گے۔`,
		warnings: ["Triglycerides can be temporarily raised by a recent meal.", "Lipid targets depend on individual risk, which only a clinician can assess."],
		warningsUr: ["حالیہ کھانے سے ٹرائگلیسرائیڈز عارضی طور پر بڑھ سکتے ہیں۔", "لپڈ کے اہداف انفرادی خطرے پر منحصر ہیں، جس کا اندازہ صرف ڈاکٹر کر سکتا ہے۔"],
		sources: [
			"Synthetic lipid demo fixture",
			"WHO cardiovascular risk educational summary",
			"Laboratory handbook: lipid panel notes"
		]
	}
};
var REPORT_TITLES = {
	blood: "Complete Blood Count",
	diabetes: "HbA1c & Glucose Panel",
	kidney: "Kidney Function Test",
	liver: "Liver Function Test",
	heart: "Lipid Profile"
};
var DATE_OFFSETS = [
	6,
	38,
	96
];
function buildReport(profileId, categoryId, values, offset, index = 0) {
	const category = CATEGORIES.find((c) => c.id === categoryId);
	const rows = category.markers.filter((m) => values[m.key] != null).map((m) => ({
		key: m.key,
		name: m.name,
		nameUr: m.nameUr,
		value: values[m.key],
		unit: m.unit,
		ref: m.ref,
		status: statusFor(values[m.key], m)
	}));
	const status = worstStatus(rows.map((r) => r.status));
	const explanation = EXPLANATIONS[categoryId];
	return {
		id: newId("rpt"),
		profileId,
		categoryId,
		title: REPORT_TITLES[categoryId],
		reportType: category.reportType,
		date: daysAgo(offset + index * 0, 9 + index),
		uploadedAt: daysAgo(offset, 10),
		source: "demo",
		status,
		values: rows,
		explanationEn: explanation.en,
		explanationUr: explanation.ur,
		warnings: explanation.warnings,
		warningsUr: explanation.warningsUr,
		sources: explanation.sources
	};
}
function buildReports(profileId) {
	return CATEGORIES.flatMap((category) => FIXTURES[category.id].map((values, i) => buildReport(profileId, category.id, values, DATE_OFFSETS[i], i)));
}
function buildVitals(profileId) {
	const readings = [];
	const push = (offset, systolic, diastolic, heartRate, hour = 8) => {
		readings.push({
			id: newId("vit"),
			profileId,
			categoryId: "heart",
			systolic,
			diastolic,
			heartRate,
			date: daysAgo(offset, hour),
			note: offset === 0 ? "Measured at home, seated for five minutes." : "",
			source: "manual"
		});
	};
	push(0, 128, 82, 78, 8);
	push(1, 124, 80, 74, 8);
	push(2, 121, 79, 71, 9);
	push(3, 133, 86, 84, 20);
	push(4, 126, 81, 76, 8);
	push(5, 119, 77, 70, 8);
	push(6, 122, 78, 72, 8);
	[
		[
			10,
			130,
			84,
			80
		],
		[
			17,
			127,
			82,
			77
		],
		[
			24,
			135,
			88,
			86
		],
		[
			31,
			123,
			79,
			73
		],
		[
			38,
			120,
			78,
			71
		],
		[
			45,
			131,
			85,
			82
		],
		[
			52,
			125,
			81,
			76
		],
		[
			59,
			118,
			76,
			69
		],
		[
			66,
			129,
			83,
			79
		],
		[
			73,
			136,
			89,
			88
		],
		[
			80,
			124,
			80,
			74
		],
		[
			87,
			121,
			78,
			72
		],
		[
			94,
			128,
			82,
			78
		],
		[
			101,
			133,
			86,
			83
		],
		[
			108,
			119,
			77,
			70
		]
	].forEach(([offset, s, d, hr]) => push(offset, s, d, hr, 9));
	return readings.sort((a, b) => new Date(b.date) - new Date(a.date));
}
var GREETINGS = {
	blood: "This is the Blood Health demo assistant. Ask about haemoglobin, red or white cells, or platelets. Replies are educational examples only.",
	diabetes: "This is the Diabetes Health demo assistant. Ask about HbA1c or glucose values. Replies are educational examples only.",
	kidney: "This is the Kidney Health demo assistant. Ask about creatinine, urea or eGFR. Replies are educational examples only.",
	liver: "This is the Liver Health demo assistant. Ask about ALT, AST, bilirubin or ALP. Replies are educational examples only.",
	heart: "This is the Heart & Blood Pressure demo assistant. Ask about lipids, blood pressure or heart rate. Replies are educational examples only."
};
var SAMPLE_QUESTIONS = {
	blood: "What does haemoglobin measure?",
	diabetes: "How is HbA1c different from fasting glucose?",
	kidney: "Why is eGFR estimated rather than measured?",
	liver: "Can ALT rise without liver disease?",
	heart: "How should I read my blood pressure numbers?"
};
var ANSWERS = {
	blood: "Haemoglobin is the protein in red blood cells that carries oxygen. A value below the reference range can be associated with anaemia, but the cause varies and needs a clinician's assessment. Compare the number with the range printed on your own report, and note whether it has changed across reports. This is educational information, not a diagnosis.",
	diabetes: "HbA1c reflects average glucose over roughly two to three months, while fasting glucose is a single sample taken after not eating. Because they answer different questions, a clinician usually looks at both together and at how they change over time. This is educational information, not a diagnosis.",
	kidney: "eGFR is calculated from creatinine together with age and sex, so it is an estimate of filtration rather than a direct measurement. That is why a single value is read alongside creatinine, urea and your history. This is educational information, not a diagnosis.",
	liver: "ALT can rise temporarily after strenuous exercise, illness or some medicines, and mild elevations are not specific to one condition. The pattern across repeated tests matters more than one result. Discuss any persistent change with your doctor. This is educational information, not a diagnosis.",
	heart: "A blood pressure reading has two numbers: systolic (when the heart contracts) and diastolic (when it relaxes). Both are read together, and single readings vary with rest, position and stress. Keep a series of readings taken while seated and rested, and review the trend with a clinician. This is educational information, not a diagnosis."
};
var MEDICINE_ANSWER = "I can't recommend medicines, doses or changes to any treatment. That decision belongs to your doctor, who knows your history and other prescriptions. I can help you understand what a report value means or how to record your readings.";
var MEDICINE_ANSWER_UR = "میں کسی دوا، خوراک یا علاج میں تبدیلی کی تجویز نہیں دے سکتا۔ یہ فیصلہ آپ کے ڈاکٹر کا ہے جو آپ کی تاریخ اور دیگر ادویات جانتے ہیں۔ میں رپورٹ کی قدر سمجھنے یا ریڈنگز محفوظ کرنے میں مدد کر سکتا ہوں۔";
var EMERGENCY_ANSWER = "This sounds like it could need urgent care. CareBridge AI is not an emergency service — please contact your local emergency number or the nearest emergency department now. If you are in Pakistan, Rescue 1122 is the emergency helpline.";
var EMERGENCY_ANSWER_UR = "یہ فوری طبی توجہ کی ضرورت ہو سکتی ہے۔ کیئر بریج اے آئی ایمرجنسی سروس نہیں ہے — براہ کرم ابھی اپنے مقامی ایمرجنسی نمبر یا قریبی ایمرجنسی شعبے سے رابطہ کریں۔ پاکستان میں ریسکیو 1122 ایمرجنسی ہیلپ لائن ہے۔";
function demoReply(categoryId, message, lang = "en") {
	const text = message.toLowerCase();
	const urgent = /(chest pain|can't breathe|cannot breathe|shortness of breath|emergency|unconscious|سینے میں درد|سانس نہیں|ایمرجنسی)/.test(text);
	const medicine = /(medicine|medication|tablet|dose|dosage|mg\b|prescribe|دوا|ٹیبلٹ|خوراک)/.test(text);
	if (urgent) return lang === "ur" ? EMERGENCY_ANSWER_UR : EMERGENCY_ANSWER;
	if (medicine) return lang === "ur" ? MEDICINE_ANSWER_UR : MEDICINE_ANSWER;
	return ANSWERS[categoryId] || ANSWERS.blood;
}
function buildChats(profileId) {
	return CATEGORIES.map((category) => ({
		id: newId("cht"),
		profileId,
		categoryId: category.id,
		title: SAMPLE_QUESTIONS[category.id],
		updatedAt: daysAgo(2, 12),
		messages: [
			{
				id: newId("msg"),
				role: "assistant",
				text: GREETINGS[category.id],
				at: daysAgo(2, 12)
			},
			{
				id: newId("msg"),
				role: "user",
				text: SAMPLE_QUESTIONS[category.id],
				at: daysAgo(2, 12)
			},
			{
				id: newId("msg"),
				role: "assistant",
				text: ANSWERS[category.id],
				at: daysAgo(2, 12)
			}
		]
	}));
}
function buildProfiles() {
	return [{
		id: newId("prf"),
		name: "Ayesha Khan",
		relation: "Self",
		sex: "female",
		age: 34,
		isDefault: true,
		createdAt: daysAgo(120)
	}, {
		id: newId("prf"),
		name: "Bilal Khan",
		relation: "Father",
		sex: "male",
		age: 61,
		isDefault: false,
		createdAt: daysAgo(96)
	}];
}
/**
* Seeds clearly-labelled synthetic demo data once per account.
* Everything lives in this browser only — no network calls.
*/
function ensureDemoData(userId) {
	if (!userId) return;
	if (readJson(userId, "seeded", false)) return;
	const profiles = buildProfiles();
	writeJson(userId, "profiles", profiles);
	writeJson(userId, "reports", profiles.flatMap((p) => buildReports(p.id)));
	writeJson(userId, "vitals", profiles.flatMap((p) => buildVitals(p.id)));
	writeJson(userId, "chats", profiles.flatMap((p) => buildChats(p.id)));
	writeJson(userId, "prefs", {
		language: "en",
		activeProfileId: profiles[0]?.id || null
	});
	writeJson(userId, "seeded", true);
}
var profileService = {
	list(userId) {
		return readJson(userId, "profiles", []);
	},
	create(userId, data) {
		const profiles = readJson(userId, "profiles", []);
		const profile = {
			id: newId("prf"),
			name: data.name?.trim() || "New profile",
			relation: data.relation?.trim() || "Family",
			sex: data.sex || "female",
			age: Number(data.age) || 0,
			isDefault: profiles.length === 0,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		writeJson(userId, "profiles", [...profiles, profile]);
		return profile;
	},
	update(userId, id, patch) {
		const profiles = readJson(userId, "profiles", []).map((p) => p.id === id ? {
			...p,
			...patch,
			age: patch.age != null ? Number(patch.age) : p.age
		} : p);
		writeJson(userId, "profiles", profiles);
		return profiles.find((p) => p.id === id);
	},
	remove(userId, id) {
		const profiles = readJson(userId, "profiles", []).filter((p) => p.id !== id);
		writeJson(userId, "profiles", profiles);
		[
			"reports",
			"vitals",
			"chats"
		].forEach((name) => {
			const rows = readJson(userId, name, []).filter((r) => r.profileId !== id);
			writeJson(userId, name, rows);
		});
		return profiles;
	}
};
var en = {
	appName: "CareBridge AI",
	tagline: "Understand your reports. Track your family's health.",
	dashboard: "Dashboard",
	blood: "Blood Health",
	diabetes: "Diabetes Health",
	kidney: "Kidney Health",
	liver: "Liver Health",
	heart: "Heart & Blood Pressure",
	reportHistory: "Report History",
	healthTrends: "Health Trends",
	doctorSummary: "Doctor Summary",
	settings: "Settings",
	help: "Help & Support",
	profiles: "Family Profiles",
	overview: "Overview",
	uploadReport: "Upload Report",
	uploadNewReport: "Upload New Report",
	previousReports: "Previous Reports",
	aiAnalysis: "AI Analysis",
	aiAssistant: "AI Assistant",
	trendsAndComparison: "Trends & Comparison",
	reports: "Reports",
	recentReports: "Recent Reports",
	quickActions: "Quick Actions",
	viewAll: "View all",
	viewDetails: "View details",
	addProfile: "Add family member",
	editProfile: "Edit family member",
	activeProfile: "Active profile",
	switchProfile: "Switch profile",
	manageProfiles: "Manage profiles",
	name: "Name",
	relation: "Relation",
	age: "Age",
	sex: "Sex",
	male: "Male",
	female: "Female",
	save: "Save",
	saveChanges: "Save changes",
	cancel: "Cancel",
	delete: "Delete",
	edit: "Edit",
	search: "Search",
	language: "Language",
	signOut: "Sign out",
	bloodPressure: "Blood pressure",
	heartRate: "Heart rate",
	systolic: "Systolic",
	diastolic: "Diastolic",
	dateTime: "Date & time",
	notes: "Notes",
	addReading: "Add reading",
	newChat: "New chat",
	send: "Send",
	askQuestion: "Type your question…",
	suggestedQuestions: "Suggested questions",
	noDataYet: "No data yet",
	demoData: "Demo data",
	status: "Status",
	normal: "Normal",
	low: "Low",
	high: "High",
	borderline: "Borderline",
	critical: "Critical",
	value: "Value",
	unit: "Unit",
	referenceRange: "Reference range",
	warnings: "Warnings",
	sources: "Sources",
	listen: "Listen",
	marker: "Marker",
	date: "Date",
	category: "Category",
	profile: "Profile",
	uploadHint: "PDF, PNG or JPG — up to 5 MB",
	chooseFile: "Choose a file",
	removeFile: "Remove file",
	processing: "Processing report…",
	reviewReport: "Review extracted values",
	saveReport: "Save report",
	disclaimer: "This is not a diagnosis. This information is for educational purposes and does not replace advice from a qualified healthcare professional.",
	deleteConfirm: "Are you sure? This action cannot be undone.",
	english: "English",
	urdu: "اردو",
	newReport: "New report",
	latestReading: "Latest reading",
	avgHeartRate: "Average heart rate",
	reportsClear: "Values in range",
	trackedDays: "Tracked days",
	ofGoal: "of",
	goal: "Goal",
	last7Days: "Last 7 days",
	avg: "Avg",
	noReports: "No reports yet for this category.",
	noReadings: "No readings yet.",
	moreReadings: "Add at least two readings to see a trend.",
	selectReport: "Select report",
	comparedTo: "compared to",
	profileRequired: "Add a family profile to get started.",
	addFirstProfile: "Add your first profile",
	resetDemo: "Reset demo data",
	resetDemoHint: "Restores the synthetic demo profiles, reports, readings and chats.",
	dataControls: "Data controls",
	signedInAs: "Signed in as",
	samplePdf: "Download demo PDF",
	summaryFor: "Summary prepared for",
	generatedOn: "Generated on",
	uploadStep: "Step",
	ofStep: "of",
	readingSaved: "Reading saved",
	reportSaved: "Report saved",
	messages: "messages",
	deleteChat: "Delete chat",
	assistantIntro: "Ask about this category's markers. Demo replies only.",
	emergency: "If you have severe symptoms, contact emergency services immediately.",
	filterCategory: "All categories",
	filterStatus: "All statuses",
	noResults: "No matching records found.",
	records: "records",
	heartReadings: "BP & heart rate readings",
	enterReading: "Enter a reading",
	vitalType: "User-entered reading",
	labReport: "Laboratory report",
	resetConfirm: "Reset all demo data for this account?",
	helpUploadTitle: "Uploading a report",
	helpUploadBody: "Pick a category, choose a PDF, PNG or JPG under 5 MB, then review the extracted values before saving. Demo mode uses synthetic values.",
	helpCategoryTitle: "Category pages",
	helpCategoryBody: "Each category keeps its own reports, trends and assistant chats. Switching the active profile switches every record.",
	helpLimitsTitle: "Limitations",
	helpLimitsBody: "CareBridge AI explains reports and tracks readings. It does not diagnose conditions, recommend medicines or replace your doctor.",
	securityNote: "Demo mode — data is stored in this browser only."
};
var translations = {
	en,
	ur: {
		appName: "کیئر بریج اے آئی",
		tagline: "اپنی رپورٹس سمجھیں۔ اپنے خاندان کی صحت پر نظر رکھیں۔",
		dashboard: "ڈیش بورڈ",
		blood: "خون کی صحت",
		diabetes: "ذیابیطس کی صحت",
		kidney: "گردوں کی صحت",
		liver: "جگر کی صحت",
		heart: "دل اور بلڈ پریشر",
		reportHistory: "رپورٹس کی تاریخ",
		healthTrends: "صحت کے رجحانات",
		doctorSummary: "ڈاکٹر کے لیے خلاصہ",
		settings: "ترتیبات",
		help: "مدد اور معاونت",
		profiles: "خاندانی پروفائلز",
		overview: "جائزہ",
		uploadReport: "رپورٹ اپ لوڈ کریں",
		uploadNewReport: "نئی رپورٹ اپ لوڈ کریں",
		previousReports: "پچھلی رپورٹس",
		aiAnalysis: "اے آئی تجزیہ",
		aiAssistant: "اے آئی اسسٹنٹ",
		trendsAndComparison: "رجحانات اور موازنہ",
		reports: "رپورٹس",
		recentReports: "حالیہ رپورٹس",
		quickActions: "فوری اقدامات",
		viewAll: "سب دیکھیں",
		viewDetails: "تفصیل دیکھیں",
		addProfile: "خاندان کا فرد شامل کریں",
		editProfile: "فرد کی تفصیل تبدیل کریں",
		activeProfile: "فعال پروفائل",
		switchProfile: "پروفائل تبدیل کریں",
		manageProfiles: "پروفائلز کا انتظام",
		name: "نام",
		relation: "رشتہ",
		age: "عمر",
		sex: "جنس",
		male: "مرد",
		female: "عورت",
		save: "محفوظ کریں",
		saveChanges: "تبدیلیاں محفوظ کریں",
		cancel: "منسوخ کریں",
		delete: "حذف کریں",
		edit: "تبدیل کریں",
		search: "تلاش کریں",
		language: "زبان",
		signOut: "سائن آؤٹ",
		bloodPressure: "بلڈ پریشر",
		heartRate: "دل کی دھڑکن",
		systolic: "سسٹولک",
		diastolic: "ڈائاسٹولک",
		dateTime: "تاریخ اور وقت",
		notes: "نوٹس",
		addReading: "ریڈنگ شامل کریں",
		newChat: "نئی چیٹ",
		send: "بھیجیں",
		askQuestion: "اپنا سوال لکھیں…",
		suggestedQuestions: "تجاویز کردہ سوالات",
		noDataYet: "ابھی کوئی ڈیٹا نہیں",
		demoData: "ڈیمو ڈیٹا",
		status: "حالت",
		normal: "معمول",
		low: "کم",
		high: "زیادہ",
		borderline: "حد کے قریب",
		critical: "تشویشناک",
		value: "قدر",
		unit: "یونٹ",
		referenceRange: "حوالہ جاتی حد",
		warnings: "انتباہات",
		sources: "حوالہ جات",
		listen: "سنیں",
		marker: "مارکر",
		date: "تاریخ",
		category: "قسم",
		profile: "پروفائل",
		uploadHint: "PDF، PNG یا JPG — زیادہ سے زیادہ 5 ایم بی",
		chooseFile: "فائل منتخب کریں",
		removeFile: "فائل ہٹائیں",
		processing: "رپورٹ پر کارروائی جاری ہے…",
		reviewReport: "حاصل شدہ اقدار کا جائزہ",
		saveReport: "رپورٹ محفوظ کریں",
		disclaimer: "یہ تشخیص نہیں ہے۔ یہ معلومات صرف تعلیمی مقاصد کے لیے ہیں اور کسی مستند طبی ماہر کے مشورے کا متبادل نہیں ہیں۔",
		deleteConfirm: "کیا آپ واقعی حذف کرنا چاہتے ہیں؟ یہ عمل واپس نہیں ہو سکتا۔",
		english: "English",
		urdu: "اردو",
		newReport: "نئی رپورٹ",
		latestReading: "تازہ ترین ریڈنگ",
		avgHeartRate: "اوسط دل کی دھڑکن",
		reportsClear: "اقدار معمول میں",
		trackedDays: "زیرِ نگرانی دن",
		ofGoal: "میں سے",
		goal: "ہدف",
		last7Days: "پچھلے 7 دن",
		avg: "اوسط",
		noReports: "اس قسم میں ابھی کوئی رپورٹ نہیں۔",
		noReadings: "ابھی کوئی ریڈنگ نہیں۔",
		moreReadings: "رجحان دیکھنے کے لیے کم از کم دو ریڈنگز درکار ہیں۔",
		selectReport: "رپورٹ منتخب کریں",
		comparedTo: "کے مقابلے میں",
		profileRequired: "شروع کرنے کے لیے خاندانی پروفائل شامل کریں۔",
		addFirstProfile: "پہلا پروفائل شامل کریں",
		resetDemo: "ڈیمو ڈیٹا ری سیٹ کریں",
		resetDemoHint: "ڈیمو پروفائلز، رپورٹس، ریڈنگز اور چیٹس بحال ہو جائیں گی۔",
		dataControls: "ڈیٹا کنٹرول",
		signedInAs: "سائن ان بطور",
		samplePdf: "ڈیمو PDF ڈاؤن لوڈ کریں",
		summaryFor: "خلاصہ برائے",
		generatedOn: "تیاری کی تاریخ",
		uploadStep: "مرحلہ",
		ofStep: "از",
		readingSaved: "ریڈنگ محفوظ ہو گئی",
		reportSaved: "رپورٹ محفوظ ہو گئی",
		messages: "پیغامات",
		deleteChat: "چیٹ حذف کریں",
		assistantIntro: "اس قسم کے مارکرز کے بارے میں پوچھیں۔ صرف ڈیمو جوابات۔",
		emergency: "شدید علامات کی صورت میں فوراً ایمرجنسی خدمات سے رابطہ کریں۔",
		filterCategory: "تمام اقسام",
		filterStatus: "تمام حالتیں",
		noResults: "کوئی مماثل ریکارڈ نہیں ملا۔",
		records: "ریکارڈز",
		heartReadings: "بلڈ پریشر اور دھڑکن کی ریڈنگز",
		enterReading: "ریڈنگ درج کریں",
		vitalType: "صارف کی درج کردہ ریڈنگ",
		labReport: "لیبارٹری رپورٹ",
		resetConfirm: "کیا اس اکاؤنٹ کا تمام ڈیمو ڈیٹا ری سیٹ کر دیں؟",
		helpUploadTitle: "رپورٹ اپ لوڈ کرنا",
		helpUploadBody: "قسم منتخب کریں، 5 ایم بی سے کم PDF، PNG یا JPG چنیں اور محفوظ کرنے سے پہلے اقدار کا جائزہ لیں۔ ڈیمو موڈ میں مصنوعی اقدار استعمال ہوتی ہیں۔",
		helpCategoryTitle: "قسم کے صفحات",
		helpCategoryBody: "ہر قسم کی اپنی رپورٹس، رجحانات اور اسسٹنٹ چیٹس ہیں۔ فعال پروفائل بدلنے سے تمام ریکارڈ بدل جاتے ہیں۔",
		helpLimitsTitle: "حدود",
		helpLimitsBody: "کیئر بریج اے آئی رپورٹس کی وضاحت اور ریڈنگز کی نگرانی کرتا ہے۔ یہ تشخیص نہیں کرتا، دوا تجویز نہیں کرتا اور ڈاکٹر کا متبادل نہیں ہے۔",
		securityNote: "ڈیمو موڈ — ڈیٹا صرف اسی براؤزر میں محفوظ ہے۔"
	}
};
function translate(lang, key) {
	return (translations[lang] || en)[key] ?? en[key] ?? key;
}
var AppContext = (0, import_react.createContext)(null);
function AppProvider({ children }) {
	const { user } = useAuth();
	const userId = user?.id;
	const [profiles, setProfiles] = (0, import_react.useState)([]);
	const [prefs, setPrefs] = (0, import_react.useState)({
		language: "en",
		activeProfileId: null
	});
	const [version, setVersion] = (0, import_react.useState)(0);
	const [ready, setReady] = (0, import_react.useState)(false);
	const load = (0, import_react.useCallback)(() => {
		if (!userId) return;
		setProfiles(profileService.list(userId));
		setPrefs(preferencesService.get(userId));
		setReady(true);
	}, [userId]);
	(0, import_react.useEffect)(() => {
		if (!userId) return;
		ensureDemoData(userId);
		load();
	}, [userId, load]);
	(0, import_react.useEffect)(() => {
		if (typeof document === "undefined") return;
		document.documentElement.lang = prefs.language;
		document.documentElement.dir = prefs.language === "ur" ? "rtl" : "ltr";
	}, [prefs.language]);
	const activeProfileId = profiles.some((p) => p.id === prefs.activeProfileId) ? prefs.activeProfileId : profiles[0]?.id || null;
	const activeProfile = profiles.find((p) => p.id === activeProfileId) || null;
	const setLanguage = (0, import_react.useCallback)((language) => setPrefs(preferencesService.update(userId, { language })), [userId]);
	const setActiveProfile = (0, import_react.useCallback)((id) => setPrefs(preferencesService.update(userId, { activeProfileId: id })), [userId]);
	const markWelcomed = (0, import_react.useCallback)(() => setPrefs(preferencesService.update(userId, { welcomed: true })), [userId]);
	const bump = (0, import_react.useCallback)(() => {
		setProfiles(profileService.list(userId));
		setVersion((v) => v + 1);
	}, [userId]);
	const resetDemo = (0, import_react.useCallback)(() => {
		const wasWelcomed = preferencesService.get(userId).welcomed;
		clearUser(userId);
		ensureDemoData(userId);
		setProfiles(profileService.list(userId));
		setPrefs(preferencesService.update(userId, { welcomed: wasWelcomed }));
		setVersion((v) => v + 1);
	}, [userId]);
	const value = (0, import_react.useMemo)(() => ({
		userId,
		ready,
		welcomed: !!prefs.welcomed,
		version,
		profiles,
		activeProfile,
		activeProfileId,
		language: prefs.language,
		dir: prefs.language === "ur" ? "rtl" : "ltr",
		t: (key) => translate(prefs.language, key),
		setLanguage,
		setActiveProfile,
		markWelcomed,
		bump,
		resetDemo
	}), [
		userId,
		ready,
		version,
		profiles,
		activeProfile,
		activeProfileId,
		prefs.language,
		prefs.welcomed,
		setLanguage,
		setActiveProfile,
		markWelcomed,
		bump,
		resetDemo
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppContext.Provider, {
		value,
		children
	});
}
function useApp() {
	const ctx = (0, import_react.useContext)(AppContext);
	if (!ctx) throw new Error("useApp must be used inside AppProvider");
	return ctx;
}
export { AppProvider, CATEGORIES, FIXTURES, GREETINGS, STATUS_META, buildReport, demoReply, getCategory, profileService, useApp };
