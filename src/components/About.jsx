import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

import { SplineScene } from '@/components/ui/splite'
import { Card } from '@/components/ui/card'
import { Spotlight } from '@/components/ui/spotlight'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { useMediaQuery } from '@/hooks/use-media-query'

// ─── Data ─────────────────────────────────────────────────────────────────────

const STATS = [
  { value: '4+', label: 'Years exp.' },
  { value: '3', label: 'Companies' },
  { value: '25+', label: 'Components' },
  { value: '99.8%', label: 'Uptime' },
]

const STAT_VALUE = {
  fontWeight: 700,
  letterSpacing: '-0.04em',
  background: 'linear-gradient(135deg, #7c3aed, #6366f1)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  lineHeight: 1,
  marginBottom: '4px',
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const isMobile = useMediaQuery('(max-width: 768px)')
  const isTablet = useMediaQuery('(max-width: 1024px)')
  const [animKey, setAnimKey] = useState(0)

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#about') setAnimKey((k) => k + 1)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // padding was previously calculated but unused; removed to avoid lint warning

  return (
    <section
      id="about"
      ref={ref}
      className="portfolio-section"
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
    >
      {/* <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding }}> */}

      {/* Section label */}
      {/* <motion.div
          key={`label-${animKey}`}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '20px' }}
        >
          <span style={{
            fontSize: '0.7rem', letterSpacing: '0.3em',
            textTransform: 'uppercase', color: '#7c3aed', fontWeight: 500,
          }}>
            About
          </span>
        </motion.div> */}

      {/* Content card */}
      <motion.div
        key={`card-${animKey}`}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
      >
        <Card
          className={`w-full bg-white relative overflow-hidden flex ${isMobile ? 'flex-col' : 'flex-row'}`}
          style={{ minHeight: isMobile ? 'auto' : '520px', flex: 1 }}
        >
          <Spotlight size={500} />

          {/* Left: bio + stats + CTA */}
          <div
            style={{
              flex: isMobile ? 'none' : '0 0 42%',
              padding: isMobile ? '32px 24px 28px' : isTablet ? '40px 32px' : '64px 52px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              zIndex: 10,
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: isMobile ? 'clamp(2rem, 8vw, 2.8rem)' : 'clamp(2.5rem, 4vw, 4rem)',
                  fontWeight: 700,
                  color: '#0f0f1a',
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  margin: '0 0 20px',
                }}
              >
                <VerticalCutReveal
                  splitBy="characters"
                  staggerDuration={0.025}
                  staggerFrom="first"
                  autoStart={inView}
                  transition={{ type: 'spring', stiffness: 200, damping: 21 }}
                >
                  Front-End Developer
                </VerticalCutReveal>
                <br />
              </h1>

              <h2
                style={{
                  color: '#5a5a7a',
                  fontWeight: 300,
                  lineHeight: 1.4,
                  fontSize: isMobile ? 'clamp(0.9rem, 3.5vw, 1.1rem)' : 'clamp(1.8rem, 3vw, 3rem)',
                  margin: '0 0 8px',
                }}
              >
                4+ years of experience building scalable, accessible web apps using React.js and
                TypeScript. Currently exploring AI-assisted development to bring smarter workflows
                to frontend engineering.
              </h2>
            </div>

            <div style={{ marginTop: isMobile ? '28px' : 0 }}>
              {/* Stats */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: isMobile ? '16px' : '28px',
                  marginBottom: isMobile ? '24px' : '32px',
                  paddingTop: isMobile ? '24px' : '32px',
                }}
              >
                {STATS.map((s) => (
                  <div key={s.label}>
                    <div style={{ ...STAT_VALUE, fontSize: isMobile ? '1.5rem' : '2rem' }}>
                      {s.value}
                    </div>
                    <div
                      style={{
                        fontSize: '0.68rem',
                        color: '#8b8ba7',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <a
                href="#contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: isMobile ? '10px 20px' : '11px 24px',
                  background: 'transparent',
                  border: '1px solid rgba(124,58,237,0.5)',
                  borderRadius: '6px',
                  color: '#7c3aed',
                  fontSize: isMobile ? '0.72rem' : '0.78rem',
                  letterSpacing: '0.1em',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(124,58,237,0.1)'
                  e.currentTarget.style.borderColor = '#7c3aed'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.borderColor = 'rgba(124,58,237,0.5)'
                }}
              >
                Get in touch
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Spline 3D robot */}
          <div
            style={{
              flex: isMobile ? 'none' : 1,
              position: 'relative',
              overflow: 'hidden',
              height: isMobile ? '280px' : isTablet ? '320px' : 'auto',
              minHeight: isMobile ? '280px' : isTablet ? '320px' : 'auto',
            }}
          >
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </Card>
      </motion.div>

      {/* </div> */}
    </section>
  )
}
