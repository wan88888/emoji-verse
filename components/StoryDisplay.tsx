'use client'

import { motion } from 'framer-motion'
import { Download, Share2, RotateCcw, Twitter, Facebook, Home } from 'lucide-react'
import { useState } from 'react'
import { Story } from '@/types/story'

interface StoryDisplayProps {
  story: Story
  emojis: string[]
  onReset: () => void
}

export default function StoryDisplay({ story, emojis, onReset }: StoryDisplayProps) {
  const [showShareMenu, setShowShareMenu] = useState(false)

  const handleShare = (platform: string) => {
    const text = `我在 Emoji Verse 用 ${emojis.join('')} 创作了一个故事：${story.title}！`
    const url = window.location.href

    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`)
        break
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`)
        break
      case 'copy':
        navigator.clipboard.writeText(`${text}\n${url}`)
        alert('已复制到剪贴板！')
        break
    }
    setShowShareMenu(false)
  }

  const handleDownload = () => {
    const element = document.getElementById('story-content')
    if (!element) return

    // Simple download as text
    const storyText = `${story.title}\n\n${story.panels.map((panel, i) => `第 ${i + 1} 格：\n${panel.text}\n${panel.narration}\n`).join('\n')}`
    const blob = new Blob([storyText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `emoji-story-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4" style={{ 
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,.03) 2px, rgba(0,0,0,.03) 4px)',
      backgroundSize: '100% 4px'
    }}>
      {/* Floating Header */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-white rounded-full shadow-2xl px-6 py-3 flex items-center gap-4"
      >
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg transition-all transform hover:scale-105"
        >
          <Home className="w-4 h-4" />
          返回首页
        </button>
        
        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="下载"
          >
            <Download className="w-5 h-5 text-gray-700" />
          </button>
          
          <div className="relative">
            <button
              onClick={() => setShowShareMenu(!showShareMenu)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              title="分享"
            >
              <Share2 className="w-5 h-5 text-gray-700" />
            </button>
            
            {showShareMenu && (
              <div className="absolute right-0 mt-2 bg-white rounded-xl shadow-2xl border-2 border-gray-200 p-2 min-w-[150px]">
                <button
                  onClick={() => handleShare('twitter')}
                  className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors text-left"
                >
                  <Twitter className="w-4 h-4" />
                  Twitter
                </button>
                <button
                  onClick={() => handleShare('facebook')}
                  className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors text-left"
                >
                  <Facebook className="w-4 h-4" />
                  Facebook
                </button>
                <button
                  onClick={() => handleShare('copy')}
                  className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors text-left"
                >
                  <Share2 className="w-4 h-4" />
                  复制链接
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Comic Book Style Container */}
      <div className="max-w-5xl mx-auto pt-20">
        {/* Title Page - 日式漫画封面 */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-12 text-center relative"
        >
          <div className="inline-block bg-white shadow-2xl px-12 py-8 border-8 border-black relative overflow-hidden">
            {/* 速度线背景效果 */}
            <div className="absolute inset-0 opacity-10" style={{
              background: 'repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 2px, black 2px, black 4px)'
            }}></div>
            
            {/* 闪光效果 */}
            <div className="absolute top-4 right-4 text-6xl opacity-20 transform rotate-12">✦</div>
            <div className="absolute bottom-4 left-4 text-6xl opacity-20 transform -rotate-12">✦</div>
            
            <div className="relative z-10">
              <div className="flex justify-center gap-2 mb-4">
                {emojis.map((emoji, i) => (
                  <span key={i} className="text-5xl animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}>{emoji}</span>
                ))}
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-2 tracking-tight" style={{ 
                fontFamily: '"Arial Black", "Hiragino Sans GB", sans-serif',
                textShadow: '4px 4px 0px rgba(0,0,0,0.1)'
              }}>
                {story.title}
              </h1>
              <p className="text-lg text-gray-700 font-bold">～ Emoji 物語 ～</p>
            </div>
          </div>
        </motion.div>

        {/* Story Panels - 九宫格漫画布局 */}
        <div id="story-content" className="grid grid-cols-3 gap-4">
          {story.panels.slice(0, 9).map((panel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="aspect-square"
            >
              {/* 九宫格格子 */}
              <div className="h-full bg-white border-[5px] border-black shadow-xl overflow-hidden relative manga-panel group">
                {/* 网点背景效果 */}
                <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
                  backgroundImage: 'radial-gradient(circle, black 1px, transparent 1px)',
                  backgroundSize: '3px 3px'
                }}></div>
                
                {/* 格子编号 */}
                <div className="absolute top-1 left-1 w-7 h-7 bg-black text-white flex items-center justify-center font-black text-sm z-10">
                  {index + 1}
                </div>

                {/* 速度线效果 */}
                {(index === 4 || index === 7) && (
                  <div className="absolute inset-0 opacity-5 pointer-events-none">
                    <div className="absolute inset-0" style={{
                      background: 'repeating-linear-gradient(45deg, transparent, transparent 2px, black 2px, black 3px)'
                    }}></div>
                  </div>
                )}

                <div className="h-full p-3 flex flex-col justify-between relative z-10">
                  {/* Emoji 展示 */}
                  <div className="text-center">
                    <span className="text-4xl drop-shadow-lg">{panel.emoji}</span>
                  </div>

                  {/* 对话框 - 紧凑版 */}
                  <div className="relative flex-1 flex items-center justify-center my-2">
                    <div className="bg-white border-[3px] border-black px-3 py-2 relative w-full">
                      {/* 简化的对话尾巴 */}
                      <div className="absolute -bottom-2 left-4">
                        <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[15px] border-t-black"></div>
                        <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[12px] border-t-white absolute -top-[14px] left-[1px]"></div>
                      </div>
                      
                      {/* 对话文字 - 正常大小 */}
                      <p className="text-xs font-bold text-gray-900 leading-snug text-center" style={{ 
                        fontFamily: '"Microsoft YaHei", "Hiragino Sans GB", sans-serif'
                      }}>
                        {panel.text}
                      </p>
                    </div>
                  </div>

                  {/* 旁白框 - 正常大小 */}
                  <div className="bg-black text-white px-2 py-1 text-center">
                    <p className="text-[10px] font-medium leading-tight" style={{ 
                      fontFamily: '"Microsoft YaHei", serif',
                      letterSpacing: '0.02em'
                    }}>
                      {panel.narration}
                    </p>
                  </div>
                </div>

                {/* 格子边缘高光 */}
                <div className="absolute inset-0 pointer-events-none border border-white"></div>
                
                {/* Hover 效果 */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 日式漫画结束标记 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: story.panels.length * 0.3, type: 'spring', bounce: 0.5 }}
          className="text-center py-16"
        >
          <div className="inline-block relative">
            {/* 集中线效果 */}
            <div className="absolute inset-0" style={{
              background: 'repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 10px, rgba(0,0,0,0.05) 10px, rgba(0,0,0,0.05) 11px)',
              transform: 'scale(2)'
            }}></div>
            
            <div className="relative bg-white text-black text-6xl font-black px-20 py-10 border-[10px] border-black shadow-2xl">
              <div className="absolute -top-3 -left-3 w-6 h-6 bg-white border-[10px] border-black"></div>
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-white border-[10px] border-black"></div>
              <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-white border-[10px] border-black"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-white border-[10px] border-black"></div>
              
              <div style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}>
                <div className="text-5xl mb-2">終</div>
                <div className="text-2xl tracking-widest">－ 完 －</div>
              </div>
            </div>
          </div>
          
          {/* 感谢阅读 */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: story.panels.length * 0.3 + 1 }}
            className="mt-8 text-xl font-bold text-gray-600"
          >
            ご愛読ありがとうございました
          </motion.p>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: story.panels.length * 0.3 + 0.5 }}
          className="text-center pb-12"
        >
          <button
            onClick={onReset}
            className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white font-bold py-4 px-12 rounded-full text-xl shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all"
          >
            创作下一个故事 →
          </button>
        </motion.div>
      </div>
    </div>
  )
}

