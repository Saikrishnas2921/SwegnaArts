import { useEffect, useRef, useState } from 'react'

const galleryItems = [
  {
    title: 'Aramandi',
    subtitle: 'The Half-Sitting Posture',
    description: 'The foundational stance of Kuchipudi — a graceful half-sitting position that forms the basis of all movements.',
    gradient: 'from-rose-400 to-maroon-600',
    emoji: '🪷',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    title: 'Hasta Mudras',
    subtitle: 'Hand Gestures',
    description: 'Intricate hand gestures that speak a language of their own, each telling a different story.',
    gradient: 'from-gold-400 to-saffron-600',
    emoji: '🤲',
    span: '',
  },
  {
    title: 'Tarangam',
    subtitle: 'Dance on Brass Plate',
    description: 'The iconic Kuchipudi feat of dancing on a brass plate while balancing a pot of water.',
    gradient: 'from-teal-400 to-emerald-600',
    emoji: '💃',
    span: '',
  },
  {
    title: 'Abhinaya',
    subtitle: 'Expression & Emotion',
    description: 'The art of conveying emotions through facial expressions, bringing mythological stories to life.',
    gradient: 'from-purple-400 to-indigo-600',
    emoji: '🎭',
    span: '',
  },
  {
    title: 'Jathiswaram',
    subtitle: 'Rhythmic Patterns',
    description: 'Complex footwork patterns set to rhythmic compositions showcasing technical mastery.',
    gradient: 'from-amber-400 to-orange-600',
    emoji: '🥁',
    span: '',
  },
  {
    title: 'Arangetram',
    subtitle: 'Stage Debut',
    description: 'The sacred first solo performance — a milestone marking a dancer\'s readiness to perform independently.',
    gradient: 'from-pink-400 to-rose-600',
    emoji: '✨',
    span: 'md:col-span-2',
  },
]

export default function Gallery() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="gallery" className="py-24 bg-cream-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold-600 font-medium tracking-[0.2em] uppercase text-sm">Artistry</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-maroon-800 mt-3 mb-4">
            The Art of Kuchipudi
          </h2>
          <div className="flex justify-center">
            <span className="ornament" />
          </div>
          <p className="mt-6 text-gray-500 max-w-2xl mx-auto text-lg">
            Explore the beautiful elements that make Kuchipudi one of the most captivating
            classical dance forms in the world.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid md:grid-cols-3 gap-4 auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <div
              key={item.title}
              className={`${item.span} group relative overflow-hidden rounded-2xl bg-gradient-to-br ${item.gradient} cursor-pointer transition-all duration-700 ${
                visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Emoji background */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500">
                {item.emoji}
              </div>

              {/* Content overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <span className="text-white/60 text-xs font-medium tracking-wider uppercase mb-1">
                  {item.subtitle}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold mb-1 group-hover:translate-x-1 transition-transform">
                  {item.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed max-w-md opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
