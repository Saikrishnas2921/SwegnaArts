import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Legacy from './components/Legacy'
import Classes from './components/Classes'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Events from './components/Events'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-cream-50">
      <Navbar />
      <Hero />
      <About />
      <Legacy />
      <Classes />
      <Gallery />
      <Testimonials />
      <Events />
      <Contact />
      <Footer />
    </div>
  )
}
