export default function TodayPage() {
  const forecasts: Record<string, any> = {
    'الحمل': {
      emoji: '♈',
      title: 'يوم مليء بالطاقة',
      emotion: 'تشعرين بحماس للبدايات الجديدة وتطمحين لتحقيق أهدافك',
      mood: 'المزاج: ممتاز جداً | الطاقة: عالية جداً',
      advice: 'هذا اليوم مناسب جداً للتركيز على مشاريعك الجديدة والقرارات المهمة',
      affirmation: 'أنتِ أقوى مما تتخيلين، وقدراتك لا حدود لها ✨',
      color: 'from-red-500 to-orange-500'
    },
    'الثور': {
      emoji: '♉',
      title: 'يوم للاستقرار والسلام',
      emotion: 'تشعرين بالهدوء والسلام الداخلي والرضا عن حياتك',
      mood: 'المزاج: هادئ جداً | الطاقة: متوازنة',
      advice: 'ركزي على ما تقدّرينه وتشعرين بالامتنان له في حياتك',
      affirmation: 'استقرارك يأتي من قوتك الداخلية وثقتك بنفسك 💚',
      color: 'from-green-500 to-emerald-500'
    },
  }

  const selectedSign = 'الحمل'
  const forecast = forecasts[selectedSign]

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">📅 التوقعات اليومية</h1>
        <p className="text-center text-gray-300 mb-12">توقعات شخصية مخصصة لبرجك اليوم</p>

        {forecast && (
          <div className={`bg-gradient-to-br ${forecast.color} bg-opacity-10 border border-purple-500/30 rounded-2xl p-8 animate-fade-in`}>
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{forecast.emoji}</div>
              <h2 className="text-3xl font-bold mb-2">{selectedSign}</h2>
              <h3 className="text-xl text-purple-300">{forecast.title}</h3>
            </div>

            <div className="space-y-6">
              <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-2">💫 العاطفة</p>
                <p className="text-lg">{forecast.emotion}</p>
              </div>

              <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-2">🎭 {forecast.mood}</p>
              </div>

              <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-2">💡 نصيحة اليوم</p>
                <p className="text-lg">{forecast.advice}</p>
              </div>

              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4 text-center">
                <p className="text-lg font-semibold">{forecast.affirmation}</p>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <a href="/compatibility" className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-blue-500/50 transition">
                💕 التوافق
              </a>
              <a href="/chat" className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-purple-500/50 transition">
                🤖 الشات
              </a>
            </div>
          </div>
        )}

        <div className="mt-8 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center text-sm text-gray-300">
          ⚠️ هذا محتوى ترفيهي فقط ولا يقدم نصائح طبية أو مالية أو قانونية.
        </div>
      </div>
    </main>
  )
}
