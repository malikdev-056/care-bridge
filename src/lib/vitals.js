export function bpStatus(systolic, diastolic) {
  const s = Number(systolic);
  const d = Number(diastolic);
  if (s >= 180 || d >= 120) return "critical";
  if (s >= 140 || d >= 90) return "high";
  if (s >= 130 || d >= 85) return "borderline";
  if (s < 90 || d < 60) return "low";
  return "normal";
}

export const BP_ADVICE = {
  normal: {
    en: "This reading sits inside the usual home-monitoring range. Keep recording it so the trend stays visible.",
    ur: "یہ ریڈنگ گھریلو نگرانی کی معمول کی حد میں ہے۔ اسے ریکارڈ کرتے رہیں تاکہ رجحان نظر آتا رہے۔",
  },
  borderline: {
    en: "This reading is slightly above the usual range. Rest for five minutes and measure again; if it stays raised, discuss it with your doctor.",
    ur: "یہ ریڈنگ معمول کی حد سے کچھ زیادہ ہے۔ پانچ منٹ آرام کر کے دوبارہ ماپیں؛ اگر بلند رہے تو ڈاکٹر سے بات کریں۔",
  },
  high: {
    en: "This reading is above the usual home range. Recheck after resting, keep a record, and arrange a review with a healthcare professional.",
    ur: "یہ ریڈنگ معمول کی حد سے زیادہ ہے۔ آرام کے بعد دوبارہ ماپیں، ریکارڈ رکھیں اور طبی ماہر سے جائزہ لیں۔",
  },
  critical: {
    en: "This is a very high reading. If you also have chest pain, breathlessness, weakness or vision changes, seek urgent medical care now.",
    ur: "یہ بہت زیادہ ریڈنگ ہے۔ اگر سینے میں درد، سانس کی تنگی، کمزوری یا نظر میں تبدیلی بھی ہو تو فوراً طبی امداد حاصل کریں۔",
  },
  low: {
    en: "This reading is lower than usual. If you feel dizzy or faint, sit or lie down and seek advice from a healthcare professional.",
    ur: "یہ ریڈنگ معمول سے کم ہے۔ اگر چکر یا بے ہوشی محسوس ہو تو بیٹھ یا لیٹ جائیں اور طبی ماہر سے مشورہ کریں۔",
  },
};

export function readingStatusLabelKey(status) {
  return status;
}