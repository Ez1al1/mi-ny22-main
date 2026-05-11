/**
 * Lightweight, dependency-free i18n.
 * EN is fully filled. AR / UR / BN have priority strings stubbed and fall
 * back to English at runtime for any missing key.
 *
 * To complete: have a native speaker translate the remaining strings.
 * Arabic and Urdu render right-to-left automatically via <LanguageProvider>.
 */

export type Locale = "en" | "ar" | "ur" | "bn";

export const LOCALES: { code: Locale; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "English",  dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "ur", label: "اردو",     dir: "rtl" },
  { code: "bn", label: "বাংলা",    dir: "ltr" },
];

export type Dict = Record<string, string>;

export const dictionaries: Record<Locale, Dict> = {
  en: {
    "nav.howItWorks":     "How it works",
    "nav.graves":         "Graves",
    "nav.services":       "Funeral services",
    "nav.directory":      "Directory",
    "nav.findAGrave":     "Find a grave",
    "nav.faq":            "FAQ",
    "nav.urgent":         "Need help now",

    "hero.eyebrow":       "A project of Markaz e Islami New York",
    "hero.title":         "A dignified resting place for our Muslim community.",
    "hero.subtitle":      "MI-NY.net is a Sharia-aligned platform to reserve a grave in our dedicated Muslim section at the historic Roslyn Cemetery. Plan ahead, or arrange with urgency — with the same clarity, dignity, and care.",
    "hero.planAhead":     "Planning ahead",
    "hero.planAheadDesc": "I want to reserve a grave for myself or my family for the future.",
    "hero.immediate":     "Immediate need",
    "hero.immediateDesc": "A loved one has passed. I need help arranging a burial right away.",
    "hero.viewGraves":    "View available graves",
    "hero.learnMore":     "Learn how it works",
    "hero.urgentLine":    "Urgent line",

    "cart.title":         "Your selection",
    "cart.empty":         "No graves selected yet.",
    "cart.subtotal":      "Subtotal",
    "cart.total":         "Estimated total",
    "cart.review":        "Review purchase agreement",
    "cart.holdNote":      "Selecting a grave places a 72-hour soft hold — no payment required.",

    "common.callUrgent":  "Call urgent line",
    "common.whatsapp":    "WhatsApp us",
  },

  /* Arabic — priority strings only. Fallback to English for missing keys. */
  ar: {
    "nav.howItWorks":     "كيف يعمل",
    "nav.graves":         "القبور",
    "nav.services":       "خدمات الجنازة",
    "nav.urgent":         "أحتاج المساعدة الآن",
    "hero.title":         "مكان كريم لراحة مجتمعنا المسلم.",
    "hero.planAhead":     "التخطيط مسبقاً",
    "hero.immediate":     "حاجة عاجلة",
    "hero.viewGraves":    "عرض القبور المتاحة",
    "hero.urgentLine":    "خط الطوارئ",
    "common.callUrgent":  "اتصل بخط الطوارئ",
  },

  /* Urdu — priority strings only. */
  ur: {
    "nav.howItWorks":     "یہ کیسے کام کرتا ہے",
    "nav.graves":         "قبریں",
    "nav.services":       "تدفین کی خدمات",
    "nav.urgent":         "ابھی مدد چاہیے",
    "hero.title":         "ہماری مسلم برادری کے لیے ایک باوقار آرام گاہ۔",
    "hero.planAhead":     "پہلے سے منصوبہ بندی",
    "hero.immediate":     "فوری ضرورت",
    "hero.viewGraves":    "دستیاب قبریں دیکھیں",
    "hero.urgentLine":    "ہنگامی لائن",
    "common.callUrgent":  "ہنگامی لائن پر کال کریں",
  },

  /* Bengali — priority strings only. */
  bn: {
    "nav.howItWorks":     "এটা কীভাবে কাজ করে",
    "nav.graves":         "কবর",
    "nav.services":       "জানাজা সেবা",
    "nav.urgent":         "এখনই সাহায্য দরকার",
    "hero.title":         "আমাদের মুসলিম সম্প্রদায়ের জন্য একটি মর্যাদাপূর্ণ বিশ্রামস্থল।",
    "hero.planAhead":     "আগে থেকে পরিকল্পনা",
    "hero.immediate":     "জরুরি প্রয়োজন",
    "hero.viewGraves":    "উপলব্ধ কবর দেখুন",
    "hero.urgentLine":    "জরুরি লাইন",
    "common.callUrgent":  "জরুরি লাইনে কল করুন",
  },
};

/** Look up a string with English fallback. */
export function tr(locale: Locale, key: string): string {
  return dictionaries[locale]?.[key] ?? dictionaries.en[key] ?? key;
}
