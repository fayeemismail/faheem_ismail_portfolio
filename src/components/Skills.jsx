import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Code2, Server, Database, Cloud, Wrench, Compass } from 'lucide-react';
import { useIntersection } from '../hooks/useIntersection';

const SKILL_CATEGORIES = [
  {
    num: '01',
    short: 'Frontend',
    tag: 'Top performing',
    title: 'Web Engineering',
    icon: Code2,
    desc: 'Engineering high-performance web applications focused on intuitive user experience, clean modular component patterns, pixel-perfect layout systems, cross-device responsiveness, and optimized client-side state management.',
    skills: ['React.js & Next.js', 'TypeScript & ES6+', 'Tailwind CSS', 'Redux Toolkit', 'HTML5 & CSS3 Grids', 'Axios & REST Integration'],
  },
  {
    num: '02',
    short: 'Backend',
    tag: 'MVP Go-to-market',
    title: 'Backend Systems',
    icon: Server,
    desc: 'Designing scalable backend microservices and RESTful API endpoints with Node.js and Express. Building secure authentication flows, real-time event streaming via WebSockets, server-side caching, and maintainable MVC clean architecture.',
    skills: ['Node.js & Express.js', 'RESTful API Design', 'WebSockets / Socket.IO', 'MVC Clean Architecture', 'Redis Caching', 'JWT & OAuth Security'],
  },
  {
    num: '03',
    short: 'Database',
    tag: 'High-scale Data',
    title: 'Data & Storage',
    icon: Database,
    desc: 'Architecting production-grade database systems with strict schema modeling, query optimization, indexing, and aggregation pipelines across MongoDB and SQL databases to ensure fast response times under heavy data load.',
    skills: ['MongoDB & Mongoose', 'PostgreSQL & SQL', 'MySQL Database', 'Firebase Services', 'Data Schema Indexing'],
  },
  {
    num: '04',
    short: 'DevOps',
    tag: 'Cloud Architecture',
    title: 'DevOps & Deployment',
    icon: Cloud,
    desc: 'Managing cloud hosting infrastructure, automated CI/CD deployment workflows, domain DNS, SSL encryption, Nginx reverse proxies, PM2 server uptime monitoring, and cloud storage bucket integrations.',
    skills: ['AWS (EC2, S3)', 'Nginx Reverse Proxy', 'PM2 Process Manager', 'Git & GitHub Actions', 'CI/CD Pipelines', 'Cloudinary Asset CDN'],
  },
  {
    num: '05',
    short: 'Tooling',
    tag: 'Production Tooling',
    title: 'Tools & Integrations',
    icon: Wrench,
    desc: 'Integrating third-party APIs, payment processing systems, secure file uploads, automated unit testing, API documentation, and collaboration tools to streamline product engineering from design to production.',
    skills: ['Razorpay Gateway', 'Multer File Uploads', 'Postman API Testing', 'Figma Design System', 'Jest Testing Framework'],
  },
  {
    num: '06',
    short: 'Practice',
    tag: 'Core Leadership',
    title: 'Engineering Practice',
    icon: Compass,
    desc: 'Applying structured software design principles, clean code standards, effective problem-solving strategies, code auditing, and collaborative product development practices across cross-functional engineering teams.',
    skills: ['Algorithmic Problem-Solving', 'Technical Leadership', 'Code Review & Audit', 'Agile Product Sprint', 'Time Management'],
  },
];

// Alternating rotation angles for fanned-out deck card stack effect
const ROTATIONS = [-3, 2.8, -2.2, 3.2, -2.5, 2];

// 6 orbital node coordinates around (110, 110) with radius 80
const ORBIT_RADIUS = 80;
const ORBIT_CENTER = 110;
const ORBIT_NODES = SKILL_CATEGORIES.map((cat, idx) => {
  const angleDeg = -90 + idx * 60;
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    ...cat,
    idx,
    x: ORBIT_CENTER + ORBIT_RADIUS * Math.cos(angleRad),
    y: ORBIT_CENTER + ORBIT_RADIUS * Math.sin(angleRad),
  };
});

const Skills = () => {
  const sectionRef = useRef(null);
  const anchorRefs = useRef([]);
  const vis = useIntersection(sectionRef);

  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const displayIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;
  const activeCat = SKILL_CATEGORIES[displayIdx];
  const ActiveIcon = activeCat.icon;

  // Sync activeIdx with scroll position using non-sticky flow anchors
  useEffect(() => {
    let rafId = null;

    const updateActiveFromScroll = () => {
      rafId = null;
      const triggerY = window.innerHeight * 0.42;
      let nextIdx = 0;

      for (let i = 0; i < anchorRefs.current.length; i++) {
        const el = anchorRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          nextIdx = i;
        }
      }

      setActiveIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Smoothly scroll to the exact natural flow position of the chosen card
  const scrollToCategory = useCallback((idx) => {
    const anchor = anchorRefs.current[idx];
    if (!anchor) return;
    const stickyOffset = 90 + idx * 18;
    const targetTop = anchor.getBoundingClientRect().top + window.scrollY - stickyOffset;
    setActiveIdx(idx);
    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
  }, []);

  const activeNode = ORBIT_NODES[displayIdx];

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{
        padding: '100px 24px 120px',
        background: '#120305',
        position: 'relative',
        zIndex: 50,
        minHeight: '100vh',
        boxShadow: '0 -50px 140px rgba(0, 0, 0, 0.98), 0 -20px 60px rgba(255, 0, 46, 0.25)',
        borderTop: '2px solid rgba(255, 0, 46, 0.4)',
      }}
    >
      {/* Top Blanket Leading Edge Accent Line */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 2,
        background: 'linear-gradient(90deg, transparent, #FF002E 50%, transparent)',
        boxShadow: '0 0 15px #FF002E',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
        {/* ═══ TWO-COLUMN LAYOUT: STICKY INTERACTIVE HUD LEFT + STACKING CARDS RIGHT ═══ */}
        <div className="skills-stacked-layout">

          {/* ═══ LEFT COLUMN: STICKY INTERACTIVE STACK TELEMETRY HUD ═══ */}
          <div
            className="skills-sticky-left"
            style={{
              position: 'sticky',
              top: '90px',
              zIndex: 10,
            }}
          >
            {/* Section Heading */}
            <div className={`reveal${vis ? ' visible' : ''}`} style={{ marginBottom: 22 }}>
              <p className="section-label" style={{ color: '#FF002E' }}>Expertise</p>
              <h2 style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(26px, 3.2vw, 42px)',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
              }}>
                Skills &amp;<br /><span style={{ color: '#FF002E' }}>Technologies</span>
              </h2>
            </div>

            {/* Interactive Stack Architecture HUD Card */}
            <div
              className="skills-hud-card"
              style={{
                borderRadius: 24,
                overflow: 'hidden',
                border: '1px solid rgba(255, 0, 46, 0.32)',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.85), 0 0 35px rgba(255, 0, 46, 0.14)',
                background: 'radial-gradient(circle at 50% 32%, rgba(255, 0, 46, 0.12) 0%, #180407 68%)',
                padding: '20px 20px 18px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              {/* Subtle Architectural Grid Overlay */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'linear-gradient(rgba(255, 0, 46, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 0, 46, 0.05) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                  pointerEvents: 'none',
                  maskImage: 'radial-gradient(circle at center, black 45%, transparent 95%)',
                  WebkitMaskImage: 'radial-gradient(circle at center, black 45%, transparent 95%)',
                }}
              />

              {/* Top Telemetry Status Bar */}
              <div style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid rgba(255, 0, 46, 0.18)',
                paddingBottom: 10,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Motion.span
                    animate={{ opacity: [1, 0.3, 1], scale: [1, 1.25, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: '#FF002E',
                      boxShadow: '0 0 10px #FF002E',
                      display: 'inline-block',
                    }}
                  />
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10.5,
                    letterSpacing: '0.14em',
                    color: 'rgba(255, 255, 255, 0.8)',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}>
                    STACK_RADAR // SYNC
                  </span>
                </div>

                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: '#FF002E',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                }}>
                  {activeCat.num} / 0{SKILL_CATEGORIES.length}
                </span>
              </div>

              {/* Centerpiece: Interactive Orbital Radar SVG */}
              <div style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4px 0',
              }}>
                <div style={{ position: 'relative', width: 220, height: 220 }}>
                  <svg
                    viewBox="0 0 220 220"
                    width="220"
                    height="220"
                    style={{ overflow: 'visible', display: 'block' }}
                  >
                    <defs>
                      <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(255, 0, 46, 0.35)" />
                        <stop offset="100%" stopColor="rgba(255, 0, 46, 0)" />
                      </radialGradient>
                    </defs>

                    {/* Center Ambient Glow */}
                    <circle cx={ORBIT_CENTER} cy={ORBIT_CENTER} r="58" fill="url(#coreGlow)" />

                    {/* Rotating Outer Dashed Orbit */}
                    <Motion.circle
                      cx={ORBIT_CENTER}
                      cy={ORBIT_CENTER}
                      r="96"
                      fill="none"
                      stroke="rgba(255, 0, 46, 0.22)"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                      style={{ transformOrigin: `${ORBIT_CENTER}px ${ORBIT_CENTER}px` }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                    />

                    {/* Main Orbital Ring */}
                    <circle
                      cx={ORBIT_CENTER}
                      cy={ORBIT_CENTER}
                      r={ORBIT_RADIUS}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="1"
                    />

                    {/* Inner Concentric Ring */}
                    <Motion.circle
                      cx={ORBIT_CENTER}
                      cy={ORBIT_CENTER}
                      r="48"
                      fill="none"
                      stroke="rgba(255, 0, 46, 0.25)"
                      strokeWidth="1"
                      strokeDasharray="2 4"
                      style={{ transformOrigin: `${ORBIT_CENTER}px ${ORBIT_CENTER}px` }}
                      animate={{ rotate: -360 }}
                      transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    />

                    {/* Hexagon Perimeter Connecting Nodes */}
                    <polygon
                      points={ORBIT_NODES.map((n) => `${n.x},${n.y}`).join(' ')}
                      fill="none"
                      stroke="rgba(255, 0, 46, 0.14)"
                      strokeWidth="1"
                    />

                    {/* Animated Beam From Core to Active Node */}
                    <Motion.line
                      x1={ORBIT_CENTER}
                      y1={ORBIT_CENTER}
                      animate={{ x2: activeNode.x, y2: activeNode.y }}
                      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                      stroke="#FF002E"
                      strokeWidth="2"
                      strokeLinecap="round"
                      style={{ filter: 'drop-shadow(0 0 6px rgba(255, 0, 46, 0.9))' }}
                    />

                    {/* 6 Interactive Orbital Nodes */}
                    {ORBIT_NODES.map((node) => {
                      const isActive = node.idx === displayIdx;
                      return (
                        <g
                          key={node.num}
                          onClick={() => scrollToCategory(node.idx)}
                          onMouseEnter={() => setHoveredIdx(node.idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          style={{ cursor: 'pointer' }}
                        >
                          {isActive && (
                            <Motion.circle
                              cx={node.x}
                              cy={node.y}
                              r="20"
                              fill="none"
                              stroke="rgba(255, 0, 46, 0.55)"
                              strokeWidth="1.2"
                              initial={{ scale: 0.8, opacity: 0.8 }}
                              animate={{ scale: [1, 1.28, 1], opacity: [0.85, 0.2, 0.85] }}
                              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                            />
                          )}
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={isActive ? 15 : 12}
                            fill={isActive ? '#FF002E' : '#1E0509'}
                            stroke={isActive ? '#FFFFFF' : 'rgba(255, 0, 46, 0.45)'}
                            strokeWidth={isActive ? 1.5 : 1}
                            style={{ transition: 'all 0.25s ease' }}
                          />
                          <text
                            x={node.x}
                            y={node.y + 3.5}
                            textAnchor="middle"
                            fill={isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.78)'}
                            fontSize="9.5"
                            fontWeight="700"
                            fontFamily="'JetBrains Mono', monospace"
                            style={{ pointerEvents: 'none', userSelect: 'none' }}
                          >
                            {node.num}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Center Core Icon Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      background: '#140306',
                      border: '1.5px solid rgba(255, 0, 46, 0.65)',
                      boxShadow: '0 0 24px rgba(255, 0, 46, 0.35), inset 0 0 12px rgba(255, 0, 46, 0.18)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      pointerEvents: 'none',
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <Motion.div
                        key={activeCat.num}
                        initial={{ opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.75 }}
                        transition={{ duration: 0.2 }}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <ActiveIcon size={22} color="#FF002E" strokeWidth={2.1} />
                      </Motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Live Domain Readout */}
                <div style={{ textAlign: 'center', minHeight: 46, marginTop: 2 }}>
                  <AnimatePresence mode="wait">
                    <Motion.div
                      key={activeCat.num}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                    >
                      <p style={{
                        fontFamily: "'Playfair Display', serif",
                        fontStyle: 'italic',
                        fontSize: 12.5,
                        color: 'rgba(255, 255, 255, 0.75)',
                        lineHeight: 1.2,
                      }}>
                        {activeCat.tag}
                      </p>
                      <h4 style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 18,
                        fontWeight: 800,
                        color: '#FFFFFF',
                        letterSpacing: '-0.02em',
                        marginTop: 2,
                      }}>
                        {activeCat.title}
                      </h4>
                    </Motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Interactive 2x3 Domain Selector Grid */}
              <div style={{
                position: 'relative',
                zIndex: 2,
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 7,
              }}>
                {SKILL_CATEGORIES.map((cat, idx) => {
                  const isActive = idx === displayIdx;
                  return (
                    <button
                      key={cat.num}
                      type="button"
                      onClick={() => scrollToCategory(idx)}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '8px 10px',
                        borderRadius: 10,
                        border: isActive
                          ? '1px solid rgba(255, 0, 46, 0.7)'
                          : '1px solid rgba(255, 255, 255, 0.08)',
                        background: isActive ? 'rgba(255, 0, 46, 0.16)' : 'rgba(255, 255, 255, 0.02)',
                        color: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.68)',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'border-color 0.2s ease, background 0.2s ease, color 0.2s ease',
                        overflow: 'hidden',
                      }}
                    >
                      <span style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 7,
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 12,
                        fontWeight: isActive ? 700 : 500,
                      }}>
                        <span style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 10,
                          color: isActive ? '#FF002E' : 'rgba(255, 0, 46, 0.7)',
                          fontWeight: 700,
                        }}>
                          {cat.num}
                        </span>
                        {cat.short}
                      </span>
                      <span style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 9.5,
                        color: isActive ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.35)',
                      }}>
                        {cat.skills.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Sync Progress Bar */}
              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{
                  height: 3,
                  width: '100%',
                  borderRadius: 99,
                  background: 'rgba(255, 255, 255, 0.08)',
                  overflow: 'hidden',
                }}>
                  <Motion.div
                    animate={{ width: `${((displayIdx + 1) / SKILL_CATEGORIES.length) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                    style={{
                      height: '100%',
                      background: 'linear-gradient(90deg, #9E001C, #FF002E)',
                      boxShadow: '0 0 10px #FF002E',
                      borderRadius: 99,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ═══ RIGHT COLUMN: ALTERNATING ROTATED STACKING SKILL CARDS ═══ */}
          <div className="skills-stack-right">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const rotDeg = ROTATIONS[idx % ROTATIONS.length];
              const isCardActive = displayIdx === idx;
              const CardIcon = cat.icon;

              return (
                <React.Fragment key={cat.num}>
                  {/* Non-sticky flow anchor so scroll tracking & click-to-scroll never drift */}
                  <div
                    ref={(el) => {
                      anchorRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    style={{ height: 0, pointerEvents: 'none' }}
                  />

                  <div
                    className="skill-stack-card"
                    style={{
                      position: 'sticky',
                      top: `calc(90px + ${idx * 18}px)`,
                      background: '#180407',
                      border: isCardActive
                        ? '1px solid rgba(255, 0, 46, 0.65)'
                        : '1px solid rgba(255, 0, 46, 0.25)',
                      borderRadius: 28,
                      padding: 'clamp(26px, 3.5vw, 38px)',
                      marginBottom: 48,
                      minHeight: 'clamp(380px, 50vh, 480px)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: isCardActive
                        ? '0 30px 70px rgba(0, 0, 0, 0.9), 0 0 35px rgba(255, 0, 46, 0.22)'
                        : '0 30px 70px rgba(0, 0, 0, 0.88), 0 0 25px rgba(255, 0, 46, 0.12)',
                      transform: `rotate(${rotDeg}deg)`,
                      transformOrigin: 'center center',
                      transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      setHoveredIdx(idx);
                      e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)';
                      e.currentTarget.style.borderColor = '#FF002E';
                    }}
                    onMouseLeave={(e) => {
                      setHoveredIdx(null);
                      e.currentTarget.style.transform = `rotate(${rotDeg}deg) scale(1)`;
                      e.currentTarget.style.borderColor =
                        activeIdx === idx ? 'rgba(255, 0, 46, 0.65)' : 'rgba(255, 0, 46, 0.25)';
                    }}
                  >
                    <div>
                      {/* Card Header Row: Script Tag + Matching Icon Badge */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        marginBottom: 8,
                      }}>
                        <p style={{
                          fontFamily: "'Playfair Display', serif",
                          fontStyle: 'italic',
                          fontSize: 15,
                          color: '#FFFFFF',
                          fontWeight: 400,
                        }}>
                          {cat.tag}
                        </p>

                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '6px 10px',
                          borderRadius: 999,
                          background: isCardActive ? 'rgba(255, 0, 46, 0.16)' : 'rgba(255, 255, 255, 0.04)',
                          border: isCardActive
                            ? '1px solid rgba(255, 0, 46, 0.5)'
                            : '1px solid rgba(255, 255, 255, 0.08)',
                          transition: 'all 0.3s ease',
                        }}>
                          <CardIcon size={14} color="#FF002E" />
                          <span style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 10,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: isCardActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.6)',
                            fontWeight: 600,
                          }}>
                            {cat.short}
                          </span>
                        </div>
                      </div>

                      {/* Card Number & Title */}
                      <h3 style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 'clamp(22px, 2.6vw, 32px)',
                        fontWeight: 900,
                        color: '#FF002E',
                        marginBottom: 10,
                        lineHeight: 1.15,
                        letterSpacing: '-0.02em',
                      }}>
                        {cat.num}. {cat.title}
                      </h3>

                      {/* Description */}
                      <p style={{
                        fontSize: 14,
                        lineHeight: 1.6,
                        color: 'rgba(255, 255, 255, 0.75)',
                        marginBottom: 14,
                        fontWeight: 400,
                      }}>
                        {cat.desc}
                      </p>
                    </div>

                    {/* Bulleted Skill Items List */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                      gap: '8px 16px',
                    }}>
                      {cat.skills.map((skill) => (
                        <div
                          key={skill}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            fontSize: 14,
                            fontFamily: "'Inter', sans-serif",
                            color: 'rgba(255, 255, 255, 0.9)',
                            fontWeight: 500,
                            lineHeight: 1.4,
                          }}
                        >
                          <span style={{ color: '#FF002E', fontSize: 16, lineHeight: 1 }}>•</span>
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
