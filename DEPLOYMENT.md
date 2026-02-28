# 🚀 دليل النشر على Vercel

## الخطوات السريعة:

### 1. إنشاء حساب Vercel
- اذهب إلى https://vercel.com
- سجل دخول باستخدام GitHub

### 2. نشر المشروع
```bash
# الطريقة 1: من واجهة Vercel
1. اذهب إلى https://vercel.com/new
2. اختر "Import Git Repository"
3. الصق رابط المشروع من GitHub
4. اضغط "Import"
5. اضغط "Deploy"

# الطريقة 2: من سطر الأوامر
npm i -g vercel
vercel
```

### 3. الإعدادات
- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Environment Variables**: (اتركها فارغة للـ MVP)

### 4. انتظر النشر
- Vercel سيبني المشروع تلقائياً
- ستحصل على رابط دائم مثل: `https://nabz-stars.vercel.app`

## الرابط الدائم:
سيكون متاحاً بعد النشر على Vercel ✨

## المشاكل الشائعة:

### المشكلة: خطأ في البناء
**الحل**: تأكد من أن `npm run build` يعمل محلياً

### المشكلة: الصفحات لا تظهر
**الحل**: تأكد من أن جميع الملفات موجودة في `app/` directory

### المشكلة: الأنماط لا تظهر
**الحل**: تأكد من أن `globals.css` موجود وتم استيراده

## الدعم:
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
