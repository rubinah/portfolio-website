import React, { Suspense, useEffect, useRef, useState } from 'react'
import { Application, SPEObject, SplineEvent } from '@splinetool/runtime'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
const Spline = React.lazy(() => import('@splinetool/react-spline'))
import { Skill, SkillNames, SKILLS } from '@/data/constants'
import { sleep } from '@/lib/utils'
import { useMediaQuery } from '@/hooks/use-media-query'

gsap.registerPlugin(ScrollTrigger)

const KEYBOARD_STATE = {
  desktop: {
    scale: { x: 0.4, y: 0.4, z: 0.4 },
    position: { x: 0, y: -40, z: 0 },
    rotation: { x: 0, y: Math.PI / 12, z: 0 },
  },
  mobile: {
    scale: { x: 0.2, y: 0.2, z: 0.2 },
    position: { x: 0, y: -40, z: 0 },
    rotation: { x: 0, y: Math.PI / 6, z: 0 },
  },
}

export default function Skills() {
  const isMobile = useMediaQuery('(max-width: 768px)')
  const splineContainer = useRef<HTMLDivElement>(null)
  const [splineApp, setSplineApp] = useState<Application>()
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const [keyboardRevealed, setKeyboardRevealed] = useState(false)
  const [keycapAnimations, setKeycapAnimations] = useState<{
    start: () => void
    stop: () => void
  }>()

  const keyboardState = () => KEYBOARD_STATE[isMobile ? 'mobile' : 'desktop']

  const handleMouseHover = (e: SplineEvent) => {
    if (!splineApp || selectedSkill?.name === e.target.name) return
    if (e.target.name === 'body' || e.target.name === 'platform') {
      setSelectedSkill(null)
      if (splineApp.getVariable('heading') && splineApp.getVariable('desc')) {
        splineApp.setVariable('heading', '')
        splineApp.setVariable('desc', '')
      }
    } else {
      const skill = SKILLS[e.target.name as SkillNames]
      if (skill) setSelectedSkill(skill)
    }
  }

  useEffect(() => {
    if (!selectedSkill || !splineApp) return
    splineApp.setVariable('heading', selectedSkill.label)
    splineApp.setVariable('desc', selectedSkill.shortDescription)
  }, [selectedSkill])

  // Set dark-mode text objects visible (site is always dark)
  useEffect(() => {
    if (!splineApp) return
    const textDesktopDark = splineApp.findObjectByName('text-desktop-dark')
    const textDesktopLight = splineApp.findObjectByName('text-desktop')
    const textMobileDark = splineApp.findObjectByName('text-mobile-dark')
    const textMobileLight = splineApp.findObjectByName('text-mobile')
    if (!textDesktopDark || !textDesktopLight || !textMobileDark || !textMobileLight) return
    if (isMobile) {
      textDesktopDark.visible = false
      textDesktopLight.visible = false
      textMobileDark.visible = false
      textMobileLight.visible = true
    } else {
      textDesktopDark.visible = false
      textDesktopLight.visible = true
      textMobileDark.visible = false
      textMobileLight.visible = false
    }
  }, [splineApp, isMobile])

  useEffect(() => {
    handleSplineInteractions()
    handleGsapAnimations()
    setKeycapAnimations(getKeycapsAnimation())
  }, [splineApp])

  useEffect(() => {
    let teardownKeyboard: gsap.core.Tween
    ;(async () => {
      if (!splineApp) return
      const kbd: SPEObject | undefined = splineApp.findObjectByName('keyboard')
      if (!kbd) return
      teardownKeyboard = gsap.fromTo(
        kbd.rotation,
        { y: 0, x: -Math.PI, z: 0 },
        {
          y: -Math.PI / 2,
          duration: 5,
          repeat: -1,
          yoyo: true,
          yoyoEase: true,
          delay: 2.5,
          immediateRender: false,
          paused: true,
        }
      )
    })()
    return () => {
      if (teardownKeyboard) teardownKeyboard.kill()
    }
  }, [splineApp])

  useEffect(() => {
    if (!splineApp || keyboardRevealed) return
    revealKeyCaps()
  }, [splineApp])

  const revealKeyCaps = async () => {
    if (!splineApp) return
    const kbd = splineApp.findObjectByName('keyboard')
    if (!kbd) return
    kbd.visible = false
    await sleep(400)
    kbd.visible = true
    setKeyboardRevealed(true)
    const state = keyboardState()
    gsap.fromTo(
      kbd.scale,
      { x: 0.01, y: 0.01, z: 0.01 },
      {
        x: state.scale.x,
        y: state.scale.y,
        z: state.scale.z,
        duration: 1.5,
        ease: 'elastic.out(1, 0.6)',
      }
    )

    const allObjects = splineApp.getAllObjects()
    const keycaps = allObjects.filter((obj) => obj.name === 'keycap')
    await sleep(900)
    if (isMobile) {
      allObjects
        .filter((obj) => obj.name === 'keycap-mobile')
        .forEach((k) => {
          k.visible = true
        })
    } else {
      allObjects
        .filter((obj) => obj.name === 'keycap-desktop')
        .forEach(async (keycap, idx) => {
          await sleep(idx * 70)
          keycap.visible = true
        })
    }
    keycaps.forEach(async (keycap, idx) => {
      keycap.visible = false
      await sleep(idx * 70)
      keycap.visible = true
      gsap.fromTo(
        keycap.position,
        { y: 200 },
        { y: 50, duration: 0.5, delay: 0.1, ease: 'bounce.out' }
      )
    })
  }

  const handleSplineInteractions = () => {
    if (!splineApp) return
    splineApp.addEventListener('keyUp', () => {
      splineApp.setVariable('heading', '')
      splineApp.setVariable('desc', '')
    })
    splineApp.addEventListener('keyDown', (e: SplineEvent) => {
      const skill = SKILLS[e.target.name as SkillNames]
      if (skill) {
        setSelectedSkill(skill)
        splineApp.setVariable('heading', skill.label)
        splineApp.setVariable('desc', skill.shortDescription)
      }
    })
    splineApp.addEventListener('mouseHover', handleMouseHover)
  }

  const handleGsapAnimations = () => {
    if (!splineApp) return
    const kbd: SPEObject | undefined = splineApp.findObjectByName('keyboard')
    if (!kbd || !splineContainer.current) return
    const state = keyboardState()
    gsap.set(kbd.scale, { ...state.scale })
    gsap.set(kbd.position, { ...state.position })
    gsap.timeline({
      scrollTrigger: {
        trigger: '#skills',
        start: 'top 50%',
        end: 'bottom bottom',
        scrub: true,
        onEnter: () => {
          gsap.to(kbd.scale, { ...state.scale, duration: 1 })
          gsap.to(kbd.position, { ...state.position, duration: 1 })
          gsap.to(kbd.rotation, { ...state.rotation, duration: 1 })
        },
      },
    })
  }

  const getKeycapsAnimation = () => {
    if (!splineApp) return { start: () => {}, stop: () => {} }
    let tweens: gsap.core.Tween[] = []
    const removePrevTweens = () => {
      tweens.forEach((t) => t.kill())
    }
    const start = () => {
      removePrevTweens()
      Object.values(SKILLS)
        .sort(() => Math.random() - 0.5)
        .forEach((skill, idx) => {
          const keycap = splineApp.findObjectByName(skill.name)
          if (!keycap) return
          tweens.push(
            gsap.to(keycap.position, {
              y: Math.random() * 200 + 200,
              duration: Math.random() * 2 + 2,
              delay: idx * 0.6,
              repeat: -1,
              yoyo: true,
              yoyoEase: 'none',
              ease: 'elastic.out(1,0.3)',
            })
          )
        })
    }
    const stop = () => {
      removePrevTweens()
      Object.values(SKILLS).forEach((skill) => {
        const keycap = splineApp.findObjectByName(skill.name)
        if (!keycap) return
        tweens.push(
          gsap.to(keycap.position, { y: 0, duration: 4, repeat: 1, ease: 'elastic.out(1,0.8)' })
        )
      })
      setTimeout(removePrevTweens, 1000)
    }
    return { start, stop }
  }

  return (
    <section
      id="skills"
      style={{
        position: 'relative',
        width: '100%',
        height: '100svh',
        minHeight: '500px',
        background: 'transparent',
      }}
    >
      <Suspense
        fallback={
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: 'rgba(255,255,255,0.3)',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            Loading keyboard…
          </div>
        }
      >
        <Spline
          ref={splineContainer}
          onLoad={(app: Application) => {
            setSplineApp(app)
          }}
          scene="/assets/skills-keyboard.spline"
          style={{ width: '100%', height: '100%' }}
        />
      </Suspense>

      {/* Hint — fades out once a key is active */}
      <p
        style={{
          position: 'absolute',
          bottom: 'clamp(1.5rem, 4vw, 2.5rem)',
          left: '50%',
          transform: 'translateX(-50%)',
          margin: 0,
          fontSize: '0.7rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.35)',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
          opacity: selectedSkill ? 0 : 1,
          transition: 'opacity 0.4s ease',
          fontFamily: "'Montserrat', system-ui, sans-serif",
        }}
      >
        {isMobile ? 'Tap a Key' : 'Hover / Click on a Key'}
      </p>
    </section>
  )
}
