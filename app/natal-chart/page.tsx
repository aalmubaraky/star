export default function NatalChartPage() {
  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">✨ حاسبة الخريطة الفلكية</h1>
        <p className="text-center text-gray-300 mb-12">احسبي خريطتك الفلكية من خلال بيانات ميلادك</p>

        <div className="bg-black/30 border border-purple-500/20 rounded-2xl p-8 mb-8">
          <div className="space-y-6">
            <div>
              <label className="block text-lg font-semibold mb-3">📅 تاريخ الميلاد</label>
              <input type="date" className="w-full bg-purple-500/20 border border-purple-500/30 rounded-lg px-4 py-3 text-white" disabled />
            </div>
            <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold" disabled>
              احسب خريطتي الفلكية
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-8">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">♊</div>
            <h2 className="text-3xl font-bold mb-2">الجوزاء</h2>
          </div>
          <div className="flex gap-4">
            <a href="/today" className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-center">📅 توقعاتي</a>
          </div>
        </div>

        <div className="mt-8 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center text-sm text-gray-300">
          ⚠️ هذا محتوى ترفيهي فقط.
        </div>
      </div>
    </main>
  )
}
