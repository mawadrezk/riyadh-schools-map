// ============================================================
// utils/geo.js: التحليل المكاني (تحديد حي كل مدرسة)
// ============================================================
import Polygon from "@arcgis/core/geometry/Polygon"; // شكل مضلع (الحي)
import Point from "@arcgis/core/geometry/Point"; // شكل نقطة (المدرسة)
import * as geometryEngine from "@arcgis/core/geometry/geometryEngine"; // ده الأداة الجاهزة
import { NO_NAME, OUTSIDE } from "../config";

// اسم المدرسة: name، وإلا name:en، وإلا name:ar، وإلا "بدون اسم"
export function pickSchoolName(props) {
  return props.name || props["name:en"] || props["name:ar"] || NO_NAME;
}

// نحول كل حي (GeoJSON) لـ Polygon بتاع ArcGIS، مرة واحدة بس
export function buildDistrictPolygons(features) {
  return features.map((f) => {
    const g = f.geometry;
    // Polygon: coordinates هي rings. MultiPolygon: نفردها في قايمة rings واحدة
    const rings = g.type === "Polygon" ? g.coordinates : g.coordinates.flat();
    return {
      name: f.properties.name_ar || f.properties.name_en || NO_NAME,
      // wkid 4326 يعني إحداثيات طول/عرض عادية (GPS)
      polygon: new Polygon({ rings, spatialReference: { wkid: 4326 } }),
    };
  });
}

// المدرسة جوه أنهي حي؟ (زي Spatial Join في ArcGIS Pro)
export function findDistrictName(coords, districtPolys) {
  const point = new Point({
    longitude: coords[0],
    latitude: coords[1],
    spatialReference: { wkid: 4326 },
  });
  // contains(حي، نقطة) = true لو النقطة جوه الحي
  const found = districtPolys.find((d) => geometryEngine.contains(d.polygon, point));
  return found ? found.name : OUTSIDE;
}
