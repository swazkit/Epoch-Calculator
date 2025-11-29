'use client'
import CopyButton from './CopyButton'

export default function ExtraTools() {
  // Placeholder data
  const currentUTC = new Date().toISOString()
  const sampleEpoch = Math.floor(Date.now() / 1000)
  const sampleISO = new Date().toISOString()

  return (
    <div>
      <h3 className="text-3xl font-bold text-white mb-6 text-center">
        Quick Tools
      </h3>
      
      <div className="grid md:grid-cols-3 gap-6">
        {/* Epoch to ISO */}
        <div className="glass-card p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10">
          <div className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            <span>🔄</span>
            Epoch → ISO
          </div>
          <div className="text-white/60 text-sm mb-4">
            Sample: {sampleEpoch}
          </div>
          <div className="glass-card p-3 bg-white/5">
            <div className="flex items-center justify-between">
              <code className="text-white text-xs break-all">{sampleISO}</code>
              <CopyButton text={sampleISO} />
            </div>
          </div>
        </div>

        {/* ISO to Epoch */}
        <div className="glass-card p-6 bg-gradient-to-br from-pink-500/10 to-rose-500/10">
          <div className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            <span>↩️</span>
            ISO → Epoch
          </div>
          <div className="text-white/60 text-sm mb-4">
            Sample ISO format
          </div>
          <div className="glass-card p-3 bg-white/5">
            <div className="flex items-center justify-between">
              <code className="text-white text-xs">{sampleEpoch}</code>
              <CopyButton text={sampleEpoch.toString()} />
            </div>
          </div>
        </div>

        {/* Current UTC */}
        <div className="glass-card p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
          <div className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            <span>🌍</span>
            Current UTC
          </div>
          <div className="text-white/60 text-sm mb-4">
            ISO 8601 format
          </div>
          <div className="glass-card p-3 bg-white/5">
            <div className="flex items-center justify-between">
              <code className="text-white text-xs break-all">{currentUTC}</code>
              <CopyButton text={currentUTC} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}