'use client'

import { useState } from 'react'

export default function CompatibilityPage() {
  const [sign1, setSign1] = useState('الحمل')
  const [sign2, setSign2] = useState('الأسد')

  const zodiacSigns = ['الحمل', 'الثور', 'الجوزاء', 'السرطان', 'الأسد', 'العذراء', 'الميزان', 'العقرب', 'القوس', 'الجدي', 'الدلو', 'الحوت']

  const calculateCompatibility = (s1: string, s2: string) => {
    const key = [s1, s2].sort().join('-')
    const scores: Record<string, number> = {
      'الحمل-الأسد': 95,
      'الحمل-الميزان': 75,
      'الثور-السرطان': 90,
      'الجوزاء-الدلو': 88,
      'السرطان-الحوت': 92,
      'الأسد-الميزان': 85,
      'العذراء-الجدي': 87,
      'العقرب-الحوت': 89,
    }
    return scores[key] || Math.floor(Math.random() * 40) + 60
  }

  const getCompatibilityDetails = (s1: string, s2: string) => {
    return {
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
  }

  const compatibility = calculateCompatibility(sign1, sign2)
  const details = getCompatibilityDetails(sign1, sign2)

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">💕 حاسبة التوافق</h1>

        {/* Sign Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <label className="block text-lg font-semibold mb-4">برجك الأول:</label>
            <div className="grid grid-cols-2 gap-2">
              {zodiacSigns.map((sign) => (
                <button
                  key={sign}
                  onClick={() => setSign1(sign)}
                  className={`p-3 rounded-lg font-semibold transition ${
                    sign1 === sign
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg'
                      : 'bg-purple-500/20 hover:bg-purple-500/30'
                  }`}
                >
                  {sign}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-lg font-semibold mb-4">برجك الثاني:</label>
            <div className="grid grid-cols-2 gap-2">
              {zodiacSigns.map((sign) => (
                <button
                  key={sign}
                  onClick={() => setSign2(sign)}
                  className={`p-3 rounded-lg font-semibold transition ${
                    sign2 === sign
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg'
                      : 'bg-blue-500/20 hover:bg-blue-500/30'
                  }`}
                >
                  {sign}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Card */}
        <div className="bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-500/30 rounded-2xl p-8 mb-8 animate-fade-in">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">💕</div>
            <h2 className="text-3xl font-bold mb-4">
              {sign1} ❤️ {sign2}
            </h2>

            {/* Compatibility Score */}
            <div className="mb-8">
              <div className="text-6xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
                {compatibility}%
              </div>
              <p className="text-xl text-gray-300">درجة التوافق</p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden mb-8">
              <div
                className="bg-gradient-to-r from-pink-500 to-purple-500 h-full transition-all duration-500"
                style={{ width: `${compatibility}%` }}
              />
            </div>
          </div>

          {/* Details */}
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
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center text-sm text-gray-300 mb-8">
          ⚠️ هذا محتوى ترفيهي فقط. التوافق الحقيقي يعتمد على الحب والاحترام والتفاهم المتبادل.
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-300 mb-4">هل تريدين معرفة المزيد عن علاقتك؟</p>
          <a href="/chat" className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition inline-block">
            اسألي النجوم 🤖
          </a>
        </div>
      </div>
    </main>
  )
}
