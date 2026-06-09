import { DynamicFrameLayout } from './ui/dynamic-frame-layout'
import aiAssistance from '@/assets/ScreenShots/AI-Assistance.png'
import healthDashboard from '@/assets/ScreenShots/Health_Care_Dashboard.png'
import ciCd from '@/assets/ScreenShots/CD_Accessibility.png'
import website from '@/assets/ScreenShots/portfolio-website.png'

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
    link: 'https://patienthealth-dashboard.netlify.app/',
    defaultPos: { x: 0, y: 0, w: 4, h: 4 },
    ...FRAME_DEFAULTS,
  },
  {
    id: 2,
    image: aiAssistance,
    title: 'AI Assistant',
    link: 'https://clinical-ai-assitance.netlify.app/',
    defaultPos: { x: 4, y: 0, w: 4, h: 4 },
    ...FRAME_DEFAULTS,
  },
  {
    id: 3,
    image: ciCd,
    title: 'CI/CD Accessibility',
    link: 'a11y-ci-demo.netlify.app',
    defaultPos: { x: 0, y: 4, w: 4, h: 4 },
    ...FRAME_DEFAULTS,
  },
  {
    id: 4,
    image: website,
    title: 'Portfolio Website',
    link: 'https://rubinahuria.com/',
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
