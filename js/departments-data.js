// قائمة مقررات خطة كلية التمريض - جامعة جازان (من المستوى الثالث إلى الثامن)
// يمكنك تعديل هذه القائمة إذا تغيرت خطة الكلية
export const LEVEL_LABELS = {
  3: "المستوى الثالث",
  4: "المستوى الرابع",
  5: "المستوى الخامس",
  6: "المستوى السادس",
  7: "المستوى السابع",
  8: "المستوى الثامن",
};

export const DEPARTMENTS = [
  // المستوى الثالث
  { id: "sehi201",   name: "صحي201 - الكيمياء الحيوية",                              icon: "🧪", level: 3 },
  { id: "tmrd211",   name: "تمرض211 - علم وظائف الأعضاء",                            icon: "🫀", level: 3 },
  { id: "tmrd213",   name: "تمرض213 - علم الاحياء الدقيقة الطبية",                    icon: "🦠", level: 3 },
  { id: "tshrh220",  name: "تشرح220 - مقدمة في التشريح البشري",                       icon: "🦴", level: 3 },
  { id: "tmrd221",   name: "تمرض221 - أساسيات التمريض 1",                             icon: "📋", level: 3 },

  // المستوى الرابع
  { id: "zaka101",   name: "ذكاء101 - مقدمة في الذكاء الاصطناعي",                     icon: "🤖", level: 4 },
  { id: "slm102",    name: "سلم102 - ثقافة إسلامية 2",                                icon: "☪️", level: 4 },
  { id: "tmrd212",   name: "تمرض212 - علم الامراض",                                   icon: "🧬", level: 4 },
  { id: "tmrd222",   name: "تمرض222 - أساسيات التمريض 2",                             icon: "📋", level: 4 },
  { id: "tmrd223",   name: "تمرض223 - التقييم الصحي",                                 icon: "🩺", level: 4 },
  { id: "skl243",    name: "صكل243 - مقدمة لأخلاقيات المهن الصحية",                    icon: "⚖️", level: 4 },

  // المستوى الخامس
  { id: "ekhtr301",  name: "اختر301 - اقتصاديات الصحة",                               icon: "💰", level: 5 },
  { id: "ekhtr302",  name: "اختر302 - الوراثة البشرية في ممارسة التمريض",             icon: "🧬", level: 5 },
  { id: "tmrd314",   name: "تمرض314 - التغذية",                                       icon: "🥗", level: 5 },
  { id: "tmrd315",   name: "تمرض315 - علم الادوية",                                   icon: "💊", level: 5 },
  { id: "tmrd331",   name: "تمرض331 - تمريض رعاية البالغين 1",                        icon: "🏥", level: 5 },
  { id: "tmrd352a",  name: "تمرض352 - تمريض النساء والتوليد",                         icon: "👶", level: 5 },

  // المستوى السادس
  { id: "ehsa222",   name: "إحصا222 - أساسيات الإحصاء الحيوي",                        icon: "📊", level: 6 },
  { id: "tmrd332",   name: "تمرض332 - تمريض رعاية البالغين 2",                        icon: "🏥", level: 6 },
  { id: "tmrd353",   name: "تمرض353 - تمريض الاطفال",                                 icon: "🧒", level: 6 },
  { id: "tmrd354",   name: "تمرض354 - التعليم التمريضي",                              icon: "🎓", level: 6 },
  { id: "tmrd371",   name: "تمرض371 - المعلوماتية الصحية",                            icon: "💻", level: 6 },

  // المستوى السابع
  { id: "aam352",    name: "عام352 - طرق البحث العلمي",                               icon: "🔬", level: 7 },
  { id: "ekhtr403",  name: "اختر403 - تغيير نمط الحياة في الامراض المزمنة",           icon: "❤️", level: 7 },
  { id: "ekhtr404",  name: "اختر404 - الرعاية التلطيفية",                             icon: "🕊️", level: 7 },
  { id: "tmrd433",   name: "تمرض433 - تمريض الطوارئ والحالات الحرجة",                 icon: "🚑", level: 7 },
  { id: "tmrd455",   name: "تمرض455 - تمريض صحة المجتمع",                             icon: "🏘️", level: 7 },
  { id: "tmrd456",   name: "تمرض456 - تمريض المسنين",                                 icon: "👴", level: 7 },

  // المستوى الثامن
  { id: "aam353",    name: "عام353 - كتابة البحث العلمي",                             icon: "📝", level: 8 },
  { id: "ekhtr405",  name: "اختر405 - أساسيات التأهيل",                               icon: "🦽", level: 8 },
  { id: "ekhtr406",  name: "اختر406 - طرق الاستشارات",                                icon: "🗣️", level: 8 },
  { id: "tmrd441",   name: "تمرض441 - التمريض النفسي والعقلي",                        icon: "🧠", level: 8 },
  { id: "tmrd461",   name: "تمرض461 - إدارة التمريض",                                 icon: "📁", level: 8 },
  { id: "tmrd462",   name: "تمرض462 - إدارة الجودة الشاملة",                          icon: "✅", level: 8 },
  { id: "tmrd472",   name: "تمرض472 - التمريض المبني على البراهين",                   icon: "📚", level: 8 },
  { id: "tmrd473",   name: "تمرض473 - علم الوبائيات",                                 icon: "🧫", level: 8 },
];

export function getDepartmentById(id) {
  return DEPARTMENTS.find(d => d.id === id) || null;
}

// يرجع المقررات مجمعة حسب المستوى: [{ level, label, items: [...] }, ...]
export function getDepartmentsGroupedByLevel() {
  const levels = [...new Set(DEPARTMENTS.map(d => d.level))].sort((a, b) => a - b);
  return levels.map(level => ({
    level,
    label: LEVEL_LABELS[level] || `المستوى ${level}`,
    items: DEPARTMENTS.filter(d => d.level === level),
  }));
}
