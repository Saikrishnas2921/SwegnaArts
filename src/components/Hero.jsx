import { useEffect, useState } from 'react'
import { ChevronDown, Play } from 'lucide-react'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-maroon-900 via-maroon-800 to-maroon-700" />

      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full border border-gold-400/30" />
        <div className="absolute top-32 left-22 w-48 h-48 rounded-full border border-gold-400/20" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full border border-gold-400/30" />
        <div className="absolute bottom-32 right-22 w-64 h-64 rounded-full border border-gold-400/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold-400/10" />
      </div>

      {/* Floating ornamental elements */}
      <div className="absolute top-1/4 left-[15%] text-gold-400/20 text-6xl font-display select-none" style={{ animation: 'float 8s ease-in-out infinite' }}>
        &#x2740;
      </div>
      <div className="absolute bottom-1/3 right-[15%] text-gold-400/15 text-5xl font-display select-none" style={{ animation: 'float 6s ease-in-out infinite 2s' }}>
        &#x2741;
      </div>
      <div className="absolute top-1/3 right-[25%] text-gold-400/10 text-4xl font-display select-none" style={{ animation: 'float 7s ease-in-out infinite 1s' }}>
        &#x273F;
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div
          className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Top ornament */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="w-16 h-px bg-gradient-to-r from-transparent to-gold-400" />
            <span className="text-gold-400 text-sm font-body tracking-[0.3em] uppercase">
              Enriching the Souls with Divine Arts
            </span>
            <span className="w-16 h-px bg-gradient-to-l from-transparent to-gold-400" />
          </div>

          {/* Main heading */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-2 leading-tight">
            SweGna
            <span className="text-gold-400"> Arts</span>
          </h1>

          {/* Subtitle */}
          <p className="font-display text-xl sm:text-2xl md:text-3xl text-gold-200/80 italic mt-4 mb-8">
            The Art of Kuchipudi, The Soul of Expression
          </p>

          {/* Description */}
          <p className="text-cream-200/70 text-base sm:text-lg max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            Experience the divine beauty of Kuchipudi — one of India's oldest and most graceful
            classical dance forms. At SweGna Arts, every movement tells a story, every rhythm
            speaks to the soul.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#classes"
              className="px-8 py-4 bg-gold-500 hover:bg-gold-400 text-maroon-900 font-bold rounded-full text-lg transition-all hover:shadow-xl hover:shadow-gold-500/30 hover:-translate-y-0.5"
            >
              Explore Classes
            </a>
            <a
              href="#about"
              className="group px-8 py-4 border-2 border-gold-400/40 hover:border-gold-400 text-gold-300 hover:text-gold-200 font-medium rounded-full text-lg transition-all flex items-center gap-2"
            >
              <Play size={18} className="group-hover:scale-110 transition-transform" />
              Discover Our Story
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold-400/60 hover:text-gold-400 transition-colors"
        style={{ animation: 'bounce 2s infinite' }}
      >
        <ChevronDown size={32} />
      </a>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream-50 to-transparent" />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
          40% { transform: translateX(-50%) translateY(-10px); }
          60% { transform: translateX(-50%) translateY(-5px); }
        }
      `}</style>
    </section>
  )
}
