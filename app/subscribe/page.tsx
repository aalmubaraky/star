export default function SubscribePage() {
  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">💎 اشتركي في نبض النجوم</h1>
        <p className="text-center text-gray-300 mb-12">اختاري الخطة التي تناسبك واستمتعي بميزات حصرية</p>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Free Plan */}
          <div className="border border-purple-500/30 rounded-2xl p-8 bg-black/30">
            <h2 className="text-2xl font-bold mb-2">مجاني</h2>
            <p className="text-gray-400 mb-6">للمبتدئات</p>
            <div className="text-4xl font-bold mb-6">$0</div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <span className="text-green-400">✓</span>
                <span>توقعات يومية</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-400">✓</span>
                <span>حاسبة التوافق</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-400">✓</span>
                <span>5 رسائل شات يومية</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-red-400">✗</span>
                <span>توقعات أسبوعية</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-red-400">✗</span>
                <span>خريطة فلكية متقدمة</span>
              </li>
            </ul>
            <button className="w-full py-3 bg-gray-700 rounded-lg font-semibold hover:bg-gray-600 transition">
              أنتِ هنا الآن ✓
            </button>
          </div>

          {/* Premium Plan */}
          <div className="border-2 border-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10 relative">
            <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
              الأكثر شهرة ⭐
            </div>
            <h2 className="text-2xl font-bold mb-2">متميز</h2>
            <p className="text-gray-400 mb-6">للعاشقات بالتنجيم</p>
            <div className="mb-6">
              <div className="text-4xl font-bold mb-2">$4.99<span className="text-lg text-gray-400">/شهر</span></div>
              <p className="text-sm text-gray-400">أو $39.99/سنة (توفير 33%)</p>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <span className="text-green-400">✓</span>
                <span>كل ميزات الخطة المجانية</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-400">✓</span>
                <span>رسائل شات غير محدودة</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-400">✓</span>
                <span>توقعات أسبوعية وشهرية</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-400">✓</span>
                <span>خريطة فلكية متقدمة</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-400">✓</span>
                <span>تنبيهات يومية مخصصة</span>
              </li>
            </ul>
            <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition">
              اشتركي الآن 💎
            </button>
          </div>
        </div>

        {/* Features Comparison */}
        <div className="bg-black/30 border border-purple-500/20 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-8">مقارنة الخطط</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-purple-500/20">
                  <th className="text-right py-4 px-4">الميزة</th>
                  <th className="text-center py-4 px-4">مجاني</th>
                  <th className="text-center py-4 px-4">متميز</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-purple-500/10">
                  <td className="py-4 px-4">توقعات يومية</td>
                  <td className="text-center">✓</td>
                  <td className="text-center">✓</td>
                </tr>
                <tr className="border-b border-purple-500/10">
                  <td className="py-4 px-4">حاسبة التوافق</td>
                  <td className="text-center">✓</td>
                  <td className="text-center">✓</td>
                </tr>
                <tr className="border-b border-purple-500/10">
                  <td className="py-4 px-4">رسائل الشات</td>
                  <td className="text-center">5/يوم</td>
                  <td className="text-center">غير محدود</td>
                </tr>
                <tr className="border-b border-purple-500/10">
                  <td className="py-4 px-4">التوقعات الأسبوعية</td>
                  <td className="text-center">✗</td>
                  <td className="text-center">✓</td>
                </tr>
                <tr className="border-b border-purple-500/10">
                  <td className="py-4 px-4">التوقعات الشهرية</td>
                  <td className="text-center">✗</td>
                  <td className="text-center">✓</td>
                </tr>
                <tr className="border-b border-purple-500/10">
                  <td className="py-4 px-4">الخريطة الفلكية</td>
                  <td className="text-center">✗</td>
                  <td className="text-center">✓</td>
                </tr>
                <tr>
                  <td className="py-4 px-4">التنبيهات المخصصة</td>
                  <td className="text-center">✗</td>
                  <td className="text-center">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-black/30 border border-purple-500/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-8">أسئلة شائعة</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">هل يمكنني الإلغاء في أي وقت؟</h3>
              <p className="text-gray-300">نعم، يمكنك إلغاء الاشتراك في أي وقت بدون رسوم إضافية.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">هل هناك فترة تجريبية؟</h3>
              <p className="text-gray-300">نعم، لديك 7 أيام تجريبية مجانية عند الاشتراك.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">ما طرق الدفع المتاحة؟</h3>
              <p className="text-gray-300">نقبل بطاقات الائتمان والمحافظ الرقمية والتحويلات البنكية.</p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center text-sm text-gray-300">
          ⚠️ هذا محتوى ترفيهي فقط ولا يقدم نصائح طبية أو مالية أو قانونية.
        </div>
      </div>
    </main>
  )
}
