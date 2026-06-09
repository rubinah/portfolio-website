import { NotepadText, Globe, Mail } from 'lucide-react'

import { Footer as AnimatedFooter } from '@/components/ui/modem-animated-footer'

// ─── Data ─────────────────────────────────────────────────────────────────────

const SOCIAL_LINKS = [
  { icon: <Globe className="w-5 h-5" />, href: 'https://github.com', label: 'GitHub' },
  { icon: <Mail className="w-5 h-5" />, href: 'mailto:huria.rubina@gmail.com', label: 'Email' },
]

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <AnimatedFooter
      id="contact"
      brandName="Rubina Huria"
      brandDescription="Front-End Developer · React.JS · TypeScript · Digital Health · Ontario, Canada"
      socialLinks={SOCIAL_LINKS}
      navLinks={NAV_LINKS}
      creatorName="Rubina Huria"
      creatorUrl="mailto:huria.rubina@gmail.com"
      brandIcon={
        <a
          href="/resume.pdf"
          download="Rubina_Huria_Resume.pdf"
          title="Download Resume"
          className="flex items-center justify-center w-full h-full"
          onClick={(e) => e.stopPropagation()}
        >
          <NotepadText
            className="w-8 sm:w-10 md:w-14 h-8 sm:h-10 md:h-14"
            style={{ color: 'white' }}
          />
        </a>
      }
    />
  )
}
