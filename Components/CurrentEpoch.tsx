'use client'
import { useState, useEffect } from 'react'
import CopyButton from './CopyButton'

export default function CurrentEpoch() {
  const [currentTime, setCurrentTime] = useState(Date.now())

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const seconds = Math.floor(currentTime / 1000)
  const milliseconds = currentTime

  return (
    <div className="glass-card p-8 text-center">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center justify-center gap-2">
        <span className="text-3xl">🕐</span>
        Current Unix Timestamp
      </h2>
      
      <div className="space-y-6">
        {/* Seconds */}
        <div className="glass-card p-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20">
          <div className="text-sm text-white/70 mb-2">Seconds</div>
          <div className="flex items-center justify-center gap-4">
            <div className="text-4xl md:text-5xl font-mono font-bold text-white">
              {seconds}
            </div>
            <CopyButton text={seconds.toString()} />
          </div>
        </div>

        {/* Milliseconds */}
        <div className="glass-card p-6 bg-gradient-to-r from-blue-500/20 to-cyan-500/20">
          <div className="text-sm text-white/70 mb-2">Milliseconds</div>
          <div className="flex items-center justify-center gap-4">
            <div className="text-3xl md:text-4xl font-mono font-bold text-white">
              {milliseconds}
            </div>
            <CopyButton text={milliseconds.toString()} />
          </div>
        </div>
      </div>

      <div className="mt-6 text-white/60 text-sm">
        Updates every second
      </div>
    </div>
  )
}