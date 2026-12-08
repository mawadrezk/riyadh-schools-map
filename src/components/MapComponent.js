// ============================================================
// components/MapComponent.js: الكومبوننت الرئيسي (بيربط كل حاجة)
// ============================================================
import { useEffect, useMemo, useRef, useState } from "react";
import Map from "@arcgis/core/Map";
import MapView from "@arcgis/core/views/MapView";
import "@arcgis/core/assets/esri/themes/light/main.css"; // ستايل الخريطة (من غيره الشكل بيبوظ)

import { RIYADH_CENTER, RIYADH_ZOOM, SCHOOL_ZOOM } from "../config";
import useSchoolsData from "../hooks/useSchoolsData";
import useIsMobile from "../hooks/useIsMobile";
import { createBasemaps } from "../map/basemaps";
import { createDistrictsLayer, createSchoolsLayer } from "../map/layers";
import { addBaseWidgets, addSchoolWidgets, removeWidgets } from "../map/setupWidgets";
import { filterSchools, countByDistrict, toDefinitionExpression } from "../utils/filter";
import Sidebar from "./Sidebar";
import "./app.css";

function MapComponent() {
  // ---------- الداتا وحالة التحميل ----------
  const { schools, districts, loading, error, reload } = useSchoolsData();

  // ---------- state: بحث + حي + panel الموبايل ----------
  const [query, setQuery] = useState(""); // كلمة البحث
  const [district, setDistrict] = useState(""); // الحي المختار ("" = الكل)
  const mobile = useIsMobile();
  const [open, setOpen] = useState(false); // panel الموبايل مفتوح؟

  // ---------- refs ----------
  const mapDiv = useRef(null); // الـ div اللي الخريطة هتترسم فيه
  const viewRef = useRef(null); // الـ view
  const layerRef = useRef(null); // طبقة المدارس

  // ---------- حاجات بتتحسب من الـ state ----------
  // الفلتر مكتوب مرة واحدة (utils/filter) والقايمة والخريطة بيستخدموا نتيجته
  const shown = useMemo(() => filterSchools(schools, query, district), [schools, query, district]);
  const counts = useMemo(() => countByDistrict(schools, query), [schools, query]);
  const expression = useMemo(
    () => toDefinitionExpression(shown, schools.length),
    [shown, schools.length]
  );

  // ============================================================
  // Effect A: نعمل الخريطة والأحياء والأدوات الأساسية مرة واحدة
  // ============================================================
  useEffect(() => {
    const basemaps = createBasemaps();
    const map = new Map({ basemap: basemaps.osm });
    const view = new MapView({
      container: mapDiv.current,
      map,
      center: RIYADH_CENTER,
      zoom: RIYADH_ZOOM,
    });
    viewRef.current = view;

    map.add(createDistrictsLayer()); // الأحياء الأول عشان تبقى تحت النقط
    addBaseWidgets(view, basemaps);

    return () => {
      viewRef.current = null;
      view.destroy(); // بيقفل الخريطة وكل الأدوات
    };
  }, []);

  // ============================================================
  // Effect B: لما المدارس توصل نعمل طبقتها وأدواتها
  // ============================================================
  useEffect(() => {
    const view = viewRef.current;
    if (!view || schools.length === 0) return;

    const { layer, url } = createSchoolsLayer(schools);
    view.map.add(layer);
    layerRef.current = layer;
    const widgets = addSchoolWidgets(view, layer);

    return () => {
      layerRef.current = null;
      URL.revokeObjectURL(url); // نمسح اللينك المؤقت
      if (!view.destroyed) view.map.remove(layer);
      removeWidgets(view, widgets);
    };
  }, [schools]);

  // ============================================================
  // Effect C: الفلتر على الخريطة (definitionExpression)
  // ============================================================
  useEffect(() => {
    if (layerRef.current) layerRef.current.definitionExpression = expression;
  }, [expression, schools]);

  // ============================================================
  // Effect D: على الموبايل نزحزح أدوات الخريطة فوق الـ panel
  // view.padding بيخلي الأدوات تبعد عن الحافة التحتانية
  // ============================================================
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const bottom = mobile ? (open ? Math.round(window.innerHeight * 0.45) : 56) : 0;
    view.padding = { bottom };
  }, [mobile, open]);

  // لما تدوس على مدرسة: نزوم عليها (وعلى الموبايل نقفل الـ panel عشان تشوف الخريطة)
  function selectSchool(school) {
    viewRef.current.goTo({ center: school.coords, zoom: SCHOOL_ZOOM });
    if (mobile) setOpen(false);
  }

  return (
    <div className="app">
      <Sidebar
        query={query}
        onQueryChange={setQuery}
        district={district}
        onDistrictChange={setDistrict}
        districts={districts}
        counts={counts}
        shown={shown}
        onSelect={selectSchool}
        loading={loading}
        error={error}
        onRetry={reload}
        mobile={mobile}
        open={open}
        onToggle={() => setOpen((o) => !o)}
      />
      <div className="map-wrap">
        <div ref={mapDiv} className="map" />
        {/* رسالة التحميل فوق الخريطة */}
        {loading && <div className="map-overlay">جاري التحميل...</div>}
      </div>
    </div>
  );
}

export default MapComponent;
