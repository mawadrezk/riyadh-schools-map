// ============================================================
// map/layers.js: الطبقات (الأحياء + المدارس)
// ============================================================
import GeoJSONLayer from "@arcgis/core/layers/GeoJSONLayer"; // ده الأداة الجاهزة لطبقات GeoJSON
import { DISTRICTS_URL } from "../config";

// طبقة حدود الأحياء: GeoJSONLayer بتاخد لينك الملف مباشرة
export function createDistrictsLayer() {
  return new GeoJSONLayer({
    url: DISTRICTS_URL,
    title: "الأحياء",
    renderer: {
      type: "simple",
      // simple-fill: مضلع شفاف بحدود رمادي
      symbol: {
        type: "simple-fill",
        color: [0, 0, 0, 0],
        outline: { color: [120, 120, 120, 0.9], width: 0.8 },
      },
    },
    popupTemplate: { title: "{name_ar}", content: "{name_en}" },
  });
}

// طبقة المدارس: نبني GeoJSON فيه sid (رقم المدرسة) والاسم والحي
// وبنرجع كمان اللينك المؤقت عشان نمسحه لما نقفل
export function createSchoolsLayer(schools) {
  const fc = {
    type: "FeatureCollection",
    features: schools.map((s) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: s.coords },
      properties: { sid: s.id, name: s.name, district: s.district },
    })),
  };
  // الـ layer بياخد لينك، فنعمل ملف مؤقت (Blob) وله لينك
  const blob = new Blob([JSON.stringify(fc)], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const layer = new GeoJSONLayer({
    url,
    title: "مدارس",
    renderer: {
      type: "simple",
      symbol: {
        type: "simple-marker", // دايرة
        color: "#2563eb", // أزرق
        size: 6,
        outline: { color: "white", width: 0.5 },
      },
    },
    // لما تدوس على نقطة: الاسم والحي
    popupTemplate: { title: "{name}", content: "الحي: {district}" },
  });
  return { layer, url };
}
