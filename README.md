# قيّم التمريض

منصة طلابية لتقييم محاضري كلية التمريض في جامعة جازان.

- **الاستضافة:** GitHub Pages (ثابتة بالكامل)
- **قاعدة البيانات:** Firebase Firestore (مجاني)
- **التقييمات:** مجهولة الهوية بالكامل

## البدء السريع

راجع ملف [`SETUP.md`](./SETUP.md) للحصول على دليل تفصيلي خطوة بخطوة لإعداد Firebase ونشر الموقع على GitHub Pages.

## هيكل المشروع

```
index.html            الصفحة الرئيسية (قائمة الأقسام)
department.html       قائمة محاضري قسم معيّن
doctor.html           ملف المحاضر + التقييمات
add-doctor.html       نموذج إضافة محاضر جديد
analytics.html        إحصائيات عامة
privacy.html          سياسة الخصوصية
terms.html            سياسة الاستخدام
css/style.css         التنسيقات
js/                    منطق الموقع (Firebase + عرض البيانات)
assets/                الشعار والأيقونات
firestore.rules        قواعد أمان قاعدة البيانات
```

## التخصيص

- الأقسام: `js/departments-data.js`
- روابط تليقرام و X: ابحث عن `YOUR_TELEGRAM_BOT` و `YOUR_X_ACCOUNT` في ملفات HTML
- الشعار: `assets/jazan-logo.svg`
