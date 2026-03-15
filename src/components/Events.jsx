import { useEffect, useRef, useState } from 'react'
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react'

const events = [
  {
    title: 'Annual Recital 2026',
    date: 'April 15, 2026',
    time: '6:00 PM',
    location: 'Community Arts Center',
    description: 'Our annual showcase featuring performances by students of all levels. Witness the beauty of Kuchipudi in an evening of art, devotion, and celebration.',
    type: 'Performance',
    featured: true,
  },
  {
    title: 'Summer Intensive Workshop',
    date: 'June 1 - June 15, 2026',
    time: '10:00 AM - 1:00 PM',
    location: 'SweGna Arts Studio',
    description: 'A two-week intensive workshop for intermediate and advanced students to deepen their practice with focused training.',
    type: 'Workshop',
    featured: false,
  },
  {
    title: 'Kuchipudi for Beginners',
    date: 'Rolling Enrollment',
    time: 'Multiple Slots',
    location: 'SweGna Arts Studio',
    description: 'New batch starting every month! Join our beginner-friendly classes and start your journey into the world of Kuchipudi.',
    type: 'New Batch',
    featured: false,
  },
]

export default function Events() {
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
    <section id="events" className="py-24 bg-cream-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold-600 font-medium tracking-[0.2em] uppercase text-sm">Upcoming</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-maroon-800 mt-3 mb-4">
            Events & Workshops
          </h2>
          <div className="flex justify-center">
            <span className="ornament" />
          </div>
        </div>

        <div className="space-y-6">
          {events.map((event, i) => (
            <div
              key={event.title}
              className={`group bg-white rounded-2xl overflow-hidden border transition-all duration-500 hover:shadow-lg ${
                event.featured ? 'border-gold-300 ring-1 ring-gold-200' : 'border-gray-100'
              } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="flex flex-col lg:flex-row">
                {/* Date badge */}
                <div className={`lg:w-48 flex-shrink-0 p-6 flex flex-col items-center justify-center text-center ${
                  event.featured ? 'bg-gradient-to-br from-maroon-700 to-maroon-900' : 'bg-maroon-800'
                }`}>
                  <span className={`text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full mb-3 ${
                    event.featured ? 'bg-gold-400 text-maroon-900' : 'bg-white/10 text-white'
                  }`}>
                    {event.type}
                  </span>
                  <Calendar className="w-6 h-6 text-gold-400 mb-2" />
                  <span className="text-white font-display text-sm font-semibold">{event.date}</span>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 lg:p-8">
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-2 group-hover:text-maroon-700 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">{event.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} /> {event.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} /> {event.location}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex items-center p-6 lg:p-8">
                  <a
                    href="#contact"
                    className="flex items-center gap-2 px-6 py-3 bg-maroon-50 text-maroon-700 font-semibold rounded-xl hover:bg-maroon-100 transition-colors text-sm whitespace-nowrap"
                  >
                    Learn More
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
