import { useCallback, useEffect, useRef, useState } from 'react'

import About from './components/About'
import { TextRevealByWord } from '@/components/ui/text-reveal'
import TextMarquee from '@/components/ui/text-marque'
import Experience from './components/Experience'
import TypewriterHeading from './components/TypewriterHeading'
import Projects from './components/Projects'
import Footer from './components/Footer'
import { TextScramble } from '@/components/ui/text-scrammble'
import Skills from './components/Skills'
import ScrollHero from '@/components/ui/ethereal'
import Preloader from '@/components/ui/preloader'
import Nav from './components/Nav'
import HorizontalScrollHeading from './components/HorizontalScrollHeading'

// ─── Hero section data ────────────────────────────────────────────────────────

const HERO_SECTIONS = [
  {
    id: 'hero',
    headline: 'Rubina',
    subheadline: 'Front-End Developer',
    body: 'Building scalable, accessible, high-performance web applications. 4+ years in React.JS, TypeScript & digital health.',
  },
  {
    id: 'hero',
    headline: 'Work',
    subheadline: 'Health · FinTech · SaaS',
    body: 'Production-grade platforms — EMR dashboards, telemedicine modules, real-time financial feeds.',
  },
  {
    id: 'hero',
    headline: 'Skills',
    subheadline: 'React · TypeScript · FHIR',
    body: 'Component-driven architecture, WCAG 2.1 AA accessibility, CI/CD pipelines, and AI-native workflows.',
  },
]

const HERO_PALETTE = {
  primary: '#7c3aed',
  secondary: '#6366f1',
  tertiary: '#ec4899',
  accent: '#a78bfa',
  dark: '#0a0a0f',
}

// ─── Scroll-triggered scramble banner ────────────────────────────────────────

function ScrollScramble() {
  const ref = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true)
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative', zIndex: 20, padding: '8vw 4vw' }}>
      <TextScramble
        phrases={[
          "Let's build something great.",
          'Available for new opportunities.',
          'Front-End Developer · React · TypeScript',
          "Let's build something together.",
        ]}
        pauseMs={800}
        autoStart={active}
        loop={false}
        textClass="heading-xl text-white"
        dudClass="text-purple-400/50"
      />
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const handlePreloaderComplete = useCallback(() => setLoaded(true), [])

  return (
    <div style={{ background: '#0a0a0f' }}>
      <Nav />

      {/* Multilingual preloader — cycles Hello in 8 languages then slides away */}
      {!loaded && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Cinematic 3D sphere hero — canvas hides automatically after 400vh */}
      <ScrollHero
        sections={HERO_SECTIONS}
        colorPalette={HERO_PALETTE}
        //logo="RH"
        menuItems={[]}
        appLoaded={loaded}
      />

      {/* Opaque portfolio sections */}
      <div style={{ position: 'relative', zIndex: 20 }}>
        <TextMarquee
          text="⦁ Person behind the Code"
          baseVelocity={-3}
          delay={300}
          className="heading-xl"
        />
        <About />
      </div>

      {/* Skills — interactive 3D keyboard */}
      <div style={{ position: 'relative', zIndex: 20, background: 'transparent' }}>
        <TypewriterHeading />
        <Skills />
      </div>

      <div style={{ position: 'relative', zIndex: 20 }}>
        <TextRevealByWord text="Where I've Worked" />
        <Experience />
      </div>

      <div style={{ position: 'relative', zIndex: 20 }}>
        <HorizontalScrollHeading text="Things I've Built & Work" />
        <Projects />
      </div>

      <div style={{ position: 'relative', zIndex: 20 }}>
        <ScrollScramble />
        <Footer />
      </div>
    </div>
  )
}
