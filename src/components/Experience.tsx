import FlowArt, { FlowSection } from '@/components/ui/story-scroll'
import { AvatarChips, type ChipItem } from '@/components/ui/avatar-chips'

// ─── Data ─────────────────────────────────────────────────────────────────────

const COMPANIES = [
  {
    name: 'Health Espresso',
    dates: 'Feb 2022 – Dec 2024',
    role: 'Front-End Developer',
    meta: 'Digital Health SaaS · Oakville, ON · Remote',
    index: '01',
    stats: [
      { value: '40%', label: 'faster form completion' },
      { value: '30%', label: 'render improvement' },
      { value: '25+', label: 'UI components built' },
      { value: '35%', label: 'faster release cycles' },
    ],
    bullets: [
      'Multi-step dynamic form builder cut clinician onboarding by 40%',
      'Full WCAG 2.1 AA compliance — zero flags post-audit',
      'FHIR REST & GraphQL APIs for EMR exchange; OTN telemedicine — zero security incidents',
      'GitHub Actions + AWS CI/CD — 35% faster releases, 99.8% uptime',
    ],
    stackChips: [
      { label: 'React.JS', avatar: 'https://cdn.simpleicons.org/react', color: 'blue' },
      { label: 'TypeScript', avatar: 'https://cdn.simpleicons.org/typescript', color: 'indigo' },
      { label: 'SCSS', avatar: 'https://cdn.simpleicons.org/sass', color: 'violet' },
      { label: 'GraphQL', avatar: 'https://cdn.simpleicons.org/graphql', color: 'violet' },
      { label: 'FHIR', initial: 'F', color: 'green' },
      { label: 'Storybook', avatar: 'https://cdn.simpleicons.org/storybook', color: 'gray' },
      {
        label: 'GitHub Actions',
        avatar: 'https://cdn.simpleicons.org/githubactions',
        color: 'gray',
      },
      { label: 'AWS', avatar: 'https://cdn.simpleicons.org/amazonaws', color: 'gray' },
    ] as ChipItem[],
    cardBg: '#ffffff',
    accent: '#6366f1',
    statBg: '#eef2ff',
    titleCol: '#0a0a14',
    body: '#374151',
    muted: '#9ca3af',
    divider: '#e5e7eb',
  },
  {
    name: 'World Financial Group',
    dates: 'Jan 2019 – Apr 2020',
    role: 'React Developer',
    meta: 'Financial Services · Edmonton, AB · Remote',
    index: '02',
    stats: [
      { value: '25%', label: 'mobile advisor engagement' },
      { value: '20%', label: 'UI bug backlog reduced' },
    ],
    bullets: [
      'Isomorphic SPA (React.JS + Node.JS) drove a 25% lift in mobile advisor engagement',
      'Cut UI bug backlog 20% via Jest & Jasmine test suite wired into CI/CD',
      'Delivered real-time advisor dashboards via RESTful, SOAP & WebSocket APIs',
    ],
    stackChips: [
      { label: 'React.JS', avatar: 'https://cdn.simpleicons.org/react/ffffff', color: 'ghost' },
      { label: 'Redux', avatar: 'https://cdn.simpleicons.org/redux/ffffff', color: 'ghost' },
      { label: 'Node.JS', avatar: 'https://cdn.simpleicons.org/nodedotjs/ffffff', color: 'ghost' },
      {
        label: 'Bootstrap',
        avatar: 'https://cdn.simpleicons.org/bootstrap/ffffff',
        color: 'ghost',
      },
      { label: 'REST/SOAP', initial: 'RS', color: 'ghost' },
      { label: 'Jasmine', avatar: 'https://cdn.simpleicons.org/jasmine/ffffff', color: 'ghost' },
      { label: 'Agile', initial: 'AG', color: 'ghost' },
    ] as ChipItem[],
    cardBg: '#4b494b',
    accent: '#a78bfa',
    statBg: '#3d2a5a',
    titleCol: '#f1f0ff',
    body: '#d4d4de',
    muted: '#9ca3af',
    divider: 'rgba(255,255,255,0.12)',
  },
  {
    name: 'PenCap Technologies',
    dates: 'Nov 2017 – Aug 2018',
    role: 'UI/UX ReactDeveloper',
    meta: 'Enterprise SaaS · India · On-site',
    index: '03',
    stats: [
      { value: '4', label: 'product teams unified' },
      { value: '60%', label: 'less deployment effort' },
    ],
    bullets: [
      'Unified design language across 4 product teams via a shared component library — zero cross-browser regressions',
      'Configured Webpack + Jenkins CI/CD — cut manual deployment effort by 60%, enabling zero-touch deploys',
    ],
    stackChips: [
      { label: 'React.JS', avatar: 'https://cdn.simpleicons.org/react/ffffff', color: 'ghost' },
      { label: 'Redux', avatar: 'https://cdn.simpleicons.org/redux/ffffff', color: 'ghost' },
      { label: 'Node.JS', avatar: 'https://cdn.simpleicons.org/nodedotjs/ffffff', color: 'ghost' },
      { label: 'SCSS', avatar: 'https://cdn.simpleicons.org/sass/ffffff', color: 'ghost' },
      {
        label: 'Bootstrap',
        avatar: 'https://cdn.simpleicons.org/bootstrap/ffffff',
        color: 'ghost',
      },
      { label: 'Jenkins', avatar: 'https://cdn.simpleicons.org/jenkins/ffffff', color: 'ghost' },
      { label: 'Webpack', avatar: 'https://cdn.simpleicons.org/webpack/ffffff', color: 'ghost' },
      { label: 'Git', avatar: 'https://cdn.simpleicons.org/git/ffffff', color: 'ghost' },
    ] as ChipItem[],
    cardBg: '#090909',
    accent: '#818cf8',
    statBg: '#1a1740',
    titleCol: '#ededf4',
    body: '#b9b9c8',
    muted: '#6b7280',
    divider: 'rgba(255,255,255,0.08)',
  },
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function Experience() {
  return (
    <section id="experience">
      <FlowArt aria-label="Career experience">
        {COMPANIES.map((co) => (
          <FlowSection
            key={co.name}
            aria-label={co.name}
            style={{ backgroundColor: co.cardBg, color: co.titleCol }}
          >
            {/* ── Top: index · company · dates ─────────────────────── */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      letterSpacing: '0.25em',
                      textTransform: 'uppercase',
                      color: co.muted,
                    }}
                  >
                    {co.index}
                  </span>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: co.accent,
                    }}
                  >
                    {co.name}
                  </p>
                </div>
                <p
                  style={{
                    margin: '4px 0 0',
                    fontSize: '0.82rem',
                    color: co.muted,
                    letterSpacing: '0.05em',
                  }}
                >
                  {co.meta}
                </p>
              </div>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: co.accent,
                  background: co.statBg,
                  borderRadius: '999px',
                  padding: '4px 16px',
                  whiteSpace: 'nowrap',
                }}
              >
                {co.dates}
              </span>
            </div>

            {/* ── Role heading + meta ───────────────────────────────── */}
            <div>
              <h2
                style={{
                  fontSize: 'clamp(2.8rem, 5vw, 5rem)',
                  fontWeight: 700,
                  color: co.titleCol,
                  margin: '0 0 8px',
                  lineHeight: 1.05,
                  whiteSpace: 'pre-line',
                  letterSpacing: '-0.03em',
                }}
              >
                {co.role}
              </h2>
            </div>

            {/* ── Stats grid ────────────────────────────────────────── */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                gap: '0.75rem',
              }}
            >
              {co.stats.map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: co.statBg,
                    borderRadius: '0.875rem',
                    padding: '1rem 0.75rem',
                    textAlign: 'center',
                  }}
                >
                  <p
                    style={{
                      margin: '0 0 4px',
                      fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)',
                      fontWeight: 700,
                      color: co.accent,
                      lineHeight: 1,
                    }}
                  >
                    {s.value}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.7rem',
                      color: co.muted,
                      lineHeight: 1.3,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* ── Bullets ───────────────────────────────────────────── */}
            <div>
              <hr
                style={{ border: 'none', borderTop: `1px solid ${co.divider}`, margin: '0 0 1rem' }}
              />
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                }}
              >
                {co.bullets.map((b) => (
                  <li
                    key={b}
                    style={{
                      display: 'flex',
                      gap: '0.6rem',
                      fontSize: 'clamp(0.9rem, 1.4vw, 1.1rem)',
                      color: co.body,
                      lineHeight: 1.6,
                    }}
                  >
                    <span style={{ color: co.accent, flexShrink: 0, fontWeight: 700 }}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Tech chips (bottom) ───────────────────────────────── */}
            <AvatarChips chips={co.stackChips} />
          </FlowSection>
        ))}
      </FlowArt>
    </section>
  )
}
