'use client'
import { useState } from 'react'
import { humanToEpoch } from '@/utils/timeUtils'
import CopyButton from './CopyButton'

export default function HumanToEpoch() {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [result, setResult] = useState(null)

  const handleConvert = () => {
    if (!date || !time) {
      alert('Please enter both date and time')
      return
    }

    const converted = humanToEpoch(date, time)
    setResult(converted)
  }

  return (
    <div className="glass-card p-6">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-2xl">🔢</span>
        Human Date → Epoch
      </h3>

      <div className="space-y-4">
        {/* Date Input */}
        <div>
          <label className="block text-white/80 mb-2 text-sm font-semibold">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="glass-input w-full"
          />
        </div>

        {/* Time Input */}
        <div>
          <label className="block text-white/80 mb-2 text-sm font-semibold">
            Time
          </label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="glass-input w-full"
          />
        </div>

        {/* Timezone Info */}
        <div className="text-white/50 text-xs p-3 glass-card bg-white/5">
          ℹ️ Using your local timezone
        </div>

        {/* Convert Button */}
        <button 
          onClick={handleConvert}
          className="glass-btn w-full bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-white"
        >
          Convert →
        </button>

        {/* Results */}
        {result && (
          <div className="space-y-3 mt-6">
            {/* Seconds */}
            <div className="glass-card p-4 bg-white/5">
              <div className="text-white/70 text-sm mb-1">Unix Timestamp (seconds)</div>
              <div className="flex items-center justify-between">
                <div className="text-white font-mono text-lg">{result.seconds}</div>
                <CopyButton text={result.seconds.toString()} />
              </div>
            </div>

            {/* Milliseconds */}
            <div className="glass-card p-4 bg-white/5">
              <div className="text-white/70 text-sm mb-1">Unix Timestamp (milliseconds)</div>
              <div className="flex items-center justify-between">
                <div className="text-white font-mono text-lg">{result.milliseconds}</div>
                <CopyButton text={result.milliseconds.toString()} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}