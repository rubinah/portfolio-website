'use client'

import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Transition } from 'framer-motion'
import { useOnClickOutside } from 'usehooks-ts'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface Tab {
  title: string
  icon: LucideIcon
}

interface Separator {
  type: 'separator'
  title?: never
  icon?: never
}

type TabItem = Tab | Separator

interface ExpandableTabsProps {
  tabs: TabItem[]
  className?: string
  activeColor?: string
  selected?: number | null
  onChange?: (index: number | null) => void
}

const buttonVariants = {
  initial: { gap: 0, paddingLeft: '.5rem', paddingRight: '.5rem' },
  animate: (isSelected: boolean) => ({
    gap: isSelected ? '.5rem' : 0,
    paddingLeft: isSelected ? '1rem' : '.5rem',
    paddingRight: isSelected ? '1rem' : '.5rem',
  }),
}

const spanVariants = {
  initial: { width: 0, opacity: 0 },
  animate: { width: 'auto', opacity: 1 },
  exit: { width: 0, opacity: 0 },
}

const transition: Transition = { delay: 0.1, type: 'spring', bounce: 0, duration: 0.6 }

export function ExpandableTabs({
  tabs,
  className,
  activeColor = 'text-primary',
  selected: controlledSelected,
  onChange,
}: ExpandableTabsProps) {
  const [internalSelected, setInternalSelected] = React.useState<number | null>(null)
  const selected = controlledSelected !== undefined ? controlledSelected : internalSelected
  const outsideClickRef = React.useRef<HTMLDivElement>(null)

  useOnClickOutside(outsideClickRef, () => {
    setInternalSelected(null)
    onChange?.(null)
  })

  const handleSelect = (index: number) => {
    setInternalSelected(index)
    onChange?.(index)
  }

  const SeparatorEl = () => <div className="mx-1 h-[24px] w-[1.2px] bg-border" aria-hidden="true" />

  return (
    <div
      ref={outsideClickRef}
      className={cn(
        'flex items-center gap-1 rounded-2xl border bg-background p-1 shadow-sm',
        className
      )}
    >
      {tabs.map((tab, index) => {
        if ('type' in tab && tab.type === 'separator') return <SeparatorEl key={`sep-${index}`} />

        const Icon = tab.icon
        return (
          <motion.button
            key={tab.title}
            variants={buttonVariants}
            initial={false}
            animate="animate"
            custom={selected === index}
            onClick={() => handleSelect(index)}
            transition={transition}
            className={cn(
              'relative flex flex-1 justify-center items-center rounded-lg sm:rounded-xl px-2 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm md:text-lg font-semibold transition-colors duration-300',
              selected === index
                ? cn('bg-muted', activeColor)
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7 shrink-0" />
            <AnimatePresence initial={false}>
              {selected === index && (
                <motion.span
                  variants={spanVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={transition}
                  className="overflow-hidden"
                >
                  {tab.title}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )
      })}
    </div>
  )
}
