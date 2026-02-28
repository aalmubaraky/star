'use client'

import { useState } from 'react'

export default function TodayPage() {
  const [selectedSign, setSelectedSign] = useState('الحمل')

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
    'الجوزاء': {
      emoji: '♊',
      title: 'يوم للتواصل والتعلم',
      emotion: 'تشعرين بفضول شديد وحب للتعلم والاستكشاف',
      mood: 'المزاج: مرح ومتفائل | الطاقة: عالية جداً',
      advice: 'هذا اليوم مناسب للحوارات المهمة والتواصل مع من تحبين',
      affirmation: 'كلماتك لها قوة وتأثير جميل على من حولك 💫',
      color: 'from-yellow-500 to-amber-500'
    },
    'السرطان': {
      emoji: '♋',
      title: 'يوم عاطفي وحنين',
      emotion: 'تشعرين بعمق المشاعر والحنين والرغبة في الاقتراب من أحبائك',
      mood: 'المزاج: حساس وعميق | الطاقة: معتدلة',
      advice: 'اعتني بنفسك وبمن تحبين، وأعطي نفسك الوقت للراحة والاسترخاء',
      affirmation: 'حبك لنفسك هو أساس كل شيء جميل في حياتك 💙',
      color: 'from-blue-500 to-cyan-500'
    },
  }

  const forecast = forecasts[selectedSign] || forecasts['الحمل']

  const zodiacSigns = ['الحمل', 'الثور', 'الجوزاء', 'السرطان', 'الأسد', 'العذراء', 'الميزان', 'العقرب', 'القوس', 'الجدي', 'الدلو', 'الحوت']

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">📅 توقعاتك اليومية</h1>

        {/* Sign Selector */}
        <div className="mb-12">
          <label className="block text-lg font-semibold mb-4">اختاري برجك:</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {zodiacSigns.map((sign) => (
              <button
                key={sign}
                onClick={() => setSelectedSign(sign)}
                className={`p-3 rounded-lg font-semibold transition ${
                  selectedSign === sign
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-500/50'
                    : 'bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30'
                }`}
              >
                {sign}
              </button>
            ))}
          </div>
        </div>

        {/* Forecast Card */}
        <div className={`bg-gradient-to-br ${forecast.color} bg-opacity-10 border border-purple-500/30 rounded-2xl p-8 mb-8 animate-fade-in`}>
          <div className="text-6xl mb-4">{forecast.emoji}</div>
          <h2 className="text-3xl font-bold mb-6">{forecast.title}</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-purple-300 mb-2">💭 العاطفة</h3>
              <p className="text-gray-200">{forecast.emotion}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-purple-300 mb-2">🎭 المزاج والطاقة</h3>
              <p className="text-gray-200">{forecast.mood}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-purple-300 mb-2">💡 نصيحة اليوم</h3>
              <p className="text-gray-200">{forecast.advice}</p>
            </div>

            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4">
              <p className="text-lg italic text-center">{forecast.affirmation}</p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center text-sm text-gray-300">
          ⚠️ هذا محتوى ترفيهي فقط ولا يقدم نصائح طبية أو مالية أو قانونية. استمتعي به كمصدر إلهام فقط.
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-300 mb-4">هل تريدين توقعات مفصلة وشات ذكي؟</p>
          <a href="/subscribe" className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition inline-block">
            اشتركي الآن 💎
          </a>
        </div>
      </div>
    </main>
  )
}
