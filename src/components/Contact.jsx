import { useEffect, useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Youtube } from 'lucide-react'

export default function Contact() {
  const [visible, setVisible] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '', level: 'beginner' })
  const [submitted, setSubmitted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold-600 font-medium tracking-[0.2em] uppercase text-sm">Get in Touch</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-maroon-800 mt-3 mb-4">
            Begin Your Journey
          </h2>
          <div className="flex justify-center">
            <span className="ornament" />
          </div>
          <p className="mt-6 text-gray-500 max-w-2xl mx-auto text-lg">
            Ready to explore the world of Kuchipudi? Reach out to us and take the first step
            towards enriching your soul with divine arts.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className={`lg:col-span-2 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="bg-gradient-to-br from-maroon-800 to-maroon-900 rounded-2xl p-8 text-white h-full">
              <h3 className="font-display text-2xl font-bold text-gold-300 mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                <a href="mailto:info@swegnaarts.com" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-400/20 transition-colors">
                    <Mail size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <div className="text-sm text-cream-200/60 mb-0.5">Email</div>
                    <div className="text-cream-100 group-hover:text-gold-300 transition-colors">info@swegnaarts.com</div>
                  </div>
                </a>

                <a href="tel:+1234567890" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-400/20 transition-colors">
                    <Phone size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <div className="text-sm text-cream-200/60 mb-0.5">Phone</div>
                    <div className="text-cream-100 group-hover:text-gold-300 transition-colors">+1 (234) 567-890</div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <div className="text-sm text-cream-200/60 mb-0.5">Location</div>
                    <div className="text-cream-100">SweGna Arts Studio</div>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="mt-10 pt-8 border-t border-white/10">
                <div className="text-sm text-cream-200/60 mb-4">Follow Us</div>
                <div className="flex gap-3">
                  {[Instagram, Facebook, Youtube].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-gold-400/20 text-cream-200 hover:text-gold-400 transition-all"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Decorative */}
              <div className="mt-10 text-center">
                <span className="text-6xl opacity-20">🪷</span>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            {submitted ? (
              <div className="h-full flex items-center justify-center bg-cream-50 rounded-2xl p-12 text-center">
                <div>
                  <span className="text-6xl mb-6 block">🙏</span>
                  <h3 className="font-display text-2xl font-bold text-maroon-800 mb-3">Thank You!</h3>
                  <p className="text-gray-500 max-w-md">
                    We've received your message. Our team will get back to you shortly to discuss
                    how you can begin your Kuchipudi journey at SweGna Arts.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', message: '', level: 'beginner' }) }}
                    className="mt-6 text-maroon-600 font-medium hover:text-maroon-700 underline"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maroon-400 focus:border-maroon-400 outline-none transition-all bg-cream-50"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maroon-400 focus:border-maroon-400 outline-none transition-all bg-cream-50"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maroon-400 focus:border-maroon-400 outline-none transition-all bg-cream-50"
                      placeholder="(optional)"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Experience Level</label>
                    <select
                      value={formData.level}
                      onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maroon-400 focus:border-maroon-400 outline-none transition-all bg-cream-50"
                    >
                      <option value="beginner">Beginner - No Experience</option>
                      <option value="some">Some Dance Experience</option>
                      <option value="intermediate">Intermediate Kuchipudi</option>
                      <option value="advanced">Advanced Kuchipudi</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                  <textarea
                    rows="5"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maroon-400 focus:border-maroon-400 outline-none transition-all bg-cream-50 resize-none"
                    placeholder="Tell us about your interest in Kuchipudi, any questions you have, or the class you'd like to join..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-maroon-700 hover:bg-maroon-800 text-white font-bold rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-maroon-700/25"
                >
                  <Send size={18} />
                  Send Message
                </button>

                <p className="text-center text-sm text-gray-400">
                  We welcome students of all ages and backgrounds. Classes available mornings, afternoons & evenings.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
