import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { TextPlugin } from 'gsap/TextPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(TextPlugin, ScrollTrigger)

const TEXT = 'My Toolkit & Tech Stack'

export default function TypewriterHeading() {
  const textRef = useRef(null)
  const cursorRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // cursor blinks only while text is still typing
      const cursorBlink = gsap.to(cursorRef.current, {
        opacity: 0,
        repeat: -1,
        yoyo: true,
        duration: 0.45,
        ease: 'none',
        paused: true,
      })

      gsap.to(textRef.current, {
        text: TEXT,
        ease: 'none',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 75%',
          end: 'top 25%',
          scrub: 1,
          onEnter: () => cursorBlink.play(),
          onLeave: () => cursorBlink.pause(),
          onEnterBack: () => cursorBlink.play(),
          onLeaveBack: () => cursorBlink.pause(),
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="Horizontal">
      <div
        style={{
          padding: '6vw 4vw 3vw',
          //background: '#0a0a0fd6',
          display: 'flex',
          alignItems: 'baseline',
        }}
      >
        <h3
          ref={textRef}
          style={{
            fontFamily: 'monospace',
            fontSize: 'clamp(2rem, 6vw, 8rem)',
            fontWeight: 600,
            color: '#fbfafd',
            margin: 0,
            whiteSpace: 'nowrap',
          }}
        />
        <span
          ref={cursorRef}
          style={{
            fontFamily: 'monospace',
            fontSize: 'clamp(2rem, 6vw, 8rem)',
            fontWeight: 600,
            color: '#fbfafd',
            marginLeft: '2px',
            lineHeight: 1,
          }}
        >
          |
        </span>
      </div>
    </section>
  )
}
