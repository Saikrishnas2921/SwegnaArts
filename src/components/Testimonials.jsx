import { useEffect, useRef, useState } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Parent of Student',
    text: 'My daughter has been learning Kuchipudi at SweGna Arts for two years now. The transformation in her confidence and grace is remarkable. Lekha garu is an exceptional teacher who truly cares about each student.',
    rating: 5,
  },
  {
    name: 'Ananya Reddy',
    role: 'Advanced Student',
    text: 'SweGna Arts gave me a deep connection to my cultural roots. The training goes beyond just steps — it teaches you the meaning, the devotion, and the storytelling behind every movement.',
    rating: 5,
  },
  {
    name: 'Meera Krishnan',
    role: 'Intermediate Student',
    text: 'I started as a complete beginner with no dance experience. The patient and structured approach at SweGna made learning Kuchipudi an absolute joy. I look forward to every class!',
    rating: 5,
  },
  {
    name: 'Lakshmi Venkat',
    role: 'Workshop Participant',
    text: 'The workshop on mythological storytelling through dance was incredible. It opened my eyes to the depth and beauty of Kuchipudi as an art form. Truly enriching!',
    rating: 5,
  },
]

export default function Testimonials() {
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
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold-600 font-medium tracking-[0.2em] uppercase text-sm">Voices</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-maroon-800 mt-3 mb-4">
            What Our Students Say
          </h2>
          <div className="flex justify-center">
            <span className="ornament" />
          </div>
        </div>

        {/* Testimonial grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`relative bg-cream-50 rounded-2xl p-8 border border-gold-100 hover:shadow-lg transition-all duration-500 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold-200" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} className="fill-gold-400 text-gold-400" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-maroon-500 flex items-center justify-center text-white font-display font-bold text-sm">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
