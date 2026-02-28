export default function Home() {
  const zodiacSigns = [
    { name: 'الحمل', emoji: '♈', color: 'from-red-500 to-orange-500' },
    { name: 'الثور', emoji: '♉', color: 'from-green-500 to-emerald-500' },
    { name: 'الجوزاء', emoji: '♊', color: 'from-yellow-500 to-amber-500' },
    { name: 'السرطان', emoji: '♋', color: 'from-blue-500 to-cyan-500' },
    { name: 'الأسد', emoji: '♌', color: 'from-orange-500 to-red-500' },
    { name: 'العذراء', emoji: '♍', color: 'from-green-600 to-teal-500' },
    { name: 'الميزان', emoji: '♎', color: 'from-pink-500 to-rose-500' },
    { name: 'العقرب', emoji: '♏', color: 'from-purple-600 to-indigo-600' },
    { name: 'القوس', emoji: '♐', color: 'from-blue-600 to-purple-600' },
    { name: 'الجدي', emoji: '♑', color: 'from-slate-600 to-gray-600' },
    { name: 'الدلو', emoji: '♒', color: 'from-cyan-500 to-blue-500' },
    { name: 'الحوت', emoji: '♓', color: 'from-purple-500 to-pink-500' },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center animate-fade-in">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            اكتشفي نجومك اليوم
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            منصة تنجيم عربية تقدم لك توقعات يومية، حاسبة توافق، وشات ذكي مع النجوم
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/today" className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition">
              📅 توقعاتي اليومية
            </a>
            <a href="/compatibility" className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition">
              💕 حاسبة التوافق
            </a>
            <a href="/chat" className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition">
              🤖 اسألي النجوم
            </a>
          </div>
        </div>
      </section>

      {/* Zodiac Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">الأبراج الفلكية</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {zodiacSigns.map((sign) => (
              <a
                key={sign.name}
                href={`/today?sign=${sign.name}`}
                className={`p-6 rounded-xl bg-gradient-to-br ${sign.color} bg-opacity-10 border border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 transition transform hover:scale-105`}
              >
                <div className="text-4xl mb-3">{sign.emoji}</div>
                <h3 className="text-xl font-semibold">{sign.name}</h3>
                <p className="text-sm text-gray-300 mt-2">اضغطي لرؤية توقعاتك</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-black/30 backdrop-blur-md">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">ميزاتنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20">
              <div className="text-3xl mb-3">📅</div>
              <h3 className="font-semibold mb-2">توقعات يومية</h3>
              <p className="text-sm text-gray-300">توقعات شخصية لكل برج مع نصائح يومية</p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
              <div className="text-3xl mb-3">💕</div>
              <h3 className="font-semibold mb-2">حاسبة التوافق</h3>
              <p className="text-sm text-gray-300">اكتشفي توافقك مع أي برج آخر</p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20">
              <div className="text-3xl mb-3">🤖</div>
              <h3 className="font-semibold mb-2">شات ذكي</h3>
              <p className="text-sm text-gray-300">اسألي النجوم أي سؤال تريدينه</p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
              <div className="text-3xl mb-3">💎</div>
              <h3 className="font-semibold mb-2">اشتراك متميز</h3>
              <p className="text-sm text-gray-300">ميزات حصرية وغير محدودة</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">ابدأي رحلتك مع النجوم الآن</h2>
          <p className="text-gray-300 mb-8">انضمي إلى آلاف النساء اللواتي يثقن بنبض النجوم</p>
          <a href="/today" className="px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition inline-block">
            ابدأي الآن ✨
          </a>
        </div>
      </section>
    </main>
  )
}
