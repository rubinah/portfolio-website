import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(SplitText, ScrollTrigger)

interface HorizontalScrollHeadingProps {
  text: string
}

export default function HorizontalScrollHeading({ text }: HorizontalScrollHeadingProps) {
  const wrapperRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!wrapperRef.current || !textRef.current) return

    const ctx = gsap.context(() => {
      const split = SplitText.create(textRef.current!, { type: 'chars, words' })

      const scrollTween = gsap.to(textRef.current, {
        xPercent: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          pin: true,
          end: '+=5000px',
          scrub: true,
        },
      })

      split.chars.forEach((char) => {
        gsap.from(char, {
          yPercent: 'random(-200, 200)',
          rotation: 'random(-20, 20)',
          ease: 'back.out(1.2)',
          scrollTrigger: {
            trigger: char,
            containerAnimation: scrollTween,
            start: 'left 100%',
            end: 'left 30%',
            scrub: 1,
          },
        })
      })
    }, wrapperRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="Horizontal" ref={wrapperRef}>
      <div className="container">
        <h3 className="Horizontal__text heading-xl" ref={textRef}>
          {text}
        </h3>
      </div>
    </section>
  )
}
