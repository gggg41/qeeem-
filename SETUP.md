# دليل إعداد ونشر "قيّم التمريض"

هذا الدليل يشرح لك بالتفصيل كيف تربط الموقع بـ Firebase وتنشره على GitHub Pages، خطوة بخطوة، حتى لو ما جربت هذا قبل.

---

## الجزء الأول: إعداد Firebase (قاعدة البيانات المجانية)

### 1. إنشاء المشروع
1. روح إلى: https://console.firebase.google.com
2. سجّل دخول بحساب Google.
3. اضغط **"إنشاء مشروع" (Add project)**.
4. اكتب اسم المشروع، مثلاً: `qeeem-tamreed`.
5. عطّل خيار Google Analytics (مو ضروري) واضغط **إنشاء**.

### 2. إنشاء قاعدة بيانات Firestore
1. من القائمة الجانبية، اختر **Build > Firestore Database**.
2. اضغط **Create database**.
3. اختر **Start in production mode** (سنضبط القواعد بأنفسنا).
4. اختر أقرب موقع سيرفر (مثلاً `eur3` أو `me-central` إذا متاح لمنطقة الشرق الأوسط).
5. اضغط **Enable**.

### 3. تفعيل قواعد الأمان
1. داخل Firestore، اذهب لتبويب **Rules**.
2. احذف المحتوى الموجود، وألصق محتوى ملف `firestore.rules` الموجود في هذا المشروع.
3. اضغط **Publish**.

> هذه القواعد تمنع أي شخص من حذف أو التلاعب ببيانات التقييمات والمحاضرين مباشرة، وتسمح فقط بالقراءة والإضافة الآمنة.

### 4. ربط تطبيق ويب بالمشروع (الحصول على مفاتيح الإعداد)
1. من الصفحة الرئيسية لمشروعك في Firebase، اضغط أيقونة **</> (Web)**.
2. اكتب اسم مستعار للتطبيق، مثلاً `qeeem-web`.
3. **لا تفعّل** Firebase Hosting (لأننا نستضيف على GitHub).
4. اضغط **Register app**.
5. بيظهر لك كائن `firebaseConfig` يشبه هذا:

```js
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXX",
  authDomain: "qeeem-tamreed.firebaseapp.com",
  projectId: "qeeem-tamreed",
  storageBucket: "qeeem-tamreed.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

6. **انسخ هذه القيم بالضبط** والصقها في ملف `js/firebase-config.js` بدلاً من القيم الحالية (`YOUR_API_KEY` إلخ).

> ملاحظة أمان: نعم، `apiKey` هذا سيكون ظاهر للعموم في كود الموقع، وهذا طبيعي وآمن في Firebase طالما قواعد الأمان (Rules) مضبوطة صح — هي اللي تحمي بياناتك، مو إخفاء المفتاح.

---

## الجزء الثاني: النشر على GitHub Pages

### 1. إنشاء مستودع (Repository)
1. روح إلى https://github.com وسجّل دخول (أو أنشئ حساب).
2. اضغط **New repository**.
3. اسمّه مثلاً: `qeeem-tamreed`.
4. اجعله **Public**.
5. اضغط **Create repository**.

### 2. رفع الملفات
**الطريقة الأسهل (بدون سطر أوامر):**
1. افتح المستودع اللي أنشأته.
2. اضغط **Add file > Upload files**.
3. اسحب جميع ملفات ومجلدات المشروع (`index.html`, `css/`, `js/`, `assets/`, إلخ).
4. اضغط **Commit changes**.

**أو عبر الأوامر (git):**
```bash
cd qeeem-tamreed
git init
git add .
git commit -m "الإصدار الأول من قيّم التمريض"
git branch -M main
git remote add origin https://github.com/USERNAME/qeeem-tamreed.git
git push -u origin main
```

### 3. تفعيل GitHub Pages
1. داخل المستودع، روح لـ **Settings > Pages**.
2. تحت **Source**، اختر **Deploy from a branch**.
3. اختر Branch: `main` والمجلد: `/ (root)`.
4. اضغط **Save**.
5. انتظر دقيقة أو دقيقتين، وبيعطيك رابط مثل:
   `https://USERNAME.github.io/qeeem-tamreed/`

الموقع الآن مباشر ومستضاف بالكامل على GitHub!

---

## الجزء الثالث: تعديلات تحتاج تسويها بنفسك

### 1. شعار جامعة جازان
استخدمت شعار رمزي مبسط (`assets/jazan-logo.svg`) لأن موقع الجامعة الرسمي يمنع التحميل الآلي. الأفضل تستبدله بالشعار الرسمي:
1. حمّل الشعار من: https://jazanu.edu.sa/en/university-history/logo-jazan-university
2. سمّ الملف `jazan-logo.png` وضعه في مجلد `assets/`.
3. افتح كل ملفات HTML وابحث عن `assets/jazan-logo.svg` واستبدلها بـ `assets/jazan-logo.png`.

### 2. رابط بوت تليقرام وحساب X
افتح كل ملف HTML (index, department, doctor, add-doctor, analytics, privacy, terms) وابحث عن:
- `YOUR_TELEGRAM_BOT` → استبدلها باسم بوتك (مثال: `qeeem_nursing_bot`)
- `YOUR_X_ACCOUNT` → استبدلها بمعرف حسابك على X (بدون @)

**أسرع طريقة:** استخدم خاصية "Find and Replace" في أي محرر نصوص (مثل VS Code) لتغييرها في كل الملفات دفعة واحدة.

### 3. أقسام كلية التمريض
راجع ملف `js/departments-data.js` وتأكد إن أسماء الأقسام مطابقة تمامًا لأقسام الكلية الفعلية، وعدّل إذا احتجت.

---

## ملاحظات مهمة

- **التقييمات مجهولة تمامًا** — لا يُطلب أي اسم أو بريد إلكتروني من الطالب.
- تم إضافة حماية بسيطة (عبر `localStorage`) تمنع نفس الجهاز من تقييم نفس المحاضر مرتين خلال نفس الجلسة، لكنها ليست حماية قوية 100% (يمكن تجاوزها بمسح بيانات المتصفح). إذا احتجت حماية أقوى لاحقًا، ممكن نضيف Firebase App Check أو نظام تحقق بريد جامعي.
- الموقع بالكامل **مجاني الاستضافة** (GitHub Pages + Firebase Spark Plan).
