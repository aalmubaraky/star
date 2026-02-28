import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'نبض النجوم - منصة التنجيم',
  description: 'اكتشفي توقعاتك اليومية وحاسبة التوافق والشات الذكي',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <nav className="border-b border-purple-500/20 bg-black/30 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              ✨ نبض النجوم
            </h1>
            <ul className="flex gap-6 flex-wrap justify-center md:justify-end">
              <li><a href="/" className="hover:text-purple-400 transition">الرئيسية</a></li>
              <li><a href="/today" className="hover:text-purple-400 transition">اليوم</a></li>
              <li><a href="/compatibility" className="hover:text-purple-400 transition">التوافق</a></li>
              <li><a href="/natal-chart" className="hover:text-purple-400 transition">الخريطة</a></li>
              <li><a href="/chat" className="hover:text-purple-400 transition">الشات</a></li>
              <li><a href="/subscribe" className="hover:text-purple-400 transition">الاشتراك</a></li>
            </ul>
          </div>
        </nav>
        {children}
        <footer className="border-t border-purple-500/20 bg-black/30 backdrop-blur-md mt-20 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
            <p>© 2026 نبض النجوم. جميع الحقوق محفوظة.</p>
            <p className="mt-2 text-xs">⚠️ هذا محتوى ترفيهي فقط ولا يقدم نصائح طبية أو مالية أو قانونية.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
