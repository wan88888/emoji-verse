'use client'

import { useState, useRef } from 'react'
import EmojiPickerPopup from '@/components/EmojiPickerPopup'
import StoryDisplay from '@/components/StoryDisplay'
import { Sparkles, Smile } from 'lucide-react'
import { Story } from '@/types/story'

export default function Home() {
  const [emojiInput, setEmojiInput] = useState<string>('')
  const [story, setStory] = useState<Story | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // 从输入框提取 emoji（简化版 - 更可靠，不限数量）
  const extractEmojis = (text: string): string[] => {
    if (!text) return []
    
    // 使用 Array.from 正确处理 emoji（支持多字节字符）
    const chars = Array.from(text)
    const emojis: string[] = []
    
    for (const char of chars) {
      const code = char.codePointAt(0)
      if (!code) continue
      
      // 检查是否是 emoji 范围
      if (
        (code >= 0x1F300 && code <= 0x1F9FF) || // 各种 emoji
        (code >= 0x2600 && code <= 0x26FF) ||   // 符号
        (code >= 0x2700 && code <= 0x27BF) ||   // 装饰符号
        code === 0x2764 || // ❤️
        code === 0x2B50    // ⭐
      ) {
        emojis.push(char)
        // 移除数量限制
      }
    }
    
    console.log('输入文本:', text, '提取的 emoji:', emojis)
    return emojis
  }

  const handleEmojiSelect = (emoji: string) => {
    // 移除数量限制，可以选择任意多个
    const newInput = emojiInput + emoji
    setEmojiInput(newInput)
    setError('')
    inputRef.current?.focus()
  }

  const handleGenerateStory = async () => {
    const emojis = extractEmojis(emojiInput)
    
    if (emojis.length < 2) {
      setError('请至少输入 2 个 emoji！')
      return
    }

    setLoading(true)
    setError('')
    setStory(null)

    try {
      const response = await fetch('/api/generate-story', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ emojis }),
      })

      if (!response.ok) {
        throw new Error('生成故事失败')
      }

      const data = await response.json()
      setStory(data)
    } catch (err) {
      setError('生成故事时出错，请重试')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setEmojiInput('')
    setStory(null)
    setError('')
  }

  const currentEmojis = extractEmojis(emojiInput)

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {!story ? (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 py-12">
          {/* Logo & Title */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-6xl md:text-7xl font-black mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
                Emoji Verse
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-2">
              用 Emoji 讲故事 ✨
            </p>
            <p className="text-sm text-gray-500">
              输入或选择 emoji，AI 为你创作精彩漫画
            </p>
          </div>

          {/* Main Input Area */}
          <div className="w-full max-w-2xl space-y-6">
            {/* Emoji Input */}
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={emojiInput}
                onChange={(e) => {
                  setEmojiInput(e.target.value)
                  setError('')
                }}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleGenerateStory()
                  }
                }}
                placeholder="输入或粘贴 emoji... (至少 2 个)"
                className="w-full px-6 py-5 pr-16 text-xl text-left bg-white rounded-2xl shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-300 transition-all border-2 border-transparent hover:border-purple-200"
                style={{ fontFamily: 'system-ui', lineHeight: '1.2' }}
              />
              <button
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-purple-100 rounded-lg transition-colors"
                title="选择 emoji"
              >
                <Smile className="w-7 h-7 text-purple-600" />
              </button>
            </div>

            {/* Emoji Picker Popup */}
            {showEmojiPicker && (
              <EmojiPickerPopup
                onEmojiSelect={handleEmojiSelect}
                onClose={() => setShowEmojiPicker(false)}
              />
            )}

            {/* Emoji Count */}
            {currentEmojis.length > 0 && (
              <div className="text-center">
                <span className="text-sm text-gray-600">
                  已输入 {currentEmojis.length} 个 emoji {currentEmojis.length >= 2 ? '✅' : '❌ 至少需要 2 个'}
                </span>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 text-red-700 text-center animate-shake">
                {error}
              </div>
            )}

            {/* Generate Button */}
            <button
              onClick={handleGenerateStory}
              disabled={loading || currentEmojis.length < 2}
              className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white font-bold py-5 px-8 rounded-2xl text-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:grayscale"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  AI 正在创作中...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-3">
                  <Sparkles className="w-6 h-6" />
                  生成漫画故事
                  <Sparkles className="w-6 h-6" />
                </span>
              )}
            </button>

            {/* Tips */}
            <div className="text-center text-sm text-gray-500 space-y-2">
              <p>💡 试试：🦊 🌲 💎 或 🚀 👽 🌟</p>
              <p>支持复制粘贴 emoji，也可以点击 😊 按钮选择（数量不限）</p>
            </div>
          </div>
        </div>
      ) : (
        <StoryDisplay story={story} emojis={currentEmojis} onReset={handleReset} />
      )}
    </main>
  )
}

