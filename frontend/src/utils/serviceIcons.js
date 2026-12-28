const KEYWORD_ICONS = [
  { keywords: ["walk"], icon: "🐕" },
  { keywords: ["sitting", "pet sit", "petsit"], icon: "🐾" },
  { keywords: ["board"], icon: "🏠" },
  { keywords: ["drop-in", "drop in", "dropin"], icon: "🏡" },
  { keywords: ["overnight", "night"], icon: "🌙" },
  { keywords: ["groom", "haircut", "trim"], icon: "✂️" },
  { keywords: ["cat"], icon: "🐱" },
  { keywords: ["train", "obedience"], icon: "🎓" },
  { keywords: ["bath", "wash"], icon: "🛁" },
  { keywords: ["feed", "meal"], icon: "🍽️" },
  { keywords: ["play", "exercise"], icon: "⚽" },
  { keywords: ["daycare", "day care", "daytime"], icon: "☀️" },
  { keywords: ["taxi", "transport", "pickup"], icon: "🚗" },
  { keywords: ["puppy"], icon: "🐶" },
  { keywords: ["bird", "avian"], icon: "🐦" },
  { keywords: ["fish", "aquarium"], icon: "🐠" },
  { keywords: ["rabbit", "bunny"], icon: "🐰" },
  { keywords: ["reptile", "snake", "lizard"], icon: "🦎" },
  { keywords: ["horse", "equine"], icon: "🐴" },
  { keywords: ["medication", "medicine", "vet"], icon: "💊" },
];

const ALL_ICONS = [
  "🐕", "🐾", "🏠", "🏡", "🌙", "✂️", "🐱", "🎓", "🛁", "🍽️",
  "⚽", "☀️", "🚗", "🐶", "🐦", "🐠", "🐰", "🦎", "🐴", "💊",
  "🦮", "🐕‍🦺", "🧸", "🎾", "🌿", "🏖️", "📋", "💛", "🌈", "⭐",
];

export const getServiceIcons = (services) => {
  const used = new Set();
  return (services || []).map((s) => {
    const lower = (s.serviceName || "").toLowerCase();
    for (const { keywords, icon } of KEYWORD_ICONS) {
      if (keywords.some((k) => lower.includes(k)) && !used.has(icon)) {
        used.add(icon);
        return icon;
      }
    }
    const available = ALL_ICONS.find((ic) => !used.has(ic));
    const icon = available || "🐾";
    used.add(icon);
    return icon;
  });
};
