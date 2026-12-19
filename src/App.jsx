
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import MobileContactBar from './components/MobileContactBar'

import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

function App() {
  return (
    <main className="min-h-screen bg-[#F7F8FA]">
      <Navbar />

      <Hero />
      <About />
      <Services />
      <Projects />
      <Contact />

      <Footer />

      <MobileContactBar />
    </main>
  )
}

export default App
