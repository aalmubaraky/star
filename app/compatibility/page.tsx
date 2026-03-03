export default function CompatibilityPage() {
  const compatibility = 92
  const sign1 = 'الحمل'
  const sign2 = 'الأسد'

  const details = {
    strengths: [
      'تفاهم عميق وتواصل فعال بينكما',
      'مشاعر قوية وارتباط عاطفي حقيقي',
    ],
    challenges: [
      'قد تختلفان في طرق التعبير عن المشاعر',
      'تحتاجان إلى صبر وتفهم متبادل',
    ],
    advice: 'ركزا على احترام الفروقات وتقدير ما يميز كل منكما عن الآخر',
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">💕 حاسبة التوافق</h1>
        <p className="text-center text-gray-300 mb-12">اكتشفي التوافق بين برجين</p>

        <div className="bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-500/30 rounded-2xl p-8 mb-8">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">💕</div>
            <h2 className="text-3xl font-bold mb-4">
              {sign1} ❤️ {sign2}
            </h2>

            <div className="mb-8">
              <div className="text-6xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
                {compatibility}%
              </div>
              <p className="text-xl text-gray-300">درجة التوافق</p>
            </div>

            <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden mb-8">
              <div
                className="bg-gradient-to-r from-pink-500 to-purple-500 h-full"
                style={{ width: `${compatibility}%` }}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-pink-300 mb-3">✨ نقاط القوة:</h3>
              <ul className="space-y-2">
                {details.strengths.map((strength, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-pink-400 mt-1">✓</span>
                    <span className="text-gray-200">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-purple-300 mb-3">⚡ التحديات:</h3>
              <ul className="space-y-2">
                {details.challenges.map((challenge, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span className="text-gray-200">{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-pink-300 mb-2">💡 النصيحة:</h3>
              <p className="text-gray-200">{details.advice}</p>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <a href="/today" className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-purple-500/50 transition">
              📅 التوقعات
            </a>
            <a href="/chat" className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-blue-500/50 transition">
              🤖 الشات
            </a>
          </div>
        </div>

        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center text-sm text-gray-300">
          ⚠️ هذا محتوى ترفيهي فقط. التوافق الحقيقي يعتمد على الحب والاحترام والتفاهم المتبادل.
        </div>
      </div>
    </main>
  )
}
