import { useEffect, useRef, useState } from 'react'

const timeline = [
  {
    title: 'Ancient Origins',
    period: '3rd Century BCE',
    description: 'Kuchipudi traces its roots to the ancient Hindu Sanskrit text Natya Shastra, evolving as a dance-drama tradition in the village of Kuchipudi, Andhra Pradesh.',
    icon: '🏛️',
  },
  {
    title: 'Bhakti Movement Revival',
    period: '14th - 17th Century',
    description: 'Siddhendra Yogi revitalized the art form, transforming it into a powerful medium of devotional storytelling performed in temples across South India.',
    icon: '🙏',
  },
  {
    title: 'Modern Renaissance',
    period: '20th Century',
    description: 'Legendary masters like Vedantam Lakshminarayana Shastri and Vempati Chinna Satyam elevated Kuchipudi to global stages, opening it to female performers.',
    icon: '🌟',
  },
  {
    title: 'SweGna Arts Founded',
    period: 'Present Day',
    description: 'Lekha Gajula carries this divine tradition forward, establishing SweGna Arts to make Kuchipudi accessible to the next generation of dancers worldwide.',
    icon: '🪷',
  },
]

export default function Legacy() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="legacy" className="py-24 bg-maroon-900 text-white relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(251,191,36,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(251,191,36,0.1) 0%, transparent 40%)'
        }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold-400 font-medium tracking-[0.2em] uppercase text-sm">Heritage</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-3 mb-4">
            The Legacy of Kuchipudi
          </h2>
          <div className="flex justify-center">
            <span className="w-16 h-px bg-gold-400" />
          </div>
          <p className="mt-6 text-cream-200/60 max-w-2xl mx-auto text-lg">
            A classical dance form with over 2,000 years of rich history,
            Kuchipudi is a divine confluence of rhythm, expression, and devotion.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gold-400/20 hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {timeline.map((item, i) => (
              <div
                key={item.title}
                className={`relative md:flex items-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                {/* Left content (even) / spacer (odd) */}
                <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pr-16 md:text-right md:order-1 md:invisible'}`}>
                  {i % 2 === 0 && (
                    <div className="bg-maroon-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gold-400/10 hover:border-gold-400/30 transition-colors">
                      <span className="text-3xl mb-3 block">{item.icon}</span>
                      <span className="text-gold-400 text-sm font-medium tracking-wider">{item.period}</span>
                      <h3 className="font-display text-xl font-semibold text-white mt-1 mb-2">{item.title}</h3>
                      <p className="text-cream-200/60 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  )}
                </div>

                {/* Center dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold-400 border-4 border-maroon-900 z-10" />

                {/* Right content (odd) / spacer (even) */}
                <div className={`md:w-1/2 ${i % 2 === 1 ? 'md:pl-16' : 'md:pl-16 md:invisible'}`}>
                  {i % 2 === 1 && (
                    <div className="bg-maroon-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gold-400/10 hover:border-gold-400/30 transition-colors mt-4 md:mt-0">
                      <span className="text-3xl mb-3 block">{item.icon}</span>
                      <span className="text-gold-400 text-sm font-medium tracking-wider">{item.period}</span>
                      <h3 className="font-display text-xl font-semibold text-white mt-1 mb-2">{item.title}</h3>
                      <p className="text-cream-200/60 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  )}
                  {i % 2 === 0 && <div className="hidden md:block" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kuchipudi elements */}
        <div className={`mt-20 grid sm:grid-cols-3 gap-8 transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { title: 'Nritta', subtitle: 'Pure Dance', desc: 'Technical footwork and rhythmic patterns that showcase precision and grace.' },
            { title: 'Nritya', subtitle: 'Expressive Dance', desc: 'Combining rhythm with facial expressions (abhinaya) to convey emotions and stories.' },
            { title: 'Natya', subtitle: 'Dance Drama', desc: 'Theatrical storytelling through dance, bringing mythological tales to life on stage.' },
          ].map((item) => (
            <div key={item.title} className="text-center p-6 rounded-2xl bg-white/5 border border-gold-400/10 hover:border-gold-400/30 transition-all hover:-translate-y-1">
              <h4 className="font-display text-2xl font-bold text-gold-400 mb-1">{item.title}</h4>
              <span className="text-gold-200/60 text-sm italic">{item.subtitle}</span>
              <p className="text-cream-200/50 text-sm mt-3">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
