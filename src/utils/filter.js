// ============================================================
// utils/filter.js: منطق الفلتر في مكان واحد (single source of truth)
// القايمة والخريطة الاتنين بيستخدموا filterSchools، فمفيش نسختين
// ============================================================

// فلتر بشرطين لازم يتحققوا مع بعض: الاسم + الحي
export function filterSchools(schools, query, district) {
  const q = query.trim().toLowerCase();
  return schools.filter((s) => {
    const okName = q === "" || s.name.toLowerCase().includes(q); // الشرط 1
    const okDistrict = district === "" || s.district === district; // الشرط 2 ("" = كل الأحياء)
    return okName && okDistrict;
  });
}

// عدد المدارس في كل حي (بعد البحث بالاسم بس)
export function countByDistrict(schools, query) {
  const q = query.trim().toLowerCase();
  const counts = {}; // مثال: { "الصحافة": 12 }
  schools.forEach((s) => {
    if (q === "" || s.name.toLowerCase().includes(q)) {
      counts[s.district] = (counts[s.district] || 0) + 1;
    }
  });
  return counts;
}

// نحول نتيجة الفلتر لشرط SQL للخريطة (definitionExpression، زي Definition Query)
// بدل ما نكتب الفلتر مرة تانية بصيغة SQL، بنقول للخريطة: اعرض بس المدارس دي (بالـ sid)
export function toDefinitionExpression(filtered, total) {
  if (filtered.length === total) return "1=1"; // الكل
  if (filtered.length === 0) return "1=0"; // ولا واحدة
  return `sid IN (${filtered.map((s) => s.id).join(",")})`;
}
