export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-20 h-20">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-purple-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-purple-600 rounded-full animate-spin border-t-transparent"></div>
      </div>
      <p className="mt-4 text-lg text-gray-600 animate-pulse">AI 正在创作故事...</p>
      <div className="flex gap-2 mt-4">
        <span className="text-2xl animate-bounce" style={{ animationDelay: '0ms' }}>✨</span>
        <span className="text-2xl animate-bounce" style={{ animationDelay: '150ms' }}>🎨</span>
        <span className="text-2xl animate-bounce" style={{ animationDelay: '300ms' }}>📖</span>
      </div>
    </div>
  )
}

