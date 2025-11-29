'use client'
import { useState } from 'react'
import { epochToHuman, getRelativeTime } from '@/utils/timeUtils'
import CopyButton from './CopyButton'

export default function EpochToHuman() {
  const [epoch, setEpoch] = useState('')
  const [result, setResult] = useState(null)

  const handleConvert = () => {
    if (!epoch) return
    
    const timestamp = parseInt(epoch)
    if (isNaN(timestamp)) {
      alert('Please enter a valid number')
      return
    }

    const converted = epochToHuman(timestamp)
    setResult(converted)
  }

  return (
    <div className="glass-card p-6">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-2xl">📅</span>
        Epoch → Human Date
      </h3>

      <div className="space-y-4">
        {/* Input */}
        <div>
          <label className="block text-white/80 mb-2 text-sm font-semibold">
            Unix Timestamp
          </label>
          <input
            type="text"
            value={epoch}
            onChange={(e) => setEpoch(e.target.value)}
            placeholder="e.g., 1735574400"
            className="glass-input w-full"
          />
          <div className="text-white/50 text-xs mt-1">
            Accepts seconds or milliseconds
          </div>
        </div>

        {/* Convert Button */}
        <button 
          onClick={handleConvert}
          className="glass-btn w-full bg-gradient-to-r from-blue-500/30 to-purple-500/30 text-white"
        >
          Convert →
        </button>

        {/* Results */}
        {result && (
          <div className="space-y-3 mt-6">
            {/* Local Time */}
            <div className="glass-card p-4 bg-white/5">
              <div className="text-white/70 text-sm mb-1">Local Time</div>
              <div className="flex items-center justify-between">
                <div className="text-white font-mono">{result.local}</div>
                <CopyButton text={result.local} />
              </div>
            </div>

            {/* UTC Time */}
            <div className="glass-card p-4 bg-white/5">
              <div className="text-white/70 text-sm mb-1">UTC Time</div>
              <div className="flex items-center justify-between">
                <div className="text-white font-mono">{result.utc}</div>
                <CopyButton text={result.utc} />
              </div>
            </div>

            {/* Relative Time */}
            <div className="glass-card p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20">
              <div className="text-white/70 text-sm mb-1">Relative Time</div>
              <div className="text-white font-semibold">{result.relative}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}