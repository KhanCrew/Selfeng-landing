// Page copy that more than one component reads. Facts only from PRODUCT.md; no invented numbers.
export const PRICE = 880000;

export const SKILLS = [
  { name: "Grammar", icon: "grammar", en: "I am agree.", fix: "I agree.", uz: "«agree» fe’l, oldidan «am» kerak emas" },
  { name: "Speaking", icon: "speaking", en: "Could you say that again, please?", uz: "Iltimos, yana bir bor aytib yuborasizmi?" },
  { name: "Listening", icon: "listening", en: "I’m gonna call you later.", uz: "gonna = going to: jonli nutqda shunday eshitiladi" },
  { name: "Reading", icon: "reading", en: "Skim first, then read for detail.", uz: "Avval ko‘z yugurtiring, keyin sinchiklab o‘qing" },
  { name: "Writing", icon: "writing", en: "I’m writing to ask about the course.", uz: "Kurs haqida so‘rash uchun yozyapman" },
  { name: "Vocabulary", icon: "vocabulary", en: "fluent", uz: "ravon, erkin (gapirish haqida)" },
  { name: "Phrasal verbs", icon: "phrasal", en: "Don’t give up!", uz: "give up: taslim bo‘lmoq" },
  { name: "Idioms", icon: "idioms", en: "Let’s break the ice.", uz: "suhbatni boshlab yubormoq" },
  { name: "Collocations", icon: "collocations", en: "make a decision", uz: "qaror qabul qilmoq («do a decision» emas)" },
];

// One English line per level: the sentence grows as the level does.
export const STAGES = [
  { name: "Foundation", from: "0", to: "A1", en: "Hi! I’m Aziz. I’m from Tashkent.", uz: "O‘zingizni tanishtirasiz, oddiy savollarga javob berasiz" },
  { name: "Building", from: "A1", to: "A2", en: "Last summer I visited my grandparents in Samarkand.", uz: "O‘tgan voqealar, oila, kundalik hayot haqida gapirasiz" },
  { name: "Fluency", from: "A2", to: "B1", en: "If I had more free time, I would travel more.", uz: "Fikringizni tushuntirasiz, sayohatda bemalol muloqot qilasiz" },
  { name: "Confidence", from: "B1", to: "B2", en: "I’ve been learning English for a year, and it’s really paying off.", uz: "Film va suhbatni tushunasiz, tabiiy va ishonchli gapirasiz" },
];
