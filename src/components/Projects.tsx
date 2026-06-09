import { DynamicFrameLayout } from './ui/dynamic-frame-layout'
import aiAssistance from '@/assets/ScreenShots/AI-Assistance.png'
import healthDashboard from '@/assets/ScreenShots/Health_Care_Dashboard.png'
import ciCd from '@/assets/ScreenShots/CD_Accessibility.png'

const FRAME_DEFAULTS = {
  corner: '',
  edgeHorizontal: '',
  edgeVertical: '',
  borderThickness: 0,
  borderSize: 100,
  isHovered: false,
  mediaSize: 1,
}

const projectFrames = [
  {
    id: 1,
    image: healthDashboard,
    title: 'Health Care Dashboard',
    link: '#',
    defaultPos: { x: 0, y: 0, w: 4, h: 4 },
    ...FRAME_DEFAULTS,
  },
  {
    id: 2,
    image: aiAssistance,
    title: 'AI Assistant',
    link: '#',
    defaultPos: { x: 4, y: 0, w: 4, h: 4 },
    ...FRAME_DEFAULTS,
  },
  {
    id: 3,
    image: ciCd,
    title: 'CI/CD Accessibility',
    link: '#',
    defaultPos: { x: 0, y: 4, w: 4, h: 4 },
    ...FRAME_DEFAULTS,
  },
  {
    id: 4,
    image: '',
    title: 'Project Four',
    link: '#',
    defaultPos: { x: 4, y: 4, w: 4, h: 4 },
    ...FRAME_DEFAULTS,
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{ height: '100vh', width: '100%', background: '#0a0a0fd6' }}>
      <DynamicFrameLayout
        frames={projectFrames}
        className="w-full h-full"
        hoverSize={6}
        gapSize={4}
      />
    </section>
  )
}
