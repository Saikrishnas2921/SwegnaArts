import { useEffect, useRef, useState } from 'react'
import { Clock, Users, Sparkles, GraduationCap, Calendar, ArrowRight } from 'lucide-react'

const classes = [
  {
    level: 'Beginner',
    tagline: 'Start Your Journey',
    icon: Sparkles,
    color: 'from-emerald-500 to-teal-600',
    accent: 'text-emerald-600',
    bgAccent: 'bg-emerald-50',
    borderAccent: 'border-emerald-200',
    description: 'Introduction to Kuchipudi covering fundamental steps, hand gestures (mudras), basic rhythms, and simple dance sequences.',
    features: ['Fundamental adavus (steps)', 'Hand gestures & mudras', 'Basic rhythmic patterns', 'Simple dance compositions'],
    schedule: 'Mon, Wed, Fri',
    duration: '1 hour',
    suitable: 'Ages 5+ | No experience needed',
  },
  {
    level: 'Intermediate',
    tagline: 'Deepen Your Art',
    icon: GraduationCap,
    color: 'from-blue-500 to-indigo-600',
    accent: 'text-blue-600',
    bgAccent: 'bg-blue-50',
    borderAccent: 'border-blue-200',
    description: 'Advanced steps, intricate rhythms, and expressive techniques (abhinaya) to convey emotions and stories through dance.',
    features: ['Complex jathis & korvais', 'Expressive abhinaya', 'Classical items & varnas', 'Performance preparation'],
    schedule: 'Tue, Thu, Sat',
    duration: '1.5 hours',
    suitable: '1-3 years experience',
  },
  {
    level: 'Advanced',
    tagline: 'Master the Art',
    icon: Award,
    color: 'from-gold-500 to-saffron-600',
    accent: 'text-gold-700',
    bgAccent: 'bg-gold-50',
    borderAccent: 'border-gold-200',
    description: 'Refine technique and performance skills with advanced choreography, in-depth practice, and stage performance mastery.',
    features: ['Advanced choreography', 'Solo & group performances', 'Arangetram preparation', 'Teaching methodology'],
    schedule: 'Flexible',
    duration: '2 hours',
    suitable: '3+ years experience',
  },
]

function Award(props) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  )
}

export default function Classes() {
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
    <section id="classes" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold-600 font-medium tracking-[0.2em] uppercase text-sm">Training</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-maroon-800 mt-3 mb-4">
            Our Classes
          </h2>
          <div className="flex justify-center">
            <span className="ornament" />
          </div>
          <p className="mt-6 text-gray-500 max-w-2xl mx-auto text-lg">
            Comprehensive Kuchipudi training for all skill levels, blending traditional techniques
            with creative expression.
          </p>
        </div>

        {/* Class cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {classes.map((cls, i) => (
            <div
              key={cls.level}
              className={`group relative bg-white rounded-2xl border ${cls.borderAccent} overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Top gradient bar */}
              <div className={`h-2 bg-gradient-to-r ${cls.color}`} />

              <div className="p-8">
                {/* Icon & level */}
                <div className={`w-14 h-14 rounded-xl ${cls.bgAccent} flex items-center justify-center mb-5`}>
                  <cls.icon className={`w-7 h-7 ${cls.accent}`} />
                </div>

                <span className={`text-sm font-semibold ${cls.accent} tracking-wider uppercase`}>
                  {cls.tagline}
                </span>
                <h3 className="font-display text-2xl font-bold text-gray-900 mt-1 mb-3">
                  {cls.level}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {cls.description}
                </p>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {cls.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className={`mt-1 w-1.5 h-1.5 rounded-full ${cls.bgAccent} ring-2 ring-current ${cls.accent} flex-shrink-0`} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Meta */}
                <div className="border-t border-gray-100 pt-5 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Calendar size={14} />
                    <span>{cls.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Clock size={14} />
                    <span>{cls.duration} per session</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Users size={14} />
                    <span>{cls.suitable}</span>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-xl ${cls.bgAccent} ${cls.accent} font-semibold text-sm hover:shadow-md transition-all group-hover:gap-3`}
                >
                  Join This Class
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Workshops banner */}
        <div className={`mt-16 bg-gradient-to-r from-maroon-800 to-maroon-900 rounded-2xl p-8 sm:p-12 text-center transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
            Special Workshops & Guest Lectures
          </h3>
          <p className="text-cream-200/70 max-w-2xl mx-auto mb-6">
            Learn from renowned Kuchipudi artists and gurus through our thematic workshops exploring
            mythological stories, traditional dance dramas, and contemporary adaptations.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gold-500 hover:bg-gold-400 text-maroon-900 font-bold rounded-full transition-all hover:shadow-lg"
          >
            Inquire About Workshops
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
