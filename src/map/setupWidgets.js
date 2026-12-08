// ============================================================
// map/setupWidgets.js: أدوات ArcGIS الجاهزة (Widgets)
// كل أداة مكتوب جنبها مقابلها في ArcGIS Pro
// ============================================================
import Home from "@arcgis/core/widgets/Home";
import Locate from "@arcgis/core/widgets/Locate";
import Search from "@arcgis/core/widgets/Search";
import Legend from "@arcgis/core/widgets/Legend";
import LayerList from "@arcgis/core/widgets/LayerList";
import Expand from "@arcgis/core/widgets/Expand";
import BasemapGallery from "@arcgis/core/widgets/BasemapGallery";
import LocalBasemapsSource from "@arcgis/core/widgets/BasemapGallery/support/LocalBasemapsSource";
import DistanceMeasurement2D from "@arcgis/core/widgets/DistanceMeasurement2D";
import AreaMeasurement2D from "@arcgis/core/widgets/AreaMeasurement2D";

// Expand = زرار صغير بيفتح الأداة ويقفلها. group = واحدة بس مفتوحة في الجروب (مفيد في الموبايل)
function expand(view, content, group, tooltip) {
  return new Expand({ view, content, group, expandTooltip: tooltip, expanded: false });
}

// نضيف الأدوات ونرجع قايمة بيها عشان نشيلها بعدين
function addAll(view, items) {
  items.forEach(([widget, position]) => view.ui.add(widget, position));
  return items.map(([widget]) => widget);
}

// أدوات مش محتاجة طبقة المدارس
export function addBaseWidgets(view, basemaps) {
  return addAll(view, [
    // Home: ده الأداة الجاهزة، زي Zoom to Full Extent
    [new Home({ view }), "top-left"],
    // Locate: ده الأداة الجاهزة، زي Go to My Location (محتاج إذن الموقع)
    [new Locate({ view }), "top-left"],
    // BasemapGallery: ده الأداة الجاهزة، زي Basemap gallery. الخلفيات بتاعتنا إحنا (من غير key)
    [
      expand(
        view,
        new BasemapGallery({
          view,
          source: new LocalBasemapsSource({
            basemaps: [basemaps.osm, basemaps.light, basemaps.imagery],
          }),
        }),
        "right",
        "الخلفيات"
      ),
      "top-right",
    ],
    // DistanceMeasurement2D: ده الأداة الجاهزة، زي Measure (Distance)
    [expand(view, new DistanceMeasurement2D({ view }), "right", "قياس مسافة"), "top-right"],
    // AreaMeasurement2D: ده الأداة الجاهزة، زي Measure (Area)
    [expand(view, new AreaMeasurement2D({ view }), "right", "قياس مساحة"), "top-right"],
  ]);
}

// أدوات محتاجة طبقة المدارس
export function addSchoolWidgets(view, schoolsLayer) {
  return addAll(view, [
    // Legend: ده الأداة الجاهزة، زي Legend في ArcGIS Pro
    [expand(view, new Legend({ view }), "left", "مفتاح الخريطة"), "top-left"],
    // LayerList: ده الأداة الجاهزة، زي Contents pane
    [expand(view, new LayerList({ view }), "left", "الطبقات"), "top-left"],
    // Search: ده الأداة الجاهزة، زي Find. المصدر = أسماء المدارس (من غير geocoder يعني من غير key)
    [
      new Search({
        view,
        includeDefaultSources: false,
        sources: [
          {
            layer: schoolsLayer,
            searchFields: ["name"], // ندور في حقل الاسم
            displayField: "name",
            name: "المدارس",
            placeholder: "ابحث عن مدرسة",
            outFields: ["*"],
          },
        ],
      }),
      "top-right",
    ],
  ]);
}

// نشيل الأدوات ونقفلها (لو الخريطة لسه شغالة)
export function removeWidgets(view, widgets) {
  widgets.forEach((w) => {
    if (!view.destroyed) view.ui.remove(w);
    w.destroy();
  });
}
