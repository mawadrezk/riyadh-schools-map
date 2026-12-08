// ============================================================
// map/basemaps.js: الخلفيات (من غير API key)
// ============================================================
import Basemap from "@arcgis/core/Basemap";
import WebTileLayer from "@arcgis/core/layers/WebTileLayer"; // tiles من لينك
import TileLayer from "@arcgis/core/layers/TileLayer"; // tiles من خدمة ArcGIS

// خلفية من لينك tiles
function tileBasemap(title, urlTemplate, subDomains, copyright) {
  return new Basemap({
    title,
    baseLayers: [new WebTileLayer({ urlTemplate, subDomains, copyright })],
  });
}

// بنعمل نسخة جديدة كل مرة (عشان لما الخريطة تتقفل متتلغبطش)
export function createBasemaps() {
  const osm = tileBasemap(
    "OpenStreetMap",
    "https://{subDomain}.tile.openstreetmap.org/{level}/{col}/{row}.png",
    ["a", "b", "c"],
    "© OpenStreetMap contributors"
  );
  const light = tileBasemap(
    "CARTO فاتحة",
    "https://{subDomain}.basemaps.cartocdn.com/light_all/{level}/{col}/{row}.png",
    ["a", "b", "c", "d"],
    "© OpenStreetMap contributors © CARTO"
  );
  // الصور الجوية: ده الأداة الجاهزة (World Imagery)، زي Basemap > Imagery في ArcGIS Pro
  const imagery = new Basemap({
    title: "صور جوية",
    baseLayers: [
      new TileLayer({
        url: "https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer",
      }),
    ],
  });
  return { osm, light, imagery };
}
