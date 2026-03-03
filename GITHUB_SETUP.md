# نشر نبض النجوم على GitHub و Vercel

## 📋 الخطوات

### 1️⃣ إنشاء Repository على GitHub

1. اذهب إلى https://github.com/new
2. أدخل اسم Repository: `nabz-stars`
3. اختر "Public"
4. اضغط "Create repository"

### 2️⃣ رفع الكود

```bash
cd /home/ubuntu/nabz-stars-web

# إضافة الـ remote
git remote add origin https://github.com/YOUR_USERNAME/nabz-stars.git

# رفع الكود
git branch -M main
git push -u origin main
```

### 3️⃣ نشر على Vercel

1. اذهب إلى https://vercel.com
2. اضغط "New Project"
3. اختر "Import Git Repository"
4. ابحث عن `nabz-stars`
5. اضغط "Import"
6. اضغط "Deploy"

### ✅ النتيجة

ستحصل على رابط دائم مثل:
```
https://nabz-stars.vercel.app
```

---

## 📁 محتويات المشروع

```
nabz-stars-web/
├── app/
│   ├── page.tsx           # الصفحة الرئيسية
│   ├── today/page.tsx     # التوقعات اليومية
│   ├── compatibility/     # حاسبة التوافق
│   ├── chat/page.tsx      # الشات الذكي
│   ├── natal-chart/       # حاسبة الخريطة الفلكية
│   ├── subscribe/page.tsx # صفحة الاشتراك
│   └── layout.tsx         # التخطيط الرئيسي
├── public/                # الملفات الثابتة
├── package.json           # المتعلقات
├── next.config.js         # إعدادات Next.js
└── tailwind.config.js     # إعدادات Tailwind
```

---

## 🚀 البدء السريع

```bash
# تثبيت المتعلقات
npm install

# تشغيل خادم التطوير
npm run dev

# البناء للإنتاج
npm run build

# تشغيل الإنتاج
npm run start
```

---

## 🎯 الميزات

✅ 6 صفحات رئيسية
✅ تصميم RTL كامل
✅ توقعات فلكية واقعية
✅ حاسبة توافق
✅ شات تفاعلي
✅ Responsive Design

---

## 📞 الدعم

إذا واجهت أي مشاكل، تواصل معنا على:
- 📧 support@nabz.app
- 🐛 GitHub Issues

---

**استمتعي بـ نبض النجوم! 🌟**
