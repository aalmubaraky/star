'use client'

import { useState } from 'react'

export default function ChatPage() {
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([
    {
      role: 'assistant',
      content: 'السلام عليكم! 👋 أنا نبض النجوم، مساعدتك الفلكية. اسألي أي سؤال عن حياتك أو مستقبلك وسأساعدك بناءً على حكمة النجوم.',
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messagesUsed, setMessagesUsed] = useState(0)
  const [isPremium] = useState(false)

  const handleSend = async () => {
    if (!input.trim()) return

    // Check free tier limit
    if (!isPremium && messagesUsed >= 5) {
      setMessages([
        ...messages,
        { role: 'user', content: input },
        {
          role: 'assistant',
          content: 'عذراً، لقد استخدمتِ حد الرسائل المجانية اليومي (5 رسائل). اشتركي في الخطة المتميزة للحصول على رسائل غير محدودة! 💎',
        },
      ])
      setInput('')
      return
    }

    setMessages([...messages, { role: 'user', content: input }])
    setInput('')
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        'أتفهم شعورك تماماً. النجوم تشير إلى أن هذه فترة انتقالية مهمة في حياتك. خذي وقتك وثقي بحدسك.',
        'حسب موقع النجوم، يبدو أن هناك فرصة جديدة قادمة لك قريباً. ركزي على ما تريدينه حقاً.',
        'المشاعر التي تشعرين بها طبيعية جداً. النجوم تقول إن الصبر والثقة هما المفتاح الآن.',
        'قد يكون هناك شخص مهم في حياتك يحتاج إلى اهتمامك. استمعي لحدسك بشأن هذا الشخص.',
        'النجوم تشير إلى أن هذا وقت رائع للتركيز على نفسك وأحلامك الشخصية.',
      ]

      const randomResponse = responses[Math.floor(Math.random() * responses.length)]

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: randomResponse + '\n\n✨ هذا محتوى ترفيهي فقط.',
        },
      ])
      setMessagesUsed((prev) => prev + 1)
      setIsLoading(false)
    }, 1000)
  }

  return (
    <main className="min-h-screen py-12 px-4 flex flex-col">
      <div className="max-w-2xl mx-auto w-full flex flex-col h-full">
        <h1 className="text-4xl font-bold text-center mb-4">🤖 اسألي النجوم</h1>
        <p className="text-center text-gray-300 mb-8">
          {isPremium ? '💎 رسائل غير محدودة' : `📊 ${5 - messagesUsed} رسائل متبقية اليوم`}
        </p>

        {/* Chat Messages */}
        <div className="flex-1 bg-black/30 border border-purple-500/20 rounded-2xl p-6 mb-6 overflow-y-auto space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                    : 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 px-4 py-3 rounded-lg">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اسألي سؤالك هنا..."
            className="flex-1 bg-purple-500/20 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50"
            disabled={isLoading || (!isPremium && messagesUsed >= 5)}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim() || (!isPremium && messagesUsed >= 5)}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            إرسال
          </button>
        </div>

        {/* Upgrade CTA */}
        {!isPremium && messagesUsed >= 3 && (
          <div className="mt-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-300 mb-3">هل تريدين رسائل غير محدودة؟</p>
            <a href="/subscribe" className="inline-block px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/50 transition">
              اشتركي الآن 💎
            </a>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-6 text-center text-xs text-gray-400">
          ⚠️ هذا محتوى ترفيهي فقط ولا يقدم نصائح طبية أو مالية أو قانونية.
        </div>
      </div>
    </main>
  )
}
