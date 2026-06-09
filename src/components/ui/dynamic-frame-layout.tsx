'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface Frame {
  id: number
  image: string
  title?: string
  link?: string
  defaultPos: { x: number; y: number; w: number; h: number }
  corner: string
  edgeHorizontal: string
  edgeVertical: string
  mediaSize: number
  borderThickness: number
  borderSize: number
  isHovered: boolean
}

interface FrameComponentProps {
  image: string
  title?: string
  width: number | string
  height: number | string
  className?: string
  corner: string
  edgeHorizontal: string
  edgeVertical: string
  mediaSize: number
  borderThickness: number
  borderSize: number
  showFrame: boolean
  isHovered: boolean
}

function FrameComponent({
  image,
  title,
  width,
  height,
  className = '',
  corner,
  edgeHorizontal,
  edgeVertical,
  mediaSize,
  borderThickness,
  borderSize,
  showFrame,
  isHovered,
}: FrameComponentProps) {
  return (
    <div
      className={`relative ${className}`}
      style={{
        width,
        height,
        padding: '8px',
        background: '#0a0a0f',
        transition: 'width 0.3s ease-in-out, height 0.3s ease-in-out',
      }}
    >
      <div className="relative w-full h-full overflow-hidden" style={{ borderRadius: '6px' }}>
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            zIndex: 1,
            transition: 'all 0.3s ease-in-out',
            padding: showFrame ? `${borderThickness}px` : '0',
            width: showFrame ? `${borderSize}%` : '100%',
            height: showFrame ? `${borderSize}%` : '100%',
            left: showFrame ? `${(100 - borderSize) / 2}%` : '0',
            top: showFrame ? `${(100 - borderSize) / 2}%` : '0',
          }}
        >
          <div
            className="w-full h-full overflow-hidden"
            style={{
              transform: `scale(${mediaSize})`,
              transformOrigin: 'center',
              transition: 'transform 0.3s ease-in-out',
              background: '#1a1a2e',
            }}
          >
            <img
              className="w-full h-full object-cover"
              src={image}
              alt={title ?? ''}
              loading="lazy"
              style={{
                transition: 'filter 0.4s ease, opacity 0.4s ease',
                filter: isHovered ? 'none' : 'blur(6px)',
                opacity: isHovered ? 1 : 0.5,
              }}
            />
          </div>
        </div>

        {/* Dark scrim — deepens on hover for text contrast */}
        <div
          className="absolute inset-0"
          style={{
            zIndex: 2,
            background: 'rgba(0,0,0,0.25)',
            opacity: isHovered ? 0.2 : 0.5,
            transition: 'opacity 0.4s ease',
            pointerEvents: 'none',
          }}
        />

        {/* Centered title — visible at rest, hides on hover to reveal the image */}
        {title && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3"
            style={{
              zIndex: 3,
              pointerEvents: 'none',
              padding: '1rem',
              opacity: isHovered ? 0 : 1,
              transition: 'opacity 0.35s ease',
            }}
          >
            <span
              style={{
                color: '#fff',
                fontWeight: 700,
                fontSize: 'clamp(0.9rem, 1.6vw, 1.3rem)',
                textAlign: 'center',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                textShadow: '0 2px 16px rgba(0,0,0,0.7)',
              }}
            >
              {title}
            </span>
          </div>
        )}

        {showFrame && (
          <div className="absolute inset-0" style={{ zIndex: 2 }}>
            <div
              className="absolute top-0 left-0 w-16 h-16 bg-contain bg-no-repeat"
              style={{ backgroundImage: `url(${corner})` }}
            />
            <div
              className="absolute top-0 right-0 w-16 h-16 bg-contain bg-no-repeat"
              style={{ backgroundImage: `url(${corner})`, transform: 'scaleX(-1)' }}
            />
            <div
              className="absolute bottom-0 left-0 w-16 h-16 bg-contain bg-no-repeat"
              style={{ backgroundImage: `url(${corner})`, transform: 'scaleY(-1)' }}
            />
            <div
              className="absolute bottom-0 right-0 w-16 h-16 bg-contain bg-no-repeat"
              style={{ backgroundImage: `url(${corner})`, transform: 'scale(-1, -1)' }}
            />

            <div
              className="absolute top-0 left-16 right-16 h-16"
              style={{
                backgroundImage: `url(${edgeHorizontal})`,
                backgroundSize: 'auto 64px',
                backgroundRepeat: 'repeat-x',
              }}
            />
            <div
              className="absolute bottom-0 left-16 right-16 h-16"
              style={{
                backgroundImage: `url(${edgeHorizontal})`,
                backgroundSize: 'auto 64px',
                backgroundRepeat: 'repeat-x',
                transform: 'rotate(180deg)',
              }}
            />
            <div
              className="absolute left-0 top-16 bottom-16 w-16"
              style={{
                backgroundImage: `url(${edgeVertical})`,
                backgroundSize: '64px auto',
                backgroundRepeat: 'repeat-y',
              }}
            />
            <div
              className="absolute right-0 top-16 bottom-16 w-16"
              style={{
                backgroundImage: `url(${edgeVertical})`,
                backgroundSize: '64px auto',
                backgroundRepeat: 'repeat-y',
                transform: 'scaleX(-1)',
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

interface DynamicFrameLayoutProps {
  frames: Frame[]
  className?: string
  showFrames?: boolean
  hoverSize?: number
  gapSize?: number
}

export function DynamicFrameLayout({
  frames: initialFrames,
  className,
  showFrames = false,
  hoverSize = 6,
  gapSize = 4,
}: DynamicFrameLayoutProps) {
  const [frames] = useState<Frame[]>(initialFrames)
  const [hovered, setHovered] = useState<{ row: number; col: number } | null>(null)

  // 2 rows × 2 columns
  const getRowSizes = () => {
    if (hovered === null) return '4fr 4fr'
    const { row } = hovered
    const nonHoveredSize = 8 - hoverSize
    return [0, 1].map((r) => (r === row ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(' ')
  }

  const getColSizes = () => {
    if (hovered === null) return '4fr 4fr'
    const { col } = hovered
    const nonHoveredSize = 8 - hoverSize
    return [0, 1].map((c) => (c === col ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(' ')
  }

  const getTransformOrigin = (x: number, y: number) => {
    const vertical = y === 0 ? 'top' : 'bottom'
    const horizontal = x === 0 ? 'left' : 'right'
    return `${vertical} ${horizontal}`
  }

  return (
    <div
      className={`relative w-full h-full ${className}`}
      style={{
        display: 'grid',
        gridTemplateRows: getRowSizes(),
        gridTemplateColumns: getColSizes(),
        gap: `${gapSize}px`,
        transition: 'grid-template-rows 0.4s ease, grid-template-columns 0.4s ease',
      }}
    >
      {frames.map((frame) => {
        const row = Math.floor(frame.defaultPos.y / 4)
        const col = Math.floor(frame.defaultPos.x / 4)
        const transformOrigin = getTransformOrigin(frame.defaultPos.x, frame.defaultPos.y)

        return (
          <motion.div
            key={frame.id}
            className="relative"
            style={{
              transformOrigin,
              transition: 'transform 0.4s ease',
              cursor: frame.link ? 'pointer' : 'default',
            }}
            onMouseEnter={() => setHovered({ row, col })}
            onMouseLeave={() => setHovered(null)}
            onClick={() => frame.link && window.open(frame.link, '_blank', 'noopener,noreferrer')}
          >
            <FrameComponent
              image={frame.image}
              title={frame.title}
              width="100%"
              height="100%"
              className="absolute inset-0"
              corner={frame.corner}
              edgeHorizontal={frame.edgeHorizontal}
              edgeVertical={frame.edgeVertical}
              mediaSize={frame.mediaSize}
              borderThickness={frame.borderThickness}
              borderSize={frame.borderSize}
              showFrame={showFrames}
              isHovered={hovered?.row === row && hovered?.col === col}
            />
          </motion.div>
        )
      })}
    </div>
  )
}
