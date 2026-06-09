import React from 'react'
import { NotepadTextDashed } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FooterLink {
  label: string
  href: string
}

interface SocialLink {
  icon: React.ReactNode
  href: string
  label: string
}

interface FooterProps {
  brandName?: string
  brandDescription?: string
  socialLinks?: SocialLink[]
  navLinks?: FooterLink[]
  creatorName?: string
  creatorUrl?: string
  brandIcon?: React.ReactNode
  className?: string
  id: string
}

export const Footer = ({
  id = 'contact',
  brandName = 'YourBrand',
  brandDescription = 'Your description here',
  socialLinks = [],
  navLinks = [],
  creatorName,
  creatorUrl,
  brandIcon,
  className,
}: FooterProps) => {
  return (
    <section id={id} className={cn('relative w-full mt-0 overflow-hidden', className)}>
      <footer
        className="border-t mt-20 relative"
        style={{ background: '#0a0a0fd6', borderColor: 'rgb(var(--border))' }}
      >
        <div className="max-w-7xl flex flex-col justify-between mx-auto min-h-[30rem] sm:min-h-[35rem] md:min-h-[40rem] relative p-4 py-10">
          <div className="flex flex-col mb-12 sm:mb-20 md:mb-0 w-full">
            <div className="w-full flex flex-col items-center">
              <div className="space-y-2 flex flex-col items-center flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold" style={{ color: 'rgb(var(--foreground))' }}>
                    {brandName}
                  </span>
                </div>
                <p
                  className="font-semibold text-center w-full max-w-sm sm:w-96 px-4 sm:px-0"
                  style={{ color: 'rgb(var(--muted-foreground))' }}
                >
                  {brandDescription}
                </p>
              </div>

              {socialLinks.length > 0 && (
                <div className="flex mb-8 mt-3 gap-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      className="transition-colors hover:opacity-100"
                      style={{ color: 'rgb(var(--muted-foreground))' }}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="w-6 h-6 hover:scale-110 duration-300">{link.icon}</div>
                      <span className="sr-only">{link.label}</span>
                    </a>
                  ))}
                </div>
              )}

              {navLinks.length > 0 && (
                <div
                  className="flex flex-wrap justify-center gap-4 text-sm font-medium max-w-full px-4"
                  style={{ color: 'rgb(var(--muted-foreground))' }}
                >
                  {navLinks.map((link, index) => (
                    <a
                      key={index}
                      className="hover:opacity-100 duration-300 hover:font-semibold"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-20 md:mt-24 flex flex-col gap-2 md:gap-1 items-center justify-center md:flex-row md:items-center md:justify-between px-4 md:px-0">
            <p
              className="text-base text-center md:text-left"
              style={{ color: 'rgb(var(--muted-foreground))' }}
            >
              ©{new Date().getFullYear()} {brandName}. All rights reserved.
            </p>
            {creatorName && creatorUrl && (
              <nav className="flex gap-4">
                <a
                  href={creatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base transition-colors duration-300 hover:font-medium"
                  style={{ color: 'rgb(var(--muted-foreground))' }}
                >
                  Crafted by {creatorName}
                </a>
              </nav>
            )}
          </div>
        </div>

        {/* Large background brand name */}
        {/* <div
          className="leading-none absolute left-1/2 -translate-x-1/2 bottom-40 md:bottom-32 font-extrabold tracking-tighter pointer-events-none select-none text-center px-4"
          style={{
            fontSize: 'clamp(3rem, 12vw, 10rem)',
            maxWidth: '95vw',
            background: 'linear-gradient(to bottom, rgba(241,240,255,0.15), rgba(241,240,255,0.05), transparent)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {brandName.toUpperCase()}
        </div> */}

        {/* Bottom logo bubble */}
        <div
          className="absolute hover:border-white/30 duration-300 bottom-24 md:bottom-20 backdrop-blur-sm rounded-3xl left-1/2 border-2 flex items-center justify-center p-3 -translate-x-1/2 z-10"
          style={{
            background: 'rgba(17,17,24,0.6)',
            borderColor: 'rgb(var(--border))',
            boxShadow: '0 0 20px rgba(124,58,237,0.15)',
          }}
        >
          <div
            className="w-12 sm:w-16 md:w-24 h-12 sm:h-16 md:h-24 rounded-2xl flex items-center justify-center shadow-lg"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #6366f1)' }}
          >
            {brandIcon || (
              <NotepadTextDashed
                className="w-8 sm:w-10 md:w-14 h-8 sm:h-10 md:h-14 drop-shadow-lg"
                style={{ color: 'white' }}
              />
            )}
          </div>
        </div>

        {/* Horizontal rule above logo */}
        <div
          className="absolute bottom-32 sm:bottom-34 h-px w-full left-1/2 -translate-x-1/2"
          style={{
            background: 'linear-gradient(to right, transparent, rgb(var(--border)), transparent)',
          }}
        />

        {/* Bottom fade */}
        <div
          className="absolute bottom-28 w-full h-24 blur-[1em]"
          style={{
            background:
              'linear-gradient(to top, rgb(var(--background)), rgba(10,10,15,0.8), transparent)',
          }}
        />
      </footer>
    </section>
  )
}
