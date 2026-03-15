import { useEffect, useRef, useState } from 'react'
import { Heart, Star, Users, Award } from 'lucide-react'

const stats = [
  { icon: Users, value: '500+', label: 'Students Trained' },
  { icon: Award, value: '15+', label: 'Years of Excellence' },
  { icon: Star, value: '100+', label: 'Performances' },
  { icon: Heart, value: '50+', label: 'Workshops' },
]

export default function About() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-24 bg-cream-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold-600 font-medium tracking-[0.2em] uppercase text-sm">Our Story</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-maroon-800 mt-3 mb-4">
            About SweGna Arts
          </h2>
          <div className="flex justify-center">
            <span className="ornament" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image/Visual */}
          <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="relative">
              <div className="bg-gradient-to-br from-maroon-500 to-maroon-800 rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gold-400/20 flex items-center justify-center">
                      <span className="text-6xl">🪷</span>
                    </div>
                    <h3 className="font-display text-3xl font-bold text-gold-300 mb-2">Lekha Gajula</h3>
                    <p className="text-cream-200/80 text-lg">Founder & Artistic Director</p>
                    <p className="text-cream-200/60 text-sm mt-1 italic">Kuchipudi Dancer, Teacher & Visionary</p>
                  </div>
                </div>
                {/* Decorative border */}
                <div className="absolute inset-4 border border-gold-400/30 rounded-xl" />
              </div>
              {/* Floating accent */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-400 rounded-2xl -z-10 opacity-40" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-maroon-300/30 rounded-full -z-10" />
            </div>
          </div>

          {/* Right - Content */}
          <div className={`transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-maroon-800 mb-6 leading-snug">
              Where Freedom & Memory Unite Through Dance
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded by <strong className="text-maroon-700">Lekha Gajula</strong>, an illustrious Kuchipudi dancer
                from Hyderabad, India, SweGna Arts is more than a dance academy — it's a sanctuary
                where ancient art meets modern expression.
              </p>
              <p>
                At SweGna, we offer the freedom to dance and create lasting memories. Every performance
                leaves a blissful imprint on the soul. Our mission is to preserve and propagate the
                rich cultural heritage of Kuchipudi while making it accessible to students of all
                ages and backgrounds.
              </p>
              <p>
                With a unique blend of traditional training and creative exploration, we nurture not
                just dancers, but storytellers who carry forward the divine art of Kuchipudi to the
                world.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="text-center p-4 bg-white rounded-xl shadow-sm border border-gold-100 hover:shadow-md hover:-translate-y-1 transition-all"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <stat.icon className="w-6 h-6 text-gold-600 mx-auto mb-2" />
                  <div className="font-display text-2xl font-bold text-maroon-700">{stat.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
