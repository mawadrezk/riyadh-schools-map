// ============================================================
// config.js: كل الأرقام والمسارات الثابتة في مكان واحد
// لو عايز تغير مسار ملف أو مركز الخريطة، غيره هنا بس
// ============================================================

// PUBLIC_URL بيخلي المسارات تشتغل على GitHub Pages (مجلد فرعي) وعلى Vercel
const PUBLIC = process.env.PUBLIC_URL || "";

export const SCHOOLS_URL = `${PUBLIC}/data/school.geojson`; // ملف المدارس
export const DISTRICTS_URL = `${PUBLIC}/data/riyadh-only.geojson`; // ملف الأحياء

export const RIYADH_CENTER = [46.68, 24.71]; // [طول، عرض]
export const RIYADH_ZOOM = 10;
export const SCHOOL_ZOOM = 16; // التقريب لما تدوس على مدرسة

export const NO_NAME = "بدون اسم"; // لو المدرسة اسمها فاضي
export const OUTSIDE = "خارج الأحياء"; // لو المدرسة مش جوه أي حي
export const LIST_LIMIT = 50; // أقصى عدد صفوف في القايمة (عشان السرعة)
export const MOBILE_QUERY = "(max-width: 768px)"; // تعريف "موبايل"
