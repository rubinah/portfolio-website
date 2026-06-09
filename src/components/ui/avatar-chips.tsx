'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

// ─── Types ────────────────────────────────────────────────────────────────────

export type ChipColor = 'blue' | 'green' | 'gray' | 'violet' | 'indigo' | 'ghost'

export type ChipItem = {
  label: string
  avatar?: string // image URL
  initial?: string // fallback letter(s)
  color?: ChipColor
  variant?: 'filled' | 'outlined'
}

export interface AvatarChipsProps {
  chips: ChipItem[]
  className?: string
  onChipClick?: (chip: ChipItem) => void
}

// ─── Color map ────────────────────────────────────────────────────────────────
// "ghost" is for dark-background cards — uses white/translucent tones

const colorMap: Record<ChipColor, { filled: string; outlined: string }> = {
  blue: { filled: 'bg-blue-100 text-blue-800', outlined: 'border border-blue-300 text-blue-700' },
  green: {
    filled: 'bg-green-100 text-green-800',
    outlined: 'border border-green-300 text-green-700',
  },
  gray: { filled: 'bg-gray-100 text-gray-700', outlined: 'border border-gray-300 text-gray-600' },
  violet: {
    filled: 'bg-violet-100 text-violet-800',
    outlined: 'border border-violet-300 text-violet-700',
  },
  indigo: {
    filled: 'bg-indigo-100 text-indigo-800',
    outlined: 'border border-indigo-300 text-indigo-700',
  },
  ghost: { filled: 'bg-white/10 text-white/80', outlined: 'border border-white/20 text-white/65' },
}

// ─── Avatar ───────────────────────────────────────────────────────────────────

function ChipAvatar({ chip }: { chip: ChipItem }) {
  const [imgError, setImgError] = React.useState(false)
  const letter = (chip.initial || chip.label.charAt(0)).toUpperCase()

  if (chip.avatar && !imgError) {
    return (
      <img
        src={chip.avatar}
        alt={chip.label}
        onError={() => setImgError(true)}
        className="w-4 h-4 object-contain flex-shrink-0"
        style={{ filter: 'none' }}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className="w-5 h-5 rounded-full flex items-center justify-center text-[0.5rem] font-bold flex-shrink-0 bg-current/15 leading-none"
    >
      {letter}
    </span>
  )
}

// ─── AvatarChips ──────────────────────────────────────────────────────────────

export function AvatarChips({ chips, className, onChipClick }: AvatarChipsProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {chips.map((chip, i) => {
        const color = chip.color ?? 'gray'
        const variant = chip.variant ?? 'filled'
        const styles = colorMap[color][variant]

        const Tag = onChipClick ? 'button' : 'span'

        return (
          <Tag
            key={i}
            {...(onChipClick ? { onClick: () => onChipClick(chip), type: 'button' as const } : {})}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[1rem] font-medium leading-none select-none',
              'transition-opacity duration-150',
              onChipClick && 'cursor-pointer hover:opacity-75',
              styles
            )}
          >
            <ChipAvatar chip={chip} />
            {chip.label}
          </Tag>
        )
      })}
    </div>
  )
}

// ─── Demo ─────────────────────────────────────────────────────────────────────

export function AvatarChipsDemo() {
  const users: ChipItem[] = [
    { label: 'Mathew', initial: 'M', color: 'blue', variant: 'filled' },
    {
      label: 'Natacha',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face',
      color: 'gray',
      variant: 'outlined',
    },
    {
      label: 'Sophie',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face',
      color: 'green',
      variant: 'filled',
    },
  ]

  return (
    <div className="p-6 bg-white rounded-xl">
      <AvatarChips chips={users} onChipClick={(chip) => alert(`Clicked on ${chip.label}`)} />
    </div>
  )
}
