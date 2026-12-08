# النشر | Deploy (خطوات بس، إنت اللي بتعمل push)

## 1) GitHub
1. اعمل repo جديد على github.com (من غير README).
2. في فولدر المشروع شغل: git init، بعدين git add .، بعدين git commit -m "Riyadh schools map".
3. GitHub بيديك سطرين بعد إنشاء الـ repo (ربط الـ remote و push). انسخهم من صفحته ونفذهم.
4. اتأكد إن node_modules في .gitignore (CRA بيعملها لوحده).

## 2) GitHub Pages (CRA)
1. npm install --save-dev gh-pages
2. في package.json ضيف: "homepage": "https://USERNAME.github.io/REPO"
3. وفي scripts ضيف: "predeploy": "npm run build" و "deploy": "gh-pages -d build"
4. npm run deploy
5. من Settings > Pages اختار branch gh-pages.

ملحوظة: الكود بيستخدم process.env.PUBLIC_URL، فمسار ملفات data بيشتغل تحت المجلد الفرعي.

## 3) Vercel
1. ادخل vercel.com وسجل بحساب GitHub.
2. Add New > Project واختار الـ repo.
3. Framework: Create React App. Build: npm run build. Output: build.
4. Deploy. أي push بعد كده بينشر لوحده.

## ملاحظات
- ملفات public/data لازم تكون في الـ repo (GitHub بيرفض ملف أكبر من 100MB).
- مفيش API key في الكود، فمفيش حاجة سرية تتسرب.
- لو الـ build بطيء أو وقع بسبب الذاكرة: set NODE_OPTIONS=--max-old-space-size=4096
