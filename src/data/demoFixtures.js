import { CATEGORIES, statusFor, worstStatus } from "@/config/categories";
import { daysAgo, newId } from "@/services/db";

const FIXTURES = {
  blood: [
    { hemoglobin: 11.2, rbc: 4.1, wbc: 7.2, platelets: 250, hematocrit: 35 },
    { hemoglobin: 13.4, rbc: 4.8, wbc: 6.4, platelets: 275, hematocrit: 40 },
    { hemoglobin: 12.1, rbc: 4.4, wbc: 8.1, platelets: 230, hematocrit: 37 },
  ],
  diabetes: [
    { hba1c: 6.1, fasting_glucose: 108, random_glucose: 142 },
    { hba1c: 5.4, fasting_glucose: 92, random_glucose: 118 },
    { hba1c: 6.4, fasting_glucose: 121, random_glucose: 156 },
  ],
  kidney: [
    { creatinine: 1.12, urea: 34, egfr: 88, uric_acid: 5.2 },
    { creatinine: 0.95, urea: 28, egfr: 96, uric_acid: 4.6 },
    { creatinine: 1.28, urea: 42, egfr: 79, uric_acid: 6.4 },
  ],
  liver: [
    { alt: 62, ast: 38, bilirubin: 1.0, alp: 120 },
    { alt: 31, ast: 24, bilirubin: 0.7, alp: 88 },
    { alt: 44, ast: 33, bilirubin: 1.1, alp: 104 },
  ],
  heart: [
    { total_cholesterol: 214, ldl: 132, hdl: 44, triglycerides: 168 },
    { total_cholesterol: 186, ldl: 104, hdl: 52, triglycerides: 132 },
    { total_cholesterol: 198, ldl: 118, hdl: 47, triglycerides: 145 },
  ],
};

export const EXPLANATIONS = {
  blood: {
    en: `### What this report shows\n\nThis demo **Complete Blood Count** lists the main blood cell markers. Values outside the printed reference range are labelled so you can see which ones a clinician may want to review.\n\n- **Haemoglobin** carries oxygen. A value below the range may be associated with anaemia, which has many possible causes.\n- **WBC** is part of immune response and can change with infection or inflammation.\n- **Platelets** support clotting; small shifts are common.\n\n### What to do next\n\nCompare these numbers with the reference range printed on your own laboratory report, and discuss any repeated out-of-range value with your doctor.`,
    ur: `### اس رپورٹ میں کیا نظر آتا ہے\n\nیہ ڈیمو **مکمل خون کی گنتی** خون کے اہم مارکرز دکھاتی ہے۔ جو اقدار دی گئی حد سے باہر ہیں وہ نمایاں کی گئی ہیں تاکہ آپ دیکھ سکیں کون سی اقدار ڈاکٹر کے جائزے کی متقاضی ہیں۔\n\n- **ہیموگلوبن** آکسیجن پہنچاتا ہے۔ حد سے کم قدر خون کی کمی سے منسلک ہو سکتی ہے جس کی کئی وجوہات ہوتی ہیں۔\n- **سفید خلیے (WBC)** مدافعتی نظام کا حصہ ہیں اور انفیکشن یا سوزش سے بدل سکتے ہیں۔\n- **پلیٹ لیٹس** خون جمنے میں مدد دیتے ہیں۔\n\n### آگے کیا کریں\n\nان اقدار کا موازنہ اپنی لیبارٹری رپورٹ میں دی گئی حد سے کریں اور بار بار حد سے باہر آنے والی قدر اپنے ڈاکٹر سے ضرور زیرِ بحث لائیں۔`,
    warnings: [
      "One or more demo values fall outside the reference range — check them against your original report.",
      "Reference ranges vary by laboratory, age and sex.",
    ],
    warningsUr: [
      "ایک یا زیادہ ڈیمو اقدار حوالہ جاتی حد سے باہر ہیں — انہیں اپنی اصل رپورٹ سے ملائیں۔",
      "حوالہ جاتی حدیں لیبارٹری، عمر اور جنس کے مطابق مختلف ہوتی ہیں۔",
    ],
    sources: ["Synthetic CBC demo fixture", "WHO anaemia guidance — educational summary", "Laboratory handbook: CBC interpretation (demo citation)"],
  },
  diabetes: {
    en: `### What this report shows\n\nThis demo **HbA1c and glucose** report reflects average blood sugar over recent months plus a single fasting sample.\n\n- **HbA1c** estimates the average glucose of roughly the last 2–3 months. Small changes between reports matter more than one reading.\n- **Fasting glucose** is a single point in time and is affected by the previous night's meal and sleep.\n\n### What to do next\n\nKeep the reports in order so the trend is visible, and review the pattern with your doctor rather than acting on one number.`,
    ur: `### اس رپورٹ میں کیا نظر آتا ہے\n\nیہ ڈیمو **ایچ بی اے ون سی اور گلوکوز** رپورٹ گزشتہ مہینوں کی اوسط بلڈ شوگر اور ایک فاسٹنگ نمونہ دکھاتی ہے۔\n\n- **ایچ بی اے ون سی** تقریباً پچھلے دو سے تین ماہ کی اوسط شوگر بتاتا ہے۔ ایک ریڈنگ سے زیادہ رپورٹس کے درمیان فرق اہم ہے۔\n- **فاسٹنگ گلوکوز** ایک وقت کی قدر ہے جو پچھلی رات کے کھانے اور نیند سے متاثر ہوتی ہے۔\n\n### آگے کیا کریں\n\nرپورٹس کو ترتیب سے رکھیں تاکہ رجحان نظر آئے، اور ایک عدد پر فیصلہ کرنے کے بجائے مجموعی رجحان اپنے ڈاکٹر سے زیرِ بحث لائیں۔`,
    warnings: [
      "HbA1c is an estimate and can be affected by some blood conditions.",
      "A single glucose reading does not establish a diagnosis.",
    ],
    warningsUr: [
      "ایچ بی اے ون سی ایک تخمینہ ہے اور بعض خون کی حالتوں سے متاثر ہو سکتا ہے۔",
      "ایک گلوکوز ریڈنگ سے تشخیص قائم نہیں ہوتی۔",
    ],
    sources: ["Synthetic diabetes demo fixture", "ADA educational summary (demo citation)", "Laboratory handbook: HbA1c method notes"],
  },
  kidney: {
    en: `### What this report shows\n\nThis demo **Kidney Function Test** groups the markers clinicians usually read together.\n\n- **Creatinine** is a waste product filtered by the kidneys; it is influenced by muscle mass and hydration.\n- **Urea** rises with dehydration and protein intake as well as kidney function.\n- **eGFR** is an estimate of filtration, calculated from creatinine plus age and sex.\n\n### What to do next\n\nRead these together rather than in isolation, and ask your doctor how the values compare with your earlier reports.`,
    ur: `### اس رپورٹ میں کیا نظر آتا ہے\n\nیہ ڈیمو **گردوں کے فعل کا ٹیسٹ** وہ مارکرز اکٹھے دکھاتا ہے جنہیں ڈاکٹر عموماً ایک ساتھ دیکھتے ہیں۔\n\n- **کریٹینائن** ایک فضلہ مادہ ہے جسے گردے چھانتے ہیں؛ یہ عضلات اور پانی کی مقدار سے متاثر ہوتا ہے۔\n- **یوریا** پانی کی کمی اور پروٹین کے استعمال سے بھی بڑھتا ہے۔\n- **ای جی ایف آر** فلٹریشن کا تخمینہ ہے جو کریٹینائن، عمر اور جنس سے شمار ہوتا ہے۔\n\n### آگے کیا کریں\n\nانہیں الگ الگ نہیں بلکہ اکٹھے دیکھیں اور اپنے ڈاکٹر سے پوچھیں کہ یہ اقدار پچھلی رپورٹس کے مقابلے میں کیسی ہیں۔`,
    warnings: [
      "eGFR is an estimate, not a measured filtration rate.",
      "Hydration and recent exercise can change creatinine.",
    ],
    warningsUr: [
      "ای جی ایف آر ایک تخمینہ ہے، ناپا ہوا فلٹریشن ریٹ نہیں۔",
      "پانی کی مقدار اور حالیہ ورزش کریٹینائن بدل سکتی ہے۔",
    ],
    sources: ["Synthetic KFT demo fixture", "KDIGO educational summary (demo citation)", "Laboratory handbook: creatinine assay notes"],
  },
  liver: {
    en: `### What this report shows\n\nThis demo **Liver Function Test** covers enzymes and bilirubin.\n\n- **ALT** is fairly liver-specific; **AST** is also found in muscle.\n- **ALP** relates to bile flow and bone.\n- **Bilirubin** is a breakdown product processed by the liver.\n\n### What to do next\n\nMild elevations are common and can be temporary. Ask your doctor whether the pattern should be repeated before drawing conclusions.`,
    ur: `### اس رپورٹ میں کیا نظر آتا ہے\n\nیہ ڈیمو **جگر کے فعل کا ٹیسٹ** انزائمز اور بلیروبن دکھاتا ہے۔\n\n- **ALT** خاص طور پر جگر سے متعلق ہے؛ **AST** عضلات میں بھی پایا جاتا ہے۔\n- **ALP** صفرا کی روانی اور ہڈیوں سے متعلق ہے۔\n- **بلیروبن** ایک ٹوٹنے والا مادہ ہے جسے جگر پر کارروائی کرتا ہے۔\n\n### آگے کیا کریں\n\nہلکا اضافہ عام اور عارضی ہو سکتا ہے۔ اپنے ڈاکٹر سے پوچھیں کہ نتیجہ اخذ کرنے سے پہلے ٹیسٹ دہرایا جانا چاہیے یا نہیں۔`,
    warnings: [
      "ALT and AST can rise temporarily after exercise or illness.",
      "Reference ranges differ between laboratories.",
    ],
    warningsUr: [
      "ALT اور AST ورزش یا بیماری کے بعد عارضی طور پر بڑھ سکتے ہیں۔",
      "حوالہ جاتی حدیں لیبارٹری کے لحاظ سے مختلف ہوتی ہیں۔",
    ],
    sources: ["Synthetic LFT demo fixture", "AASLD educational summary (demo citation)", "Laboratory handbook: liver panel notes"],
  },
  heart: {
    en: `### What this report shows\n\nThis demo **lipid profile** lists cholesterol fractions and triglycerides.\n\n- **LDL** is often called the "bad" cholesterol fraction; **HDL** is the "good" fraction.\n- **Triglycerides** respond to recent meals, alcohol and activity.\n- **Total cholesterol** combines the fractions.\n\n### What to do next\n\nOne lipid report describes a moment in time. Review the trend with your doctor, who will consider your overall risk rather than a single number.`,
    ur: `### اس رپورٹ میں کیا نظر آتا ہے\n\nیہ ڈیمو **لپڈ پروفائل** کولیسٹرول کے حصے اور ٹرائگلیسرائیڈز دکھاتی ہے۔\n\n- **LDL** کو عموماً "خراب" کولیسٹرول کہا جاتا ہے؛ **HDL** "اچھا" حصہ ہے۔\n- **ٹرائگلیسرائیڈز** حالیہ کھانوں، الکحل اور سرگرمی سے متاثر ہوتے ہیں۔\n- **کل کولیسٹرول** تمام حصوں کا مجموعہ ہے۔\n\n### آگے کیا کریں\n\nایک لپڈ رپورٹ ایک وقت کی حالت بتاتی ہے۔ اپنے ڈاکٹر کے ساتھ رجحان دیکھیں، وہ ایک عدد کے بجائے مجموعی خطرے کو مدنظر رکھیں گے۔`,
    warnings: [
      "Triglycerides can be temporarily raised by a recent meal.",
      "Lipid targets depend on individual risk, which only a clinician can assess.",
    ],
    warningsUr: [
      "حالیہ کھانے سے ٹرائگلیسرائیڈز عارضی طور پر بڑھ سکتے ہیں۔",
      "لپڈ کے اہداف انفرادی خطرے پر منحصر ہیں، جس کا اندازہ صرف ڈاکٹر کر سکتا ہے۔",
    ],
    sources: ["Synthetic lipid demo fixture", "WHO cardiovascular risk educational summary", "Laboratory handbook: lipid panel notes"],
  },
};

const REPORT_TITLES = {
  blood: "Complete Blood Count",
  diabetes: "HbA1c & Glucose Panel",
  kidney: "Kidney Function Test",
  liver: "Liver Function Test",
  heart: "Lipid Profile",
};

const DATE_OFFSETS = [6, 38, 96];

export function buildReport(profileId, categoryId, values, offset, index = 0) {
  const category = CATEGORIES.find((c) => c.id === categoryId);
  const rows = category.markers
    .filter((m) => values[m.key] != null)
    .map((m) => ({
      key: m.key,
      name: m.name,
      nameUr: m.nameUr,
      value: values[m.key],
      unit: m.unit,
      ref: m.ref,
      status: statusFor(values[m.key], m),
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
    sources: explanation.sources,
  };
}

export function buildReports(profileId) {
  return CATEGORIES.flatMap((category) =>
    FIXTURES[category.id].map((values, i) => buildReport(profileId, category.id, values, DATE_OFFSETS[i], i))
  );
}

export function buildVitals(profileId) {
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
      source: "manual",
    });
  };
  // the current week, so the dashboard chart is populated
  push(0, 128, 82, 78, 8);
  push(1, 124, 80, 74, 8);
  push(2, 121, 79, 71, 9);
  push(3, 133, 86, 84, 20);
  push(4, 126, 81, 76, 8);
  push(5, 119, 77, 70, 8);
  push(6, 122, 78, 72, 8);
  // earlier history, roughly weekly
  const older = [
    [10, 130, 84, 80], [17, 127, 82, 77], [24, 135, 88, 86], [31, 123, 79, 73],
    [38, 120, 78, 71], [45, 131, 85, 82], [52, 125, 81, 76], [59, 118, 76, 69],
    [66, 129, 83, 79], [73, 136, 89, 88], [80, 124, 80, 74], [87, 121, 78, 72],
    [94, 128, 82, 78], [101, 133, 86, 83], [108, 119, 77, 70],
  ];
  older.forEach(([offset, s, d, hr]) => push(offset, s, d, hr, 9));
  return readings.sort((a, b) => new Date(b.date) - new Date(a.date));
}

const GREETINGS = {
  blood: "This is the Blood Health demo assistant. Ask about haemoglobin, red or white cells, or platelets. Replies are educational examples only.",
  diabetes: "This is the Diabetes Health demo assistant. Ask about HbA1c or glucose values. Replies are educational examples only.",
  kidney: "This is the Kidney Health demo assistant. Ask about creatinine, urea or eGFR. Replies are educational examples only.",
  liver: "This is the Liver Health demo assistant. Ask about ALT, AST, bilirubin or ALP. Replies are educational examples only.",
  heart: "This is the Heart & Blood Pressure demo assistant. Ask about lipids, blood pressure or heart rate. Replies are educational examples only.",
};

const SAMPLE_QUESTIONS = {
  blood: "What does haemoglobin measure?",
  diabetes: "How is HbA1c different from fasting glucose?",
  kidney: "Why is eGFR estimated rather than measured?",
  liver: "Can ALT rise without liver disease?",
  heart: "How should I read my blood pressure numbers?",
};

const ANSWERS = {
  blood:
    "Haemoglobin is the protein in red blood cells that carries oxygen. A value below the reference range can be associated with anaemia, but the cause varies and needs a clinician's assessment. Compare the number with the range printed on your own report, and note whether it has changed across reports. This is educational information, not a diagnosis.",
  diabetes:
    "HbA1c reflects average glucose over roughly two to three months, while fasting glucose is a single sample taken after not eating. Because they answer different questions, a clinician usually looks at both together and at how they change over time. This is educational information, not a diagnosis.",
  kidney:
    "eGFR is calculated from creatinine together with age and sex, so it is an estimate of filtration rather than a direct measurement. That is why a single value is read alongside creatinine, urea and your history. This is educational information, not a diagnosis.",
  liver:
    "ALT can rise temporarily after strenuous exercise, illness or some medicines, and mild elevations are not specific to one condition. The pattern across repeated tests matters more than one result. Discuss any persistent change with your doctor. This is educational information, not a diagnosis.",
  heart:
    "A blood pressure reading has two numbers: systolic (when the heart contracts) and diastolic (when it relaxes). Both are read together, and single readings vary with rest, position and stress. Keep a series of readings taken while seated and rested, and review the trend with a clinician. This is educational information, not a diagnosis.",
};

const MEDICINE_ANSWER =
  "I can't recommend medicines, doses or changes to any treatment. That decision belongs to your doctor, who knows your history and other prescriptions. I can help you understand what a report value means or how to record your readings.";
const MEDICINE_ANSWER_UR =
  "میں کسی دوا، خوراک یا علاج میں تبدیلی کی تجویز نہیں دے سکتا۔ یہ فیصلہ آپ کے ڈاکٹر کا ہے جو آپ کی تاریخ اور دیگر ادویات جانتے ہیں۔ میں رپورٹ کی قدر سمجھنے یا ریڈنگز محفوظ کرنے میں مدد کر سکتا ہوں۔";
const EMERGENCY_ANSWER =
  "This sounds like it could need urgent care. CareBridge AI is not an emergency service — please contact your local emergency number or the nearest emergency department now. If you are in Pakistan, Rescue 1122 is the emergency helpline.";
const EMERGENCY_ANSWER_UR =
  "یہ فوری طبی توجہ کی ضرورت ہو سکتی ہے۔ کیئر بریج اے آئی ایمرجنسی سروس نہیں ہے — براہ کرم ابھی اپنے مقامی ایمرجنسی نمبر یا قریبی ایمرجنسی شعبے سے رابطہ کریں۔ پاکستان میں ریسکیو 1122 ایمرجنسی ہیلپ لائن ہے۔";

export function demoReply(categoryId, message, lang = "en") {
  const text = message.toLowerCase();
  const urgent = /(chest pain|can't breathe|cannot breathe|shortness of breath|emergency|unconscious|سینے میں درد|سانس نہیں|ایمرجنسی)/.test(text);
  const medicine = /(medicine|medication|tablet|dose|dosage|mg\b|prescribe|دوا|ٹیبلٹ|خوراک)/.test(text);
  if (urgent) return lang === "ur" ? EMERGENCY_ANSWER_UR : EMERGENCY_ANSWER;
  if (medicine) return lang === "ur" ? MEDICINE_ANSWER_UR : MEDICINE_ANSWER;
  return ANSWERS[categoryId] || ANSWERS.blood;
}

export function buildChats(profileId) {
  return CATEGORIES.map((category) => ({
    id: newId("cht"),
    profileId,
    categoryId: category.id,
    title: SAMPLE_QUESTIONS[category.id],
    updatedAt: daysAgo(2, 12),
    messages: [
      { id: newId("msg"), role: "assistant", text: GREETINGS[category.id], at: daysAgo(2, 12) },
      { id: newId("msg"), role: "user", text: SAMPLE_QUESTIONS[category.id], at: daysAgo(2, 12) },
      { id: newId("msg"), role: "assistant", text: ANSWERS[category.id], at: daysAgo(2, 12) },
    ],
  }));
}

export function buildProfiles() {
  return [
    {
      id: newId("prf"),
      name: "Ayesha Khan",
      relation: "Self",
      sex: "female",
      age: 34,
      isDefault: true,
      createdAt: daysAgo(120),
    },
    {
      id: newId("prf"),
      name: "Bilal Khan",
      relation: "Father",
      sex: "male",
      age: 61,
      isDefault: false,
      createdAt: daysAgo(96),
    },
  ];
}

export { FIXTURES, GREETINGS, SAMPLE_QUESTIONS };