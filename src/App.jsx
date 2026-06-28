import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import LoadingScreen from './components/LoadingScreen'

export default function App() {
  const [isDark, setIsDark] = useState(true)
  const [loading, setLoading] = useState(true)

  // Apply dark/light class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  // Loading screen
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600)
    return () => clearTimeout(t)
  }, [])

  // Scroll progress bar
  useEffect(() => {
    const bar = document.createElement('div')
    bar.id = 'scroll-progress'
    document.body.appendChild(bar)

    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.body.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      bar.style.width = `${pct}%`
    }
    window.addEventListener('scroll', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.body.removeChild(bar)
    }
  }, [])

  if (loading) return <LoadingScreen />

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#0a0a0f] text-white">
        <Navbar isDark={isDark} setIsDark={setIsDark} />
        <main>
          <section id="home"><Hero /></section>
          <section id="about"><About /></section>
          <section id="skills"><Skills /></section>
          <section id="projects"><Projects /></section>
          <section id="certifications"><Certifications /></section>
          <section id="education"><Education /></section>
          <section id="contact"><Contact /></section>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </div>
  )
}
