export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
            <span className="text-white text-xl font-bold">⏱</span>
          </div>
          <h2 className="text-2xl font-bold text-white">EpochTime</h2>
        </div>
        
        <div className="flex gap-2">
          <button className="glass-btn text-white text-sm">
            About
          </button>
        </div>
      </div>
    </header>
  )
}