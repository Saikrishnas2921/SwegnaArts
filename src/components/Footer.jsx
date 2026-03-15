import { Heart } from 'lucide-react'

const footerLinks = {
  'Quick Links': [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Classes', href: '#classes' },
    { name: 'Events', href: '#events' },
    { name: 'Contact', href: '#contact' },
  ],
  'Classes': [
    { name: 'Beginner', href: '#classes' },
    { name: 'Intermediate', href: '#classes' },
    { name: 'Advanced', href: '#classes' },
    { name: 'Workshops', href: '#classes' },
  ],
  'Connect': [
    { name: 'Instagram', href: '#' },
    { name: 'Facebook', href: '#' },
    { name: 'YouTube', href: '#' },
    { name: 'Email Us', href: 'mailto:info@swegnaarts.com' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-maroon-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold-400 flex items-center justify-center font-display text-maroon-900 text-xl font-bold">
                S
              </div>
              <div>
                <span className="font-display text-xl font-bold text-gold-300">SweGna</span>
                <span className="font-display text-xl font-light text-white ml-1">Arts</span>
              </div>
            </div>
            <p className="text-cream-200/50 text-sm leading-relaxed max-w-sm mb-6">
              Enriching the souls with divine arts. A premier Kuchipudi dance academy dedicated to
              preserving and sharing the beauty of this ancient classical dance form.
            </p>
            <p className="font-display text-gold-400/60 italic text-sm">
              "Where freedom and memory unite"
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-gold-300 mb-4 text-sm tracking-wider uppercase">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-cream-200/50 hover:text-gold-400 text-sm transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream-200/40 text-sm">
            &copy; {new Date().getFullYear()} SweGna Arts. All rights reserved.
          </p>
          <p className="text-cream-200/40 text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-red-400 fill-red-400" /> for the love of Kuchipudi
          </p>
        </div>
      </div>
    </footer>
  )
}
