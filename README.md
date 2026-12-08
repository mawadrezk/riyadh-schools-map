🌐 _Live Demo:_ https://riyadh-schools-map1.netlify.app

# خريطة مدارس الرياض | Riyadh Schools Map

## بالعربي

مشروع خريطة تفاعلية للمدارس في الرياض، مبني بـ React + ArcGIS Maps SDK for JavaScript.

### المميزات

- 472 مدرسة على الخريطة، مع قايمة جانبية وبحث بالاسم.
- فلتر بالحي (District filter) باستخدام geometryEngine (زي Select by Location في ArcGIS Pro).
- Basemap Gallery فيها: OpenStreetMap، CARTO فاتح، وصور أقمار صناعية (Esri World Imagery).
- أدوات جاهزة: Home، Locate، Measurement (مسافة ومساحة)، Legend، LayerList، Search.
- Loading state ورسالة خطأ مع زرار "إعادة المحاولة".
- Responsive: على الموبايل القايمة بتبقى bottom sheet.

### التشغيل

1. `npm install`
2. `npm start`
3. افتح http://localhost:3000

### صور (حط صورك هنا)

- ![الخريطة](docs/screenshot-desktop.png)
- ![الموبايل](docs/screenshot-mobile.png)

### التقنيات

React، @arcgis/core، axios، CSS عادي.

### اللي اتعلمته

- فرق الـ Layer والـ View، و GeoJSONLayer.
- Hooks: useState، useEffect، useRef، وإزاي أعمل custom hook.
- فصل الكود لملفات (hooks / components / map / utils).
- استخدام الأدوات الجاهزة بدل ما أكتبها من الصفر.

## English

Interactive map of Riyadh schools built with React + ArcGIS Maps SDK for JavaScript.

**Features:** 472 schools, side list with search, district filter (geometryEngine), basemap gallery including satellite imagery, ready-made widgets (Home, Locate, Measurement, Legend, LayerList, Search), loading and error states, mobile bottom sheet.

**Run:** `npm install`, then `npm start`, then open http://localhost:3000.

**Tech stack:** React, @arcgis/core, axios, plain CSS.

**What I learned:** layers vs views, React hooks and custom hooks, splitting code into modules, reusing ready-made SDK widgets.
