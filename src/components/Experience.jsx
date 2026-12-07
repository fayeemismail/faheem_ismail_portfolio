import React, { useRef } from 'react';
import { MapPin } from 'lucide-react';
import { useIntersection } from '../hooks/useIntersection';

const EXPERIENCES = [
  {
    id: 'myskilldb',
    role: 'Full-Stack Developer',
    company: 'MySkillDB',
    location: 'Palakkad, Kerala',
    period: '2026 — Present',
    isCurrent: true,
    highlights: [
      { label: 'Delivered', value: '5+ Projects' },
      { label: 'Core Stack', value: 'Next.js · TS' },
      { label: 'Scope', value: 'Full-Stack & UI' },
    ],
    achievements: [
      {
        title: 'Next.js Expertise',
        highlight: 'Next.js',
        desc: 'Built scalable production apps using App Router, Server Components, Server Actions, caching strategies, and performance optimization.',
      },
      {
        title: 'Company Website Development',
        highlight: 'Website',
        desc: 'Designed, developed, and launched the official Ainorax website from scratch with a focus on speed, SEO, and maintainability.',
      },
      {
        title: 'CMS Architecture',
        highlight: 'CMS',
        desc: 'Integrated Strapi and Sanity headless CMS with reusable content schemas and dynamic APIs for business websites.',
      },
      {
        title: 'Project Delivery',
        highlight: 'Delivery',
        desc: 'Delivered 5+ client and company projects while actively contributing to ongoing applications with timely, scalable releases.',
      },
      {
        title: 'Frontend Engineering',
        highlight: 'Frontend',
        desc: 'Crafted responsive, pixel-perfect UIs with Next.js, React, TypeScript, and Tailwind CSS using reusable component patterns.',
      },
      {
        title: 'Backend Development',
        highlight: 'Backend',
        desc: 'Built RESTful APIs with Node.js, Express.js, and MongoDB featuring secure auth, data validation, and optimized queries.',
      },
      {
        title: 'UI/UX Design',
        highlight: 'UI/UX',
        desc: 'Designed modern interfaces, user flows, wireframes, and design systems tightly aligned with engineering workflows.',
      },
      {
        title: 'Brand Identity Design',
        highlight: 'Brand Identity',
        desc: 'Created logos, brand assets, and visual identities for company and client products ensuring cross-platform consistency.',
      },
      {
        title: 'Performance & SEO',
        highlight: 'Performance & SEO',
        desc: 'Boosted site speed and search visibility via image optimization, code splitting, lazy loading, and structured metadata.',
      },
      {
        title: 'Continuous Growth',
        highlight: 'Growth',
        desc: 'Researched modern tooling, improved team workflows, and mentored peers on frontend and backend best practices.',
      },
    ],
  },
  {
    id: 'webeyecraft',
    role: 'Full-Stack Developer',
    company: 'WebEyeCraft',
    location: 'Kozhikode, Kerala',
    period: '2025 — 2026',
    isCurrent: false,
    highlights: [
      { label: 'Speed Gain', value: '25% Faster' },
      { label: 'Shipped', value: '2 Core Apps' },
      { label: 'Security', value: 'JWT · OAuth' },
    ],
    achievements: [
      {
        title: 'Architecture & Development',
        highlight: 'Architecture',
        desc: 'Designed, built, and deployed two scalable full-stack web applications using Next.js, Node.js, and TypeScript.',
      },
      {
        title: 'Performance Engineering',
        highlight: 'Performance',
        desc: 'Achieved up to 25% faster page loads through code splitting, lazy loading, and server-side caching.',
      },
      {
        title: 'Frontend Excellence',
        highlight: 'Frontend',
        desc: 'Delivered responsive, mobile-first interfaces with pixel-perfect precision and cross-browser compatibility.',
      },
      {
        title: 'API Integration',
        highlight: 'API',
        desc: 'Integrated backend services with RESTful APIs and managed MongoDB persistence with efficient query optimization.',
      },
      {
        title: 'Security Implementation',
        highlight: 'Security',
        desc: 'Implemented robust authentication workflows using JWT-based auth and OAuth integrations.',
      },
      {
        title: 'Engineering Culture',
        highlight: 'Culture',
        desc: 'Conducted thorough code reviews, maintained structured Git branching workflows, and mentored junior developers.',
      },
    ],
  },
];

const renderHighlightedTitle = (fullTitle, highlight) => {
  if (!highlight || !fullTitle.includes(highlight)) return fullTitle;
  const parts = fullTitle.split(highlight);
  return (
    <>
      {parts[0]}
      <span style={{ color: '#FF002E', fontWeight: 800 }}>{highlight}</span>
      {parts[1]}
    </>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const vis = useIntersection(ref);

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: '120px 24px',
        background: '#120305',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Top hairline divider */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: 'rgba(255, 0, 46, 0.15)',
        }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Main Section Heading */}
        <div className={`reveal${vis ? ' visible' : ''}`} style={{ marginBottom: 64 }}>
          <p className="section-label" style={{ color: '#FF002E' }}>Career</p>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
          >
            Work<br />
            <span style={{ color: '#FF002E' }}>Experience</span>
          </h2>
        </div>

        {/* ═══ MINIMAL EDITORIAL BLOCKS (ZERO CLICKING NEEDED) ═══ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 84 }}>
          {EXPERIENCES.map((exp, expIdx) => (
            <div
              key={exp.id}
              className={`experience-grid reveal${vis ? ' visible' : ''}`}
              style={{
                display: 'grid',
                gridTemplateColumns: '0.72fr 1.28fr',
                gap: 56,
                alignItems: 'start',
                paddingTop: expIdx > 0 ? 56 : 0,
                borderTop: expIdx > 0 ? '1px solid rgba(255, 0, 46, 0.18)' : 'none',
              }}
            >
              {/* ─── LEFT: STICKY COMPANY META & IMPACT METRICS ─── */}
              <div
                className="experience-rail"
                style={{
                  position: 'sticky',
                  top: 100,
                  paddingLeft: 20,
                  borderLeft: `2px solid ${exp.isCurrent ? '#FF002E' : 'rgba(255, 0, 46, 0.35)'}`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12,
                      color: '#FF002E',
                      letterSpacing: '0.12em',
                      fontWeight: 700,
                    }}
                  >
                    {exp.period}
                  </span>

                  {exp.isCurrent && (
                    <span
                      style={{
                        fontSize: 10,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 700,
                        color: '#FFFFFF',
                        background: '#FF002E',
                        padding: '2px 9px',
                        borderRadius: 99,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        boxShadow: '0 0 12px rgba(255, 0, 46, 0.55)',
                      }}
                    >
                      Present
                    </span>
                  )}
                </div>

                <h3
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(28px, 3vw, 38px)',
                    fontWeight: 900,
                    color: '#FFFFFF',
                    letterSpacing: '-0.03em',
                    lineHeight: 1.08,
                  }}
                >
                  {exp.company}
                </h3>

                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 15,
                    fontWeight: 700,
                    color: 'rgba(255, 255, 255, 0.85)',
                    marginTop: 8,
                  }}
                >
                  {exp.role}
                </p>

                <p
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12,
                    color: 'rgba(255, 255, 255, 0.5)',
                    marginTop: 4,
                  }}
                >
                  <MapPin size={12} color="#FF002E" />
                  {exp.location}
                </p>

                {/* Minimal 3-Metric Strip */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: 12,
                    marginTop: 24,
                    paddingTop: 18,
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  {exp.highlights.map((h) => (
                    <div key={h.label}>
                      <div
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 14,
                          fontWeight: 800,
                          color: '#FFFFFF',
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {h.value}
                      </div>
                      <div
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 9.5,
                          color: 'rgba(255, 255, 255, 0.45)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          marginTop: 2,
                        }}
                      >
                        {h.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ─── RIGHT: CLEAN 2-COLUMN HAIRLINE EDITORIAL LIST (NO BOXES) ─── */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '28px 36px',
                }}
              >
                {exp.achievements.map((item, i) => (
                  <div
                    key={item.title}
                    style={{
                      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                      paddingTop: 16,
                      transition: 'border-color 0.25s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderTopColor = '#FF002E';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderTopColor = 'rgba(255, 255, 255, 0.1)';
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: 10,
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 11,
                          fontWeight: 700,
                          color: '#FF002E',
                          letterSpacing: '0.06em',
                          flexShrink: 0,
                        }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>

                      <h4
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 16,
                          fontWeight: 700,
                          color: '#FFFFFF',
                          letterSpacing: '-0.015em',
                          lineHeight: 1.25,
                        }}
                      >
                        {renderHighlightedTitle(item.title, item.highlight)}
                      </h4>
                    </div>

                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 13.5,
                        lineHeight: 1.6,
                        color: 'rgba(255, 255, 255, 0.65)',
                        paddingLeft: 24,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
