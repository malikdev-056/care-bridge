import { Droplets, Gauge, Waves, TestTube, HeartPulse } from "lucide-react";

export const CATEGORIES = [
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
      bar: "#e11d48",
    },
    description:
      "Haemoglobin, red and white cells and platelets from CBC reports — useful for understanding anaemia-related markers over time.",
    descriptionUr:
      "سی بی سی رپورٹ سے ہیموگلوبن، خون کے خلیے اور پلیٹ لیٹس — وقت کے ساتھ خون کی اقدار سمجھنے کے لیے۔",
    markers: [
      { key: "hemoglobin", name: "Hemoglobin", nameUr: "ہیموگلوبن", unit: "g/dL", min: 12, max: 17.5, ref: "12.0 – 17.5" },
      { key: "rbc", name: "RBC", nameUr: "خون کے سرخ خلیے", unit: "10⁶/µL", min: 4.2, max: 5.9, ref: "4.2 – 5.9" },
      { key: "wbc", name: "WBC", nameUr: "خون کے سفید خلیے", unit: "10³/µL", min: 4, max: 11, ref: "4.0 – 11.0" },
      { key: "platelets", name: "Platelets", nameUr: "پلیٹ لیٹس", unit: "10³/µL", min: 150, max: 450, ref: "150 – 450" },
      { key: "hematocrit", name: "Hematocrit", nameUr: "ہیماٹوکریٹ", unit: "%", min: 36, max: 50, ref: "36 – 50" },
    ],
    suggestions: [
      { en: "What does a low haemoglobin value mean?", ur: "ہیموگلوبن کم ہونے کا کیا مطلب ہے؟" },
      { en: "How often should a CBC be repeated?", ur: "سی بی سی کتنی بار دہرانی چاہیے؟" },
      { en: "Which foods are linked to iron levels?", ur: "آئرن کی سطح سے کون سی غذائیں منسلک ہیں؟" },
    ],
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
      bar: "#d97706",
    },
    description:
      "HbA1c and fasting glucose values from laboratory reports, plus your own blood sugar readings tracked over months.",
    descriptionUr:
      "لیبارٹری رپورٹس سے ایچ بی اے ون سی اور فاسٹنگ گلوکوز، اور آپ کی اپنی بلڈ شوگر ریڈنگز۔",
    markers: [
      { key: "hba1c", name: "HbA1c", nameUr: "ایچ بی اے ون سی", unit: "%", min: 4, max: 5.6, ref: "4.0 – 5.6" },
      { key: "fasting_glucose", name: "Fasting glucose", nameUr: "فاسٹنگ گلوکوز", unit: "mg/dL", min: 70, max: 99, ref: "70 – 99" },
      { key: "random_glucose", name: "Random glucose", nameUr: "رینڈم گلوکوز", unit: "mg/dL", min: 70, max: 140, ref: "70 – 140" },
    ],
    suggestions: [
      { en: "What is HbA1c and why is it tracked?", ur: "ایچ بی اے ون سی کیا ہے اور کیوں دیکھا جاتا ہے؟" },
      { en: "How is fasting glucose measured?", ur: "فاسٹنگ گلوکوز کیسے ماپا جاتا ہے؟" },
      { en: "What does a borderline HbA1c suggest?", ur: "حد کے قریب ایچ بی اے ون سی کیا بتاتا ہے؟" },
    ],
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
      bar: "#0284c7",
    },
    description:
      "Creatinine, urea and eGFR from kidney function reports — the markers doctors usually review together.",
    descriptionUr:
      "گردوں کے فعل کی رپورٹ سے کریٹینائن، یوریا اور ای جی ایف آر — وہی مارکرز جنہیں ڈاکٹر اکٹھے دیکھتے ہیں۔",
    markers: [
      { key: "creatinine", name: "Creatinine", nameUr: "کریٹینائن", unit: "mg/dL", min: 0.6, max: 1.3, ref: "0.6 – 1.3" },
      { key: "urea", name: "Urea", nameUr: "یوریا", unit: "mg/dL", min: 15, max: 40, ref: "15 – 40" },
      { key: "egfr", name: "eGFR", nameUr: "ای جی ایف آر", unit: "mL/min/1.73m²", min: 90, max: 140, ref: "Above 90" },
      { key: "uric_acid", name: "Uric acid", nameUr: "یورک ایسڈ", unit: "mg/dL", min: 2.4, max: 6, ref: "2.4 – 6.0" },
    ],
    suggestions: [
      { en: "What does eGFR tell me?", ur: "ای جی ایف آر کیا بتاتا ہے؟" },
      { en: "Why are creatinine and urea read together?", ur: "کریٹینائن اور یوریا اکٹھے کیوں دیکھے جاتے ہیں؟" },
      { en: "Does drinking water change creatinine?", ur: "پانی پینے سے کریٹینائن بدلتا ہے؟" },
    ],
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
      bar: "#059669",
    },
    description:
      "ALT, AST, bilirubin and ALP from liver function reports, with historical comparison for the active profile.",
    descriptionUr:
      "جگر کے فعل کی رپورٹ سے ALT، AST، بلیروبن اور ALP، فعال پروفائل کے ساتھ تاریخی موازنہ۔",
    markers: [
      { key: "alt", name: "ALT", nameUr: "اے ایل ٹی", unit: "U/L", min: 7, max: 56, ref: "7 – 56" },
      { key: "ast", name: "AST", nameUr: "اے ایس ٹی", unit: "U/L", min: 10, max: 40, ref: "10 – 40" },
      { key: "bilirubin", name: "Bilirubin", nameUr: "بلیروبن", unit: "mg/dL", min: 0.1, max: 1.2, ref: "0.1 – 1.2" },
      { key: "alp", name: "ALP", nameUr: "اے ایل پی", unit: "U/L", min: 44, max: 147, ref: "44 – 147" },
    ],
    suggestions: [
      { en: "What does a raised ALT mean?", ur: "ALT بڑھنے کا کیا مطلب ہے؟" },
      { en: "Are ALT and AST always read together?", ur: "کیا ALT اور AST ہمیشہ اکٹھے دیکھے جاتے ہیں؟" },
      { en: "What can affect bilirubin results?", ur: "بلیروبن کے نتائج پر کیا اثر ڈال سکتا ہے؟" },
    ],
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
      bar: "#087f86",
    },
    description:
      "Total cholesterol, LDL, HDL and triglycerides from lipid reports, plus manual blood pressure and heart-rate readings.",
    descriptionUr:
      "لپڈ رپورٹ سے کولیسٹرول، LDL، HDL اور ٹرائگلیسرائیڈز، اور دستی بلڈ پریشر و دل کی دھڑکن کی ریڈنگز۔",
    markers: [
      { key: "total_cholesterol", name: "Total cholesterol", nameUr: "کل کولیسٹرول", unit: "mg/dL", min: 120, max: 200, ref: "Below 200" },
      { key: "ldl", name: "LDL", nameUr: "ایل ڈی ایل", unit: "mg/dL", min: 40, max: 100, ref: "Below 100" },
      { key: "hdl", name: "HDL", nameUr: "ایچ ڈی ایل", unit: "mg/dL", min: 40, max: 90, ref: "Above 40" },
      { key: "triglycerides", name: "Triglycerides", nameUr: "ٹرائگلیسرائیڈز", unit: "mg/dL", min: 40, max: 150, ref: "Below 150" },
    ],
    suggestions: [
      { en: "What is the difference between LDL and HDL?", ur: "LDL اور HDL میں کیا فرق ہے؟" },
      { en: "When is a blood pressure reading high?", ur: "بلڈ پریشر کی ریڈنگ کب زیادہ سمجھی جاتی ہے؟" },
      { en: "How should I measure BP at home?", ur: "گھر پر بلڈ پریشر کیسے ماپیں؟" },
    ],
  },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);

export const STATUS_META = {
  normal: { labelKey: "normal", className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  borderline: { labelKey: "borderline", className: "bg-amber-50 text-amber-700 border-amber-200" },
  low: { labelKey: "low", className: "bg-red-50 text-red-700 border-red-200" },
  high: { labelKey: "high", className: "bg-red-50 text-red-700 border-red-200" },
  critical: { labelKey: "critical", className: "bg-rose-100 text-rose-900 border-rose-300" },
};

export const STATUS_ORDER = { normal: 0, borderline: 1, low: 2, high: 2, critical: 3 };

export function statusFor(value, marker) {
  if (value == null || Number.isNaN(Number(value))) return "normal";
  const v = Number(value);
  if (v > marker.max * 1.5 || v < marker.min * 0.5) return "critical";
  if (v > marker.max) return v <= marker.max * 1.08 ? "borderline" : "high";
  if (v < marker.min) return v >= marker.min * 0.92 ? "borderline" : "low";
  return "normal";
}

export function worstStatus(statuses) {
  return statuses.reduce((worst, s) => (STATUS_ORDER[s] > STATUS_ORDER[worst] ? s : worst), "normal");
}