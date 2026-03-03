export default function ChatPage() {
  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">🤖 اسألي النجوم</h1>
        <p className="text-center text-gray-300 mb-12">محادثة ذكية مع النجوم (5 رسائل يومية مجاناً)</p>

        <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-2xl p-8 mb-8">
          <div className="space-y-4 mb-8 h-96 overflow-y-auto">
            <div className="flex justify-start">
              <div className="bg-purple-500/30 border border-purple-500/50 rounded-lg p-4 max-w-xs">
                <p className="text-gray-200">مرحباً! أنا النجوم. كيف يمكنني مساعدتك اليوم؟ ✨</p>
              </div>
            </div>

            <div className="flex justify-end">
              <div className="bg-blue-500/30 border border-blue-500/50 rounded-lg p-4 max-w-xs">
                <p className="text-gray-200">ما هو مستقبلي في العمل؟</p>
              </div>
            </div>

            <div className="flex justify-start">
              <div className="bg-purple-500/30 border border-purple-500/50 rounded-lg p-4 max-w-xs">
                <p className="text-gray-200">أتفهم قلقك. النجوم تشير إلى أن فترة جديدة مليئة بالفرص تنتظرك. قد تشهد تطورات إيجابية في الأشهر القادمة. ركزي على تطوير مهاراتك والبقاء منفتحة للتغييرات الجديدة. 🌟</p>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="اكتبي سؤالك..."
              className="flex-1 bg-purple-500/20 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50"
              disabled
            />
            <button
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition disabled:opacity-50"
              disabled
            >
              إرسال
            </button>
          </div>

          <p className="text-xs text-gray-400 mt-4 text-center">
            (5 رسائل يومية مجاناً • اشترك للحصول على رسائل غير محدودة)
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-lg p-4 mb-8">
          <p className="text-center text-gray-300">
            💡 <span className="font-semibold">نصيحة:</span> اسألي النجوم عن أي موضوع يشغل بالك - الحب، العمل، الصحة، أو أي شيء آخر!
          </p>
        </div>

        <div className="flex gap-4">
          <a href="/today" className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-purple-500/50 transition">
            📅 التوقعات
          </a>
          <a href="/subscribe" className="flex-1 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-yellow-500/50 transition">
            💎 اشترك
          </a>
        </div>

        <div className="mt-8 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center text-sm text-gray-300">
          ⚠️ هذا محتوى ترفيهي فقط ولا يقدم نصائح طبية أو مالية أو قانونية.
        </div>
      </div>
    </main>
  )
}
