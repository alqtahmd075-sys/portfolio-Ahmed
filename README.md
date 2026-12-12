# Portfolio — Ahmed Elkot

الموقع الشخصي: صفحة واحدة ثابتة (HTML + CSS + JavaScript) تُنشر على GitHub Pages من فرع `main`.
كل المحتوى — المشاريع، الشهادات، المعرض — يُعدَّل من `js/config.js` فقط.

## صور المشاريع

كل كارت مشروع يعرض صورة حقيقية من الموقع الحقيقي للمشروع، محفوظة في `assets/images/projects/<slug>.png`.
لتحديث صورة أي مشروع بعد أي تغيير فيه:

```bash
bash scripts/capture-projects.sh
```

السكربت يفتح رابط كل مشروع في Chrome بلا واجهة، يأخذ لقطة بمقاس 1280×800 من أعلى الصفحة،
يكتبها فوق الصورة القديمة بنفس الاسم، ثم يحدّث بصمة الكاش (`scripts/stamp-build.sh`).
لتغيير المقاس: `WIDTH=1440 HEIGHT=900 bash scripts/capture-projects.sh`.
المشاريع التي تطلب تسجيل دخول قبل أن تُظهر أي شيء (مقرراتي، El Kot) تُلتقط كما يراها الزائر، أي صفحة الدخول.

## النشر

```bash
bash scripts/stamp-build.sh   # يضيف ?v=<بصمة> على ملفات css/js والصور
git add -A && git commit -m "..." && git push origin main
```

بصمة الكاش تمنع المتصفح من عرض نسخة قديمة من الموقع بعد كل رفع.
