# إزاي تطبق | How to apply

1. انسخ فولدر src بتاعك باسم src-backup.
2. فك الـ zip وانسخ فولدرات components و hooks و map و utils جوه src بتاعك، مع config.js و App.js.
3. لو index.js بتاعك بيرندر App زي العادي، سيبه.
4. تأكد إن public/index.html فيه: <meta name="viewport" content="width=device-width, initial-scale=1" /> (CRA بيحطها لوحده).
5. ملفات public/data/school.geojson و riyadh-only.geojson زي ما هي، متغيرهاش.
6. npm install axios (لو مش موجود).
7. npm start وجرب: القايمة، البحث، فلتر الحي، الأقمار الصناعية من Basemap Gallery، وصغر الشاشة لـ 390px.
8. لو حاجة وقعت، ابعتلي screenshot لرسالة الخطأ في Console.

## ترتيب الملفات (اكتبها بالترتيب ده)
1. src/config.js
2. src/utils/geo.js
3. src/utils/filter.js
4. src/hooks/useSchoolsData.js
5. src/hooks/useIsMobile.js
6. src/map/basemaps.js
7. src/map/layers.js
8. src/map/setupWidgets.js
9. src/components/SchoolList.js
10. src/components/Sidebar.js
11. src/components/app.css
12. src/components/MapComponent.js
13. src/App.js
