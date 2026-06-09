import { useEffect, useRef, useState } from 'react'
import { Home, User, Keyboard, Briefcase, FolderOpen, Mail } from 'lucide-react'
import { ExpandableTabs } from '@/components/ui/expandable-tabs'

const NAV_TABS = [
  { title: 'Home', icon: Home, id: null },
  { title: 'About', icon: User, id: 'about' },
  { title: 'Skills', icon: Keyboard, id: 'skills' },
  { title: 'Experience', icon: Briefcase, id: 'experience' },
  { title: 'Projects', icon: FolderOpen, id: 'projects' },
  { title: 'Contact', icon: Mail, id: 'contact' },
]

const SECTION_IDS = ['about', 'skills', 'experience', 'projects', 'contact']

export default function Nav() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0)
  const isManualScroll = useRef(false)

  // Track which section is in view and highlight its tab
  useEffect(() => {
    const observers: IntersectionObserver[] = []

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !isManualScroll.current) {
            const tabIndex = NAV_TABS.findIndex((t) => t.id === id)
            setActiveIndex(tabIndex)
          }
        },
        // rootMargin shrinks the detection zone to the middle ~30% of the
        // viewport so tall sections (e.g. Experience = 3×100vh) still fire.
        { threshold: 0, rootMargin: '-35% 0px -35% 0px' }
      )

      observer.observe(el)
      observers.push(observer)
    })

    // When scrolled back to very top, highlight Home
    const onScroll = () => {
      if (!isManualScroll.current && window.scrollY < 100) setActiveIndex(0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observers.forEach((o) => o.disconnect())
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const handleChange = (index: number | null) => {
    if (index === null) return
    const tab = NAV_TABS[index]
    if (!tab) return

    // Pin the clicked tab as active and ignore scroll-spy updates until the
    // smooth scroll settles — otherwise sections passed en route (and the
    // fact that "contact" sits at the very bottom, where its observer may
    // never re-fire) override the highlight back to the wrong tab.
    isManualScroll.current = true
    setActiveIndex(index)

    if (tab.id === null) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      document.getElementById(tab.id)?.scrollIntoView({ behavior: 'smooth' })
    }

    window.addEventListener(
      'scrollend',
      () => {
        isManualScroll.current = false
      },
      { once: true }
    )
  }

  return (
    <div
      className="fixed z-[9999] font-bold"
      style={{
        top: 'clamp(0.5rem, 2vw, 1rem)',
        left: 'clamp(0.25rem, 2vw, 1rem)',
        right: 'clamp(0.25rem, 2vw, 1rem)',
      }}
    >
      <ExpandableTabs
        tabs={NAV_TABS}
        selected={activeIndex}
        activeColor="text-violet-400"
        className="w-full border-white/10 bg-black/60 backdrop-blur-md shadow-lg"
        onChange={handleChange}
      />
    </div>
  )
}
