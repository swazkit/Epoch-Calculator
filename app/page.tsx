import Header from '@/Components/Header'
import CurrentEpoch from '@/Components/CurrentEpoch'
import EpochToHuman from '@/Components/EpochToHuman'
import HumanToEpoch from '@/Components/HumanToEpoch'
import ExtraTools from '@/Components/ExtraTools'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-float">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Epoch Timestamp Converter
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Convert Unix timestamps to human-readable dates and vice versa with ease
          </p>
        </div>

        {/* Current Epoch - Featured */}
        <div className="mb-12">
          <CurrentEpoch />
        </div>

        {/* Main Converters Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <EpochToHuman />
          <HumanToEpoch />
        </div>

        {/* Extra Tools */}
        <ExtraTools />

        {/* Footer Info */}
        <div className="text-center mt-16 text-white/60 text-sm">
          <p>Built by DevLaunch</p>
        </div>
      </main>
    </div>
  )
}