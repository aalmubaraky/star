'use client'

import { useState } from 'react'

export default function NatalChartPage() {
  const [birthDate, setBirthDate] = useState('1991-05-28')
  const [birthTime, setBirthTime] = useState('17:39')
  const [birthPlace, setBirthPlace] = useState('Riyadh')
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')

  const zodiacSigns = [
    { name: 'الحمل', emoji: '♈', start: [3, 21], end: [4, 19], element: 'نار', planet: 'المريخ' },
    { name: 'الثور', emoji: '♉', start: [4, 20], end: [5, 20], element: 'تراب', planet: 'الزهرة' },
    { name: 'الجوزاء', emoji: '♊', start: [5, 21], end: [6, 20], element: 'هواء', planet: 'عطارد' },
    { name: 'السرطان', emoji: '♋', start: [6, 21], end: [7, 22], element: 'ماء', planet: 'القمر' },
    { name: 'الأسد', emoji: '♌', start: [7, 23], end: [8, 22], element: 'نار', planet: 'الشمس' },
    { name: 'العذراء', emoji: '♍', start: [8, 23], end: [9, 22], element: 'تراب', planet: 'عطارد' },
    { name: 'الميزان', emoji: '♎', start: [9, 23], end: [10, 22], element: 'هواء', planet: 'الزهرة' },
    { name: 'العقرب', emoji: '♏', start: [10, 23], end: [11, 21], element: 'ماء', planet: 'بلوتو' },
    { name: 'القوس', emoji: '♐', start: [11, 22], end: [12, 21], element: 'نار', planet: 'المشتري' },
    { name: 'الجدي', emoji: '♑', start: [12, 22], end: [1, 19], element: 'تراب', planet: 'زحل' },
    { name: 'الدلو', emoji: '♒', start: [1, 20], end: [2, 18], element: 'هواء', planet: 'أورانوس' },
    { name: 'الحوت', emoji: '♓', start: [2, 19], end: [3, 20], element: 'ماء', planet: 'نبتون' },
  ]

  const calculateZodiacSign = (month: number, day: number) => {
    for (const sign of zodiacSigns) {
      const [startMonth, startDay] = sign.start
      const [endMonth, endDay] = sign.end

      if (startMonth === endMonth) {
        if (month === startMonth && day >= startDay && day <= endDay) return sign
      } else {
        if ((month === startMonth && day >= startDay) || (month === endMonth && day <= endDay)) {
          return sign
        }
      }
    }
    return zodiacSigns[0]
  }

  const handleCalculate = () => {
    try {
      setError('')

      if (!birthDate) {
        setError('يرجى إدخال تاريخ الميلاد')
        return
      }

      const [year, month, day] = birthDate.split('-').map(Number)

      if (month < 1 || month > 12 || day < 1 || day > 31) {
        setError('تاريخ الميلاد غير صحيح')
        return
      }

      const zodiacSign = calculateZodiacSign(month, day)

      const birthDateObj = new Date(year, month - 1, day)
      const today = new Date()
      let age = today.getFullYear() - birthDateObj.getFullYear()
      const monthDiff = today.getMonth() - birthDateObj.getMonth()
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateObj.getDate())) {
        age--
      }

      setResult({
        zodiacSign,
        birthDate: birthDateObj.toLocaleDateString('ar-SA'),
        birthTime: birthTime || 'غير محدد',
        birthPlace: birthPlace || 'غير محدد',
        age,
        element: zodiacSign.element,
        planet: zodiacSign.planet,
      })
    } catch (err) {
      setError('حدث خطأ في الحساب. يرجى التحقق من البيانات.')
    }
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">✨ حاسبة الخريطة الفلكية</h1>
        <p className="text-center text-gray-300 mb-12">احسبي خريطتك الفلكية من خلال بيانات ميلادك</p>

        {/* Input Form */}
        <div className="bg-black/30 border border-purple-500/20 rounded-2xl p-8 mb-8">
          <div className="space-y-6">
            {/* Birth Date */}
            <div>
              <label className="block text-lg font-semibold mb-3">📅 تاريخ الميلاد</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full bg-purple-500/20 border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500/50"
              />
              <p className="text-xs text-gray-400 mt-2">أدخل تاريخ ميلادك بصيغة السنة-الشهر-اليوم</p>
            </div>

            {/* Birth Time */}
            <div>
              <label className="block text-lg font-semibold mb-3">⏰ وقت الميلاد (اختياري)</label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full bg-purple-500/20 border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500/50"
              />
              <p className="text-xs text-gray-400 mt-2">إذا كنت تعرف وقت ميلادك، أدخله هنا للحصول على نتائج أكثر دقة</p>
            </div>

            {/* Birth Place */}
            <div>
              <label className="block text-lg font-semibold mb-3">📍 مكان الميلاد</label>
              <input
                type="text"
                value={birthPlace}
                onChange={(e) => setBirthPlace(e.target.value)}
                placeholder="مثال: الرياض، جدة، القاهرة..."
                className="w-full bg-purple-500/20 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50"
              />
              <p className="text-xs text-gray-400 mt-2">أدخل المدينة والدولة حيث ولدت</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-red-300 text-sm">
                ⚠️ {error}
              </div>
            )}

            {/* Calculate Button */}
            <button
              onClick={handleCalculate}
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition"
            >
              احسب خريطتي الفلكية
            </button>
          </div>
        </div>

        {/* Result */}
        {result && (
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-8 animate-fade-in">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{result.zodiacSign.emoji}</div>
              <h2 className="text-3xl font-bold mb-2">{result.zodiacSign.name}</h2>
              <p className="text-gray-300">برجك الشمسي</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">تاريخ الميلاد</p>
                <p className="text-lg font-semibold">{result.birthDate}</p>
              </div>
              <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">وقت الميلاد</p>
                <p className="text-lg font-semibold">{result.birthTime}</p>
              </div>
              <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">مكان الميلاد</p>
                <p className="text-lg font-semibold">{result.birthPlace}</p>
              </div>
              <div className="bg-black/30 border border-purple-500/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">العمر</p>
                <p className="text-lg font-semibold">{result.age} سنة</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-2">🔥 العنصر</p>
                <p className="text-xl font-semibold">{result.element}</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-2">⭐ الكوكب الحاكم</p>
                <p className="text-xl font-semibold">{result.planet}</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4 mb-8">
              <p className="text-center text-gray-300">
                برجك الشمسي هو <span className="font-bold text-purple-300">{result.zodiacSign.name}</span>. هذا يعني أن الشمس كانت في هذا البرج عند ولادتك.
              </p>
            </div>

            <div className="flex gap-4">
              <a href="/today" className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-purple-500/50 transition">
                📅 توقعاتي
              </a>
              <a href="/compatibility" className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-blue-500/50 transition">
                💕 التوافق
              </a>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center text-sm text-gray-300">
          ⚠️ هذا محتوى ترفيهي فقط. الخريطة الفلكية الحقيقية تتطلب حسابات فلكية متقدمة وبيانات دقيقة جداً.
        </div>
      </div>
    </main>
  )
}
