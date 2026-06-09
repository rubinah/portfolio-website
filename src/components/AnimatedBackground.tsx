import React, { Suspense, useEffect, useRef, useState } from 'react'
import { Application, SplineEvent } from '@splinetool/runtime'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
const Spline = React.lazy(() => import('@splinetool/react-spline'))
import { Skill, SkillNames, SKILLS } from '@/data/constants'
import { useMediaQuery } from '@/hooks/use-media-query'
import { Section, getKeyboardState } from './animated-background-config'

gsap.registerPlugin(ScrollTrigger)

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

// ─── Sound system ─────────────────────────────────────────────────────────────
const useSounds = () => {
  const audioCtxRef = useRef<AudioContext | null>(null)
  const pressRef = useRef<AudioBuffer | null>(null)
  const releaseRef = useRef<AudioBuffer | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const AC = window.AudioContext || (window as any).webkitAudioContext
        if (!AC) return
        const ctx = new AC()
        audioCtxRef.current = ctx
        const tryLoad = async (url: string): Promise<AudioBuffer | null> => {
          try {
            const res = await fetch(url)
            if (!res.ok) return null
            return ctx.decodeAudioData(await res.arrayBuffer())
          } catch {
            return null
          }
        }
        pressRef.current = await tryLoad('/assets/keycap-sounds/press.mp3')
        releaseRef.current = await tryLoad('/assets/keycap-sounds/release.mp3')
      } catch {}
    }
    load()
    return () => {
      audioCtxRef.current?.close()
    }
  }, [])

  const playBuffer = (buf: AudioBuffer | null) => {
    try {
      const ctx = audioCtxRef.current
      if (!ctx || !buf) return
      if (ctx.state === 'suspended') ctx.resume()
      const src = ctx.createBufferSource()
      src.buffer = buf
      src.detune.value = Math.random() * 200 - 100
      const gain = ctx.createGain()
      gain.gain.value = 0.4
      src.connect(gain)
      gain.connect(ctx.destination)
      src.start(0)
    } catch {}
  }

  return {
    playPressSound: () => playBuffer(pressRef.current),
    playReleaseSound: () => playBuffer(releaseRef.current),
  }
}
// ──────────────────────────────────────────────────────────────────────────────

const HINT_TEXT = 'Hover / Click on a Key'

const AnimatedBackground = () => {
  const splineContainer = useRef<HTMLDivElement>(null)
  const [splineApp, setSplineApp] = useState<Application>()
  const selectedSkillRef = useRef<Skill | null>(null)
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const [activeSection, setActiveSection] = useState<Section>('skills')
  const isMobile = useMediaQuery('(max-width: 767px)')
  const bongoAnimationRef = useRef<{ start: () => void; stop: () => void }>(null)
  const keycapAnimationsRef = useRef<{ start: () => void; stop: () => void }>(null)
  const [keyboardRevealed, setKeyboardRevealed] = useState(false)
  const { playPressSound, playReleaseSound } = useSounds()

  // ── Hover interaction ──────────────────────────────────────────────────────
  const handleMouseHover = (e: SplineEvent) => {
    if (!splineApp || selectedSkillRef.current?.name === e.target.name) return

    if (e.target.name === 'body' || e.target.name === 'platform') {
      if (selectedSkillRef.current) playReleaseSound()
      setSelectedSkill(null)
      selectedSkillRef.current = null
      splineApp.setVariable('heading', HINT_TEXT)
      splineApp.setVariable('desc', '')
    } else {
      const skill = SKILLS[e.target.name as SkillNames]
      if (skill && selectedSkillRef.current?.name !== skill.name) {
        if (selectedSkillRef.current) playReleaseSound()
        playPressSound()
        setSelectedSkill(skill)
        selectedSkillRef.current = skill
        splineApp.setVariable('heading', skill.label)
        splineApp.setVariable('desc', skill.shortDescription)
      }
    }
  }

  // ── Physical key press interaction ─────────────────────────────────────────
  const handleSplineInteractions = () => {
    if (!splineApp) return

    const isInputFocused = () => {
      const el = document.activeElement
      return (
        el &&
        (el.tagName === 'INPUT' ||
          el.tagName === 'TEXTAREA' ||
          (el as HTMLElement).isContentEditable)
      )
    }

    splineApp.addEventListener('keyUp', () => {
      if (!splineApp || isInputFocused()) return
      playReleaseSound()
      splineApp.setVariable('heading', HINT_TEXT)
      splineApp.setVariable('desc', '')
    })

    splineApp.addEventListener('keyDown', (e) => {
      if (!splineApp || isInputFocused()) return
      const skill = SKILLS[e.target.name as SkillNames]
      if (skill) {
        playPressSound()
        setSelectedSkill(skill)
        selectedSkillRef.current = skill
        splineApp.setVariable('heading', skill.label)
        splineApp.setVariable('desc', skill.shortDescription)
      }
    })

    splineApp.addEventListener('mouseHover', handleMouseHover)
  }

  // ── Scroll-based keyboard transform ───────────────────────────────────────
  const createSectionTimeline = (
    triggerId: string,
    targetSection: Section,
    prevSection: Section,
    start = 'top 50%',
    end = 'bottom bottom'
  ) => {
    if (!splineApp) return
    const kbd = splineApp.findObjectByName('keyboard')
    if (!kbd) return

    gsap.timeline({
      scrollTrigger: {
        trigger: triggerId,
        start,
        end,
        scrub: true,
        onEnter: () => {
          setActiveSection(targetSection)
          const state = getKeyboardState({ section: targetSection, isMobile })
          gsap.to(kbd.scale, { ...state.scale, duration: 1 })
          gsap.to(kbd.position, { ...state.position, duration: 1 })
          gsap.to(kbd.rotation, { ...state.rotation, duration: 1 })
        },
        onLeaveBack: () => {
          setActiveSection(prevSection)
          const state = getKeyboardState({ section: prevSection, isMobile })
          gsap.to(kbd.scale, { ...state.scale, duration: 1 })
          gsap.to(kbd.position, { ...state.position, duration: 1 })
          gsap.to(kbd.rotation, { ...state.rotation, duration: 1 })
        },
      },
    })
  }

  const setupScrollAnimations = () => {
    if (!splineApp || !splineContainer.current) return
    const kbd = splineApp.findObjectByName('keyboard')
    if (!kbd) return
    const heroState = getKeyboardState({ section: 'skills', isMobile })
    gsap.set(kbd.scale, heroState.scale)
    gsap.set(kbd.position, heroState.position)
    createSectionTimeline('#skills', 'skills', 'skills', 'top 70%')
  }

  // ── Bongo cat animation (projects section) ─────────────────────────────────
  const getBongoAnimation = () => {
    const framesParent = splineApp?.findObjectByName('bongo-cat')
    const frame1 = splineApp?.findObjectByName('frame-1')
    const frame2 = splineApp?.findObjectByName('frame-2')
    if (!frame1 || !frame2 || !framesParent) return { start: () => {}, stop: () => {} }
    let interval: ReturnType<typeof setInterval>
    return {
      start: () => {
        let i = 0
        framesParent.visible = true
        interval = setInterval(() => {
          frame1.visible = !!(i % 2)
          frame2.visible = !(i % 2)
          i++
        }, 100)
      },
      stop: () => {
        clearInterval(interval)
        if (framesParent) framesParent.visible = false
        if (frame1) frame1.visible = false
        if (frame2) frame2.visible = false
      },
    }
  }

  // ── Keycap explosion animation (contact section) ───────────────────────────
  // const getKeycapsAnimation = () => {
  //   if (!splineApp) return { start: () => {}, stop: () => {} };
  //   let tweens: gsap.core.Tween[] = [];
  //   const kill = () => tweens.forEach((t) => t.kill());
  //   return {
  //     start: () => {
  //       kill();
  //       Object.values(SKILLS).sort(() => Math.random() - 0.5).forEach((skill, idx) => {
  //         const keycap = splineApp.findObjectByName(skill.name);
  //         if (!keycap) return;
  //         tweens.push(gsap.to(keycap.position, {
  //           y: Math.random() * 200 + 200,
  //           duration: Math.random() * 2 + 2,
  //           delay: idx * 0.6,
  //           repeat: -1, yoyo: true, yoyoEase: "none",
  //           ease: "elastic.out(1,0.3)",
  //         }));
  //       });
  //     },
  //     stop: () => {
  //       kill();
  //       Object.values(SKILLS).forEach((skill) => {
  //         const keycap = splineApp.findObjectByName(skill.name);
  //         if (!keycap) return;
  //         tweens.push(gsap.to(keycap.position, { y: 0, duration: 4, repeat: 1, ease: "elastic.out(1,0.7)" }));
  //       });
  //       setTimeout(kill, 1000);
  //     },
  //   };
  // };

  // ── Initial keyboard entrance animation ────────────────────────────────────
  const updateKeyboardTransform = async () => {
    if (!splineApp) return
    const kbd = splineApp.findObjectByName('keyboard')
    if (!kbd) return

    kbd.visible = false
    await sleep(400)
    kbd.visible = true
    setKeyboardRevealed(true)

    const currentState = getKeyboardState({ section: activeSection, isMobile })
    gsap.fromTo(
      kbd.scale,
      { x: 0.01, y: 0.01, z: 0.01 },
      { ...currentState.scale, duration: 1.5, ease: 'elastic.out(1, 0.6)' }
    )

    const allObjects = splineApp.getAllObjects()
    const keycaps = allObjects.filter((obj) => obj.name === 'keycap')
    await sleep(900)

    if (isMobile) {
      allObjects
        .filter((obj) => obj.name === 'keycap-mobile')
        .forEach((kc) => {
          kc.visible = true
        })
    } else {
      allObjects
        .filter((obj) => obj.name === 'keycap-desktop')
        .forEach(async (kc, idx) => {
          await sleep(idx * 70)
          kc.visible = true
        })
    }

    keycaps.forEach(async (kc, idx) => {
      kc.visible = false
      await sleep(idx * 70)
      kc.visible = true
      gsap.fromTo(kc.position, { y: 200 }, { y: 50, duration: 0.5, delay: 0.1, ease: 'bounce.out' })
    })
  }

  // ── Effects ────────────────────────────────────────────────────────────────

  useEffect(() => {
    if (!splineApp) return
    handleSplineInteractions()
    setupScrollAnimations()
    bongoAnimationRef.current = getBongoAnimation()
    //keycapAnimationsRef.current = getKeycapsAnimation();
    return () => {
      bongoAnimationRef.current?.stop()
      keycapAnimationsRef.current?.stop()
    }
  }, [splineApp, isMobile])

  useEffect(() => {
    if (!selectedSkill || !splineApp) return
    splineApp.setVariable('heading', selectedSkill.label)
    splineApp.setVariable('desc', selectedSkill.shortDescription)
  }, [selectedSkill, splineApp])

  useEffect(() => {
    if (!splineApp) return
    const kbd = splineApp.findObjectByName('keyboard')
    let rotateKbd: gsap.core.Tween | undefined
    let teardownKbd: gsap.core.Tween | undefined

    if (kbd) {
      rotateKbd = gsap.to(kbd.rotation, {
        y: Math.PI * 2 + kbd.rotation.y,
        duration: 10,
        repeat: -1,
        yoyo: true,
        yoyoEase: true,
        ease: 'back.inOut',
        delay: 2.5,
        paused: true,
      })
      teardownKbd = gsap.fromTo(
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
    }

    const manage = async () => {
      if (activeSection !== 'skills') {
        splineApp.setVariable('heading', '')
        splineApp.setVariable('desc', '')
      } else {
        splineApp.setVariable('heading', HINT_TEXT)
        splineApp.setVariable('desc', '')
      }
      if (activeSection === 'skills') {
        rotateKbd?.restart()
        teardownKbd?.pause()
      } else {
        rotateKbd?.pause()
        teardownKbd?.pause()
      }
      // if (activeSection === "contact") {
      //   await sleep(600);
      //   teardownKbd?.restart();
      //   keycapAnimationsRef.current?.start();
      //}
      // else {
      //   await sleep(600);
      //   teardownKbd?.pause();
      //   keycapAnimationsRef.current?.stop();
      // }
    }

    manage()
    return () => {
      rotateKbd?.kill()
      teardownKbd?.kill()
    }
  }, [activeSection, splineApp])

  useEffect(() => {
    if (!splineApp || keyboardRevealed) return
    updateKeyboardTransform()
  }, [splineApp])

  return (
    <Suspense fallback={null}>
      <Spline
        className="w-full h-full fixed top-0 left-0 pointer-events-auto"
        ref={splineContainer}
        onLoad={(app: Application) => setSplineApp(app)}
        scene="/assets/skills-keyboard.spline"
      />
    </Suspense>
  )
}

export default AnimatedBackground
