// ============================================================
// hooks/useSchoolsData.js: تحميل الداتا + حالة التحميل والخطأ
// hook = دالة React بتحتفظ بـ state وبتستخدم useEffect
// ============================================================
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { SCHOOLS_URL, DISTRICTS_URL, NO_NAME } from "../config";
import { buildDistrictPolygons, findDistrictName, pickSchoolName } from "../utils/geo";

export default function useSchoolsData() {
  const [schools, setSchools] = useState([]); // كل المدارس
  const [districts, setDistricts] = useState([]); // أسماء الأحياء
  const [loading, setLoading] = useState(true); // لسه بنحمل؟
  const [error, setError] = useState(null); // رسالة الخطأ (لو حصل)
  const [attempt, setAttempt] = useState(0); // بيزيد لما تدوس "حاول تاني"

  // دالة بنرجعها للكومبوننت عشان زرار "حاول تاني"
  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    let cancelled = false; // لو الكومبوننت اتقفل قبل ما التحميل يخلص
    setLoading(true);
    setError(null);

    async function load() {
      try {
        // Promise.all: نجيب الملفين مع بعض
        const [schoolRes, districtRes] = await Promise.all([
          axios.get(SCHOOLS_URL),
          axios.get(DISTRICTS_URL),
        ]);
        if (cancelled) return;

        const polys = buildDistrictPolygons(districtRes.data.features);

        const list = schoolRes.data.features.map((f, i) => ({
          id: i, // رقم فريد (زي رقم البند في الـ BOQ)
          name: pickSchoolName(f.properties),
          coords: f.geometry.coordinates, // [طول، عرض]
          district: findDistrictName(f.geometry.coordinates, polys),
        }));
        // الأسماء الحقيقية الأول و"بدون اسم" في الآخر
        list.sort((a, b) => (a.name === NO_NAME) - (b.name === NO_NAME));

        setSchools(list);
        // أسماء الأحياء بدون تكرار (Set) ومرتبة
        setDistricts([...new Set(list.map((s) => s.district))].sort());
        setLoading(false);
      } catch (err) {
        if (cancelled) return;
        console.log("خطأ في تحميل الداتا:", err);
        setError("مقدرتش أحمل ملفات المدارس أو الأحياء. اتأكد إن الملفين في public/data.");
        setLoading(false);
      }
    }
    load();

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return { schools, districts, loading, error, reload };
}
