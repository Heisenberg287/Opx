import { useState, useEffect, useRef } from 'react'
import './index.css'

/* ── tiny helpers ── */
const STAR_COUNT = 80
const PARTICLES = [
  { color: '#4ade80', delay: 0, left: '10%', duration: 12 },
  { color: '#facc15', delay: 3, left: '25%', duration: 18 },
  { color: '#4ade80', delay: 6, left: '45%', duration: 14 },
  { color: '#60a5fa', delay: 1, left: '65%', duration: 20 },
  { color: '#facc15', delay: 8, left: '80%', duration: 16 },
  { color: '#4ade80', delay: 4, left: '90%', duration: 13 },
]

function Stars() {
  const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 4,
    duration: Math.random() * 3 + 2,
  }))
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationName: 'twinkle',
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
          }}
        />
      ))}
    </div>
  )
}

/* ── Floating particles ── */
function Particles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            bottom: '-20px',
            left: p.left,
            width: '6px',
            height: '6px',
            borderRadius: '1px',
            background: p.color,
            opacity: 0.6,
            animation: `particle-float ${p.duration}s ${p.delay}s linear infinite`,
          }}
        />
      ))}
    </div>
  )
}

/* ── Navbar ── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Home', 'Features', 'Store', 'Leaderboard', 'Vote', 'Discord']

  return (
    <nav
      className="nav-blur fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(8,13,24,0.92)' : 'rgba(8,13,24,0.4)',
        borderBottom: scrolled ? '1px solid rgba(74,222,128,0.15)' : '1px solid transparent',
        padding: '0 24px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', height: 64, gap: 32 }}>
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <GrassBlock size={32} />
          <span className="font-pixel" style={{ fontSize: 11, color: '#4ade80', letterSpacing: 1 }}>
            CraftMC
          </span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 4, marginLeft: 'auto', alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              style={{
                color: '#94a3b8',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 500,
                padding: '6px 14px',
                borderRadius: 8,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.target.style.color = '#4ade80'; e.target.style.background = 'rgba(74,222,128,0.08)' }}
              onMouseLeave={e => { e.target.style.color = '#94a3b8'; e.target.style.background = 'transparent' }}
            >
              {l}
            </a>
          ))}
          <a
            href="#store"
            className="btn-glow-green"
            style={{
              marginLeft: 8,
              background: 'linear-gradient(135deg,#4ade80,#16a34a)',
              color: '#0a0f1e',
              fontWeight: 700,
              fontSize: 13,
              padding: '8px 20px',
              borderRadius: 8,
              textDecoration: 'none',
            }}
          >
            Play Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#4ade80', fontSize: 24 }}
          className="mobile-menu-btn"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          background: 'rgba(8,13,24,0.98)',
          borderTop: '1px solid rgba(74,222,128,0.15)',
          padding: '16px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}>
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{ color: '#94a3b8', textDecoration: 'none', padding: '10px 0', fontSize: 15, borderBottom: '1px solid rgba(255,255,255,0.05)' }}
            >
              {l}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .mobile-menu-btn { display: none !important; } }
        @media (max-width: 767px) { .desktop-nav { display: none !important; } }
      `}</style>
    </nav>
  )
}

/* ── Minecraft block SVG ── */
function GrassBlock({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className="pixel-art" xmlns="http://www.w3.org/2000/svg">
      {/* top grass */}
      <rect x="0" y="0" width="16" height="5" fill="#5a9e3e" />
      <rect x="1" y="0" width="14" height="1" fill="#6bbf47" />
      <rect x="2" y="1" width="2" height="1" fill="#6bbf47" />
      <rect x="8" y="1" width="3" height="1" fill="#6bbf47" />
      {/* dirt */}
      <rect x="0" y="5" width="16" height="11" fill="#8B5E3C" />
      <rect x="1" y="6" width="2" height="2" fill="#7a5230" />
      <rect x="6" y="8" width="2" height="2" fill="#7a5230" />
      <rect x="11" y="6" width="3" height="2" fill="#7a5230" />
      <rect x="3" y="11" width="2" height="2" fill="#7a5230" />
      <rect x="9" y="12" width="3" height="1" fill="#7a5230" />
      {/* top grass side blend */}
      <rect x="0" y="4" width="16" height="2" fill="#6b8e4e" />
    </svg>
  )
}

function DiamondIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className="pixel-art" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="1" width="2" height="1" fill="#5de8f8" />
      <rect x="5" y="1" width="4" height="1" fill="#7ef5ff" />
      <rect x="9" y="1" width="2" height="1" fill="#5de8f8" />
      <rect x="1" y="2" width="2" height="1" fill="#5de8f8" />
      <rect x="3" y="2" width="4" height="1" fill="#7ef5ff" />
      <rect x="7" y="2" width="4" height="1" fill="#5de8f8" />
      <rect x="9" y="2" width="2" height="1" fill="#3bbcd4" />
      <rect x="0" y="3" width="1" height="3" fill="#5de8f8" />
      <rect x="1" y="3" width="7" height="3" fill="#7ef5ff" />
      <rect x="8" y="3" width="4" height="3" fill="#5de8f8" />
      <rect x="12" y="3" width="1" height="3" fill="#3bbcd4" />
      <rect x="1" y="6" width="5" height="1" fill="#7ef5ff" />
      <rect x="6" y="6" width="5" height="1" fill="#5de8f8" />
      <rect x="1" y="7" width="3" height="2" fill="#5de8f8" />
      <rect x="4" y="7" width="4" height="3" fill="#3bbcd4" />
      <rect x="8" y="7" width="3" height="2" fill="#2a9ab0" />
      <rect x="3" y="9" width="2" height="2" fill="#3bbcd4" />
      <rect x="7" y="9" width="2" height="2" fill="#2a9ab0" />
      <rect x="4" y="11" width="1" height="2" fill="#2a9ab0" />
      <rect x="5" y="12" width="3" height="1" fill="#1d7a8a" />
      <rect x="6" y="13" width="1" height="1" fill="#1d7a8a" />
    </svg>
  )
}

function SwordIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className="pixel-art" xmlns="http://www.w3.org/2000/svg">
      <rect x="7" y="1" width="2" height="2" fill="#e2e8f0" />
      <rect x="7" y="3" width="2" height="2" fill="#cbd5e1" />
      <rect x="7" y="5" width="2" height="2" fill="#e2e8f0" />
      <rect x="7" y="7" width="2" height="2" fill="#cbd5e1" />
      <rect x="7" y="9" width="2" height="2" fill="#e2e8f0" />
      <rect x="5" y="10" width="2" height="2" fill="#94a3b8" />
      <rect x="9" y="10" width="2" height="2" fill="#94a3b8" />
      <rect x="7" y="11" width="2" height="2" fill="#facc15" />
      <rect x="6" y="12" width="4" height="1" fill="#f59e0b" />
      <rect x="7" y="13" width="2" height="2" fill="#92400e" />
    </svg>
  )
}

function CrownIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className="pixel-art" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="4" width="1" height="1" fill="#facc15" />
      <rect x="1" y="5" width="1" height="1" fill="#facc15" />
      <rect x="2" y="6" width="1" height="1" fill="#facc15" />
      <rect x="7" y="1" width="2" height="1" fill="#fbbf24" />
      <rect x="7" y="2" width="2" height="4" fill="#facc15" />
      <rect x="14" y="4" width="1" height="1" fill="#facc15" />
      <rect x="14" y="5" width="1" height="1" fill="#facc15" />
      <rect x="13" y="6" width="1" height="1" fill="#facc15" />
      <rect x="1" y="6" width="14" height="5" fill="#facc15" />
      <rect x="2" y="7" width="2" height="2" fill="#fde68a" />
      <rect x="7" y="7" width="2" height="2" fill="#fde68a" />
      <rect x="12" y="7" width="2" height="2" fill="#fde68a" />
      <rect x="1" y="11" width="14" height="2" fill="#f59e0b" />
      <rect x="3" y="10" width="1" height="1" fill="#ef4444" />
      <rect x="8" y="10" width="1" height="1" fill="#3b82f6" />
      <rect x="13" y="10" width="1" height="1" fill="#ef4444" />
    </svg>
  )
}

function ShieldIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className="pixel-art" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="1" width="10" height="2" fill="#3b82f6" />
      <rect x="2" y="3" width="12" height="2" fill="#3b82f6" />
      <rect x="1" y="5" width="14" height="4" fill="#3b82f6" />
      <rect x="2" y="9" width="12" height="2" fill="#3b82f6" />
      <rect x="3" y="11" width="10" height="2" fill="#3b82f6" />
      <rect x="5" y="13" width="6" height="1" fill="#3b82f6" />
      <rect x="7" y="14" width="2" height="1" fill="#3b82f6" />
      {/* cross emblem */}
      <rect x="7" y="3" width="2" height="7" fill="#e2e8f0" />
      <rect x="5" y="5" width="6" height="2" fill="#e2e8f0" />
    </svg>
  )
}

function ChestIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className="pixel-art" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="2" width="14" height="5" fill="#92400e" />
      <rect x="2" y="3" width="12" height="3" fill="#b45309" />
      <rect x="6" y="3" width="4" height="3" fill="#facc15" />
      <rect x="1" y="7" width="14" height="7" fill="#92400e" />
      <rect x="2" y="8" width="12" height="5" fill="#b45309" />
      <rect x="6" y="9" width="4" height="3" fill="#facc15" />
      <rect x="7" y="10" width="2" height="1" fill="#78350f" />
      <rect x="1" y="7" width="14" height="1" fill="#78350f" />
    </svg>
  )
}

/* ── Hero Section ── */
function Hero() {
  const [copied, setCopied] = useState(false)

  const copyIP = () => {
    navigator.clipboard.writeText('play.craftmc.net').catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="home" className="hero-bg" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '100px 24px 60px' }}>
      {/* Animated grid lines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden',
        backgroundImage: 'linear-gradient(rgba(74,222,128,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div style={{ maxWidth: 900, width: '100%', textAlign: 'center', position: 'relative', zIndex: 2 }}>

        {/* Server status badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.25)', borderRadius: 999, padding: '6px 18px', marginBottom: 32 }}>
          <div className="ping-dot" />
          <span style={{ fontSize: 13, color: '#86efac', fontWeight: 600 }}>Server Online</span>
          <span style={{ fontSize: 13, color: '#4ade80', fontWeight: 700 }}>1,247 Players</span>
        </div>

        {/* Main heading */}
        <div className="animate-fadeInUp" style={{ animationDelay: '0.1s', opacity: 0 }}>
          <h1 className="font-pixel shimmer-text" style={{ fontSize: 'clamp(22px, 5vw, 48px)', lineHeight: 1.5, marginBottom: 8 }}>
            CraftMC
          </h1>
          <h2 className="font-pixel" style={{ fontSize: 'clamp(10px, 2.5vw, 18px)', color: '#475569', letterSpacing: 2, marginBottom: 24 }}>
            NETWORK
          </h2>
        </div>

        <div className="animate-fadeInUp" style={{ animationDelay: '0.25s', opacity: 0 }}>
          <p style={{ fontSize: 'clamp(16px, 2.5vw, 22px)', color: '#94a3b8', lineHeight: 1.7, maxWidth: 640, margin: '0 auto 16px' }}>
            The ultimate Minecraft survival experience. Custom plugins, epic events, friendly community — your adventure starts here.
          </p>
          <p style={{ fontSize: 14, color: '#64748b', marginBottom: 40 }}>
            Java & Bedrock • 1.20+ • 99.9% Uptime
          </p>
        </div>

        {/* IP Box */}
        <div className="animate-fadeInUp" style={{ animationDelay: '0.4s', opacity: 0 }}>
          <div
            className="ip-box"
            onClick={copyIP}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 16, padding: '14px 24px', cursor: 'pointer', marginBottom: 32, borderRadius: 12 }}
          >
            <span style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>Server IP</span>
            <code style={{ fontSize: 'clamp(14px, 2vw, 20px)', fontWeight: 700, color: '#4ade80', letterSpacing: 1, fontFamily: 'monospace', background: 'none', padding: 0 }}>
              play.craftmc.net
            </code>
            <button style={{ background: 'rgba(74,222,128,0.15)', border: '1px solid rgba(74,222,128,0.3)', borderRadius: 6, padding: '4px 12px', color: copied ? '#4ade80' : '#94a3b8', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="animate-fadeInUp" style={{ animationDelay: '0.5s', opacity: 0, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64 }}>
          <a
            href="#store"
            className="btn-glow-green"
            style={{ background: 'linear-gradient(135deg,#4ade80,#16a34a)', color: '#0a0f1e', fontWeight: 800, fontSize: 15, padding: '14px 36px', borderRadius: 10, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            <span>⚔️</span> Start Playing
          </a>
          <a
            href="#features"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#e2e8f0', fontWeight: 600, fontSize: 15, padding: '14px 36px', borderRadius: 10, textDecoration: 'none', transition: 'all 0.3s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
          >
            Explore Features
          </a>
        </div>

        {/* Floating Minecraft blocks */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap' }}>
          <div className="animate-float" style={{ animationDelay: '0s' }}>
            <GrassBlock size={52} />
          </div>
          <div className="animate-float" style={{ animationDelay: '0.6s' }}>
            <DiamondIcon size={52} />
          </div>
          <div className="animate-float" style={{ animationDelay: '1.2s' }}>
            <SwordIcon size={52} />
          </div>
          <div className="animate-float" style={{ animationDelay: '0.3s' }}>
            <ChestIcon size={52} />
          </div>
          <div className="animate-float" style={{ animationDelay: '0.9s' }}>
            <CrownIcon size={52} />
          </div>
        </div>

        {/* Scroll arrow */}
        <div style={{ marginTop: 48, color: '#334155', fontSize: 22, animation: 'float 2s ease-in-out infinite' }}>↓</div>
      </div>
    </section>
  )
}

/* ── Stats Bar ── */
function StatsBar() {
  const stats = [
    { label: 'Players Online', value: '1,247', icon: '🟢' },
    { label: 'Total Registered', value: '284,591', icon: '👥' },
    { label: 'Uptime', value: '99.9%', icon: '⚡' },
    { label: 'Worlds Generated', value: '4,830', icon: '🌍' },
    { label: 'Discord Members', value: '48,200', icon: '💬' },
  ]
  return (
    <div style={{ background: 'rgba(74,222,128,0.05)', borderTop: '1px solid rgba(74,222,128,0.12)', borderBottom: '1px solid rgba(74,222,128,0.12)', padding: '20px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 20 }}>
        {stats.map(s => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 22 }}>{s.icon}</div>
            <div style={{ fontSize: 'clamp(18px, 2.5vw, 26px)', fontWeight: 800, color: '#4ade80' }}>{s.value}</div>
            <div style={{ fontSize: 12, color: '#64748b', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Features ── */
function Features() {
  const features = [
    {
      icon: <SwordIcon size={44} />,
      title: 'Custom PvP',
      desc: 'Fully custom combat system with unique abilities, ranked arenas, seasonal tournaments, and exclusive rewards for top fighters.',
      tag: 'Popular',
      tagColor: '#4ade80',
    },
    {
      icon: <GrassBlock size={44} />,
      title: 'Survival+',
      desc: 'Enhanced vanilla survival with land claiming, grief protection, custom biomes, and hundreds of quality-of-life improvements.',
      tag: 'New',
      tagColor: '#60a5fa',
    },
    {
      icon: <DiamondIcon size={44} />,
      title: 'Economy',
      desc: 'Player-driven economy with auction houses, player shops, stocks, and a dynamic trading system powered by real supply & demand.',
      tag: 'Economy',
      tagColor: '#a78bfa',
    },
    {
      icon: <CrownIcon size={44} />,
      title: 'Factions',
      desc: 'Build your empire, forge alliances, wage wars and conquer territory in our intense faction battles with weekly warzones.',
      tag: 'Competitive',
      tagColor: '#f87171',
    },
    {
      icon: <ShieldIcon size={44} />,
      title: 'Skyblock',
      desc: 'Start with a tiny island and build something incredible. Custom challenges, island leveling, and a thriving island community.',
      tag: 'Chill',
      tagColor: '#34d399',
    },
    {
      icon: <ChestIcon size={44} />,
      title: 'Mini-Games',
      desc: 'BedWars, SkyWars, BuildBattle, Spleef, Hide & Seek, and 15+ more games. New game modes added every month.',
      tag: 'Fun',
      tagColor: '#fbbf24',
    },
  ]

  return (
    <section id="features" className="section-green-tint" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="font-pixel" style={{ fontSize: 10, color: '#4ade80', letterSpacing: 3, textTransform: 'uppercase' }}>Game Modes</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, marginTop: 12, marginBottom: 16 }}>
            Epic <span className="shimmer-text">Adventures</span> Await
          </h2>
          <p style={{ color: '#64748b', fontSize: 16, maxWidth: 520, margin: '0 auto' }}>
            From intense PvP battles to peaceful skyblock islands — there's something for every type of player.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          {features.map(f => (
            <div
              key={f.title}
              className="glass-card"
              style={{ borderRadius: 16, padding: 28, cursor: 'pointer', transition: 'all 0.3s', position: 'relative', overflow: 'hidden' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ position: 'absolute', top: 16, right: 16, background: `${f.tagColor}22`, border: `1px solid ${f.tagColor}55`, borderRadius: 999, padding: '3px 10px', fontSize: 11, fontWeight: 700, color: f.tagColor }}>
                {f.tag}
              </div>
              <div style={{ marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, color: '#f1f5f9' }}>{f.title}</h3>
              <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
              <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 6, color: '#4ade80', fontSize: 13, fontWeight: 600 }}>
                <span>Play now</span>
                <span style={{ transition: 'transform 0.2s' }}>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Store / Ranks ── */
function Store() {
  const [selected, setSelected] = useState(1)
  const tiers = [
    {
      name: 'VIP',
      price: '$4.99',
      color: '#4ade80',
      glow: 'rgba(74,222,128,0.3)',
      perks: ['Custom /nick command', 'Access to /fly in spawn', '2x Vote rewards', 'Exclusive VIP chat prefix', '5 Home slots', 'Cosmetic particle effects'],
      icon: '🌿',
    },
    {
      name: 'MVP',
      price: '$9.99',
      color: '#60a5fa',
      glow: 'rgba(96,165,250,0.3)',
      popular: true,
      perks: ['Everything in VIP', '/fly in all worlds', '3x Vote rewards', 'Color chat formatting', '15 Home slots', 'Exclusive MVP kit', 'Priority queue access', 'Monthly mystery crate'],
      icon: '💎',
    },
    {
      name: 'LEGEND',
      price: '$19.99',
      color: '#facc15',
      glow: 'rgba(250,204,21,0.3)',
      perks: ['Everything in MVP', 'Unlimited homes', 'Custom join messages', '5x Vote rewards', 'World edit (limited)', 'Exclusive LEGEND armor set', 'Early access to new modes', 'Monthly special event'],
      icon: '👑',
    },
  ]

  return (
    <section id="store" className="section-dark" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="font-pixel" style={{ fontSize: 10, color: '#facc15', letterSpacing: 3 }}>STORE</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, marginTop: 12, marginBottom: 16 }}>
            Unlock <span style={{ color: '#facc15', textShadow: '0 0 20px rgba(250,204,21,0.5)' }}>Premium</span> Perks
          </h2>
          <p style={{ color: '#64748b', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>
            Support the server and unlock exclusive features. All purchases are permanent.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {tiers.map((t, i) => (
            <div
              key={t.name}
              onClick={() => setSelected(i)}
              className="glass-card"
              style={{
                borderRadius: 20,
                padding: 32,
                cursor: 'pointer',
                transition: 'all 0.3s',
                position: 'relative',
                border: selected === i ? `1px solid ${t.color}` : '1px solid rgba(255,255,255,0.08)',
                boxShadow: selected === i ? `0 0 30px ${t.glow}` : 'none',
                transform: t.popular ? 'scale(1.04)' : 'scale(1)',
              }}
            >
              {t.popular && (
                <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#facc15,#f59e0b)', color: '#0a0f1e', fontWeight: 800, fontSize: 11, padding: '4px 16px', borderRadius: 999 }}>
                  MOST POPULAR
                </div>
              )}
              <div style={{ fontSize: 36, marginBottom: 12 }}>{t.icon}</div>
              <div className="font-pixel" style={{ fontSize: 14, color: t.color, marginBottom: 8 }}>{t.name}</div>
              <div style={{ fontSize: 36, fontWeight: 800, color: '#f1f5f9', marginBottom: 4 }}>{t.price}</div>
              <div style={{ fontSize: 13, color: '#475569', marginBottom: 24 }}>one-time purchase</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
                {t.perks.map(p => (
                  <div key={p} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: '#94a3b8' }}>
                    <span style={{ color: t.color, flexShrink: 0, marginTop: 1 }}>✓</span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
              <button
                style={{
                  width: '100%',
                  background: selected === i ? `linear-gradient(135deg, ${t.color}, ${t.color}cc)` : 'rgba(255,255,255,0.06)',
                  border: `1px solid ${t.color}55`,
                  color: selected === i ? '#0a0f1e' : t.color,
                  fontWeight: 700,
                  fontSize: 15,
                  padding: '13px 0',
                  borderRadius: 10,
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
              >
                Get {t.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Leaderboard ── */
function Leaderboard() {
  const players = [
    { rank: 1, name: 'SteveMaster99', kills: 12847, wins: 2341, playtime: '1,240h', badge: '👑' },
    { rank: 2, name: 'DiamondSlayer', kills: 11203, wins: 2018, playtime: '1,102h', badge: '💎' },
    { rank: 3, name: 'CreeperKing', kills: 9876, wins: 1875, playtime: '987h', badge: '⚔️' },
    { rank: 4, name: 'NightcoreAlex', kills: 8540, wins: 1644, playtime: '876h', badge: '🏆' },
    { rank: 5, name: 'EnderDragon_X', kills: 7291, wins: 1402, playtime: '743h', badge: '🔥' },
    { rank: 6, name: 'BlockBuilderPro', kills: 6812, wins: 1203, playtime: '692h', badge: '🌟' },
    { rank: 7, name: 'MinecraftLegend', kills: 5934, wins: 1087, playtime: '614h', badge: '⚡' },
    { rank: 8, name: 'PixelWarrior', kills: 5218, wins: 978, playtime: '541h', badge: '🎮' },
  ]

  const rankColors = { 1: '#facc15', 2: '#e2e8f0', 3: '#cd7c2f' }

  return (
    <section id="leaderboard" className="section-green-tint" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="font-pixel" style={{ fontSize: 10, color: '#4ade80', letterSpacing: 3 }}>RANKINGS</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, marginTop: 12, marginBottom: 16 }}>
            Top <span className="shimmer-text">Players</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>Climb the ranks and prove your worth. Leaderboards reset monthly.</p>
        </div>

        {/* tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, justifyContent: 'center', flexWrap: 'wrap' }}>
          {['Overall', 'PvP', 'Survival', 'Skyblock', 'Factions'].map((tab, i) => (
            <button
              key={tab}
              style={{
                background: i === 0 ? 'rgba(74,222,128,0.15)' : 'rgba(255,255,255,0.04)',
                border: i === 0 ? '1px solid rgba(74,222,128,0.4)' : '1px solid rgba(255,255,255,0.08)',
                color: i === 0 ? '#4ade80' : '#64748b',
                padding: '7px 18px',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* table */}
        <div className="glass-card" style={{ borderRadius: 16, overflow: 'hidden' }}>
          {/* header */}
          <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 110px 110px 110px', padding: '14px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.2)' }}>
            {['Rank', 'Player', 'Kills', 'Wins', 'Playtime'].map(h => (
              <span key={h} style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</span>
            ))}
          </div>
          {players.map((p, idx) => (
            <div
              key={p.name}
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr 110px 110px 110px',
                padding: '16px 24px',
                borderBottom: idx < players.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                background: p.rank <= 3 ? `rgba(${p.rank === 1 ? '250,204,21' : p.rank === 2 ? '226,232,240' : '205,124,47'},0.03)` : 'transparent',
                transition: 'background 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(74,222,128,0.04)'}
              onMouseLeave={e => e.currentTarget.style.background = p.rank <= 3 ? `rgba(${p.rank === 1 ? '250,204,21' : p.rank === 2 ? '226,232,240' : '205,124,47'},0.03)` : 'transparent'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: rankColors[p.rank] || '#475569' }}>#{p.rank}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `hsl(${p.rank * 40}, 60%, 40%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
                  {p.badge}
                </div>
                <span style={{ fontWeight: 700, color: '#e2e8f0', fontSize: 14 }}>{p.name}</span>
              </div>
              <span style={{ fontSize: 14, color: '#94a3b8', display: 'flex', alignItems: 'center' }}>{p.kills.toLocaleString()}</span>
              <span style={{ fontSize: 14, color: '#94a3b8', display: 'flex', alignItems: 'center' }}>{p.wins.toLocaleString()}</span>
              <span style={{ fontSize: 14, color: '#94a3b8', display: 'flex', alignItems: 'center' }}>{p.playtime}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Vote ── */
function Vote() {
  const sites = [
    { name: 'Minecraft Server List', url: '#', votes: '14,230', reward: 'Mystery Box + $500 in-game cash', icon: '📋' },
    { name: 'TopG Servers', url: '#', votes: '9,812', reward: 'XP Boost (1 hour) + Rare Crate Key', icon: '🏆' },
    { name: 'Planet Minecraft', url: '#', votes: '7,451', reward: '$250 in-game cash + 30min fly', icon: '🌍' },
    { name: 'MC Server Listing', url: '#', votes: '5,920', reward: 'Vote Points (redeemable in /vote shop)', icon: '⭐' },
  ]

  return (
    <section id="vote" className="section-dark" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="font-pixel" style={{ fontSize: 10, color: '#4ade80', letterSpacing: 3 }}>VOTE & EARN</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, marginTop: 12, marginBottom: 16 }}>
            Vote for <span className="shimmer-text">Free Rewards</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>
            Support the server by voting and get rewarded! Votes reset every 24 hours.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 18 }}>
          {sites.map(s => (
            <a
              key={s.name}
              href={s.url}
              className="glass-card"
              style={{ borderRadius: 14, padding: '20px 24px', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 18, transition: 'all 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: 32, flexShrink: 0 }}>{s.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: '#e2e8f0', fontSize: 15, marginBottom: 4 }}>{s.name}</div>
                <div style={{ fontSize: 12, color: '#4ade80', marginBottom: 2 }}>🎁 {s.reward}</div>
                <div style={{ fontSize: 11, color: '#475569' }}>Total votes: {s.votes}</div>
              </div>
              <div style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)', borderRadius: 8, padding: '7px 16px', color: '#4ade80', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
                Vote →
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Discord / Community ── */
function Community() {
  return (
    <section id="discord" style={{ padding: '100px 24px', background: 'linear-gradient(135deg, #080d18 0%, #0a0f1e 50%, #080d18 100%)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <div
          className="glass-card"
          style={{ borderRadius: 24, padding: 'clamp(32px,6vw,72px) clamp(24px,5vw,64px)', position: 'relative', overflow: 'hidden', border: '1px solid rgba(88,101,242,0.3)' }}
        >
          {/* Discord glow */}
          <div style={{ position: 'absolute', top: -60, left: '50%', transform: 'translateX(-50%)', width: 300, height: 200, background: 'radial-gradient(ellipse, rgba(88,101,242,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

          <div style={{ fontSize: 64, marginBottom: 20 }}>💬</div>
          <h2 style={{ fontSize: 'clamp(26px,4vw,42px)', fontWeight: 800, marginBottom: 16 }}>
            Join our <span style={{ color: '#5865F2', textShadow: '0 0 20px rgba(88,101,242,0.6)' }}>Discord</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: 16, maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.7 }}>
            48,200+ members. Get support, find teammates, participate in giveaways, and stay up-to-date with server announcements.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
            {['#general', '#announcements', '#giveaways', '#support', '#suggestions'].map(ch => (
              <span key={ch} style={{ background: 'rgba(88,101,242,0.1)', border: '1px solid rgba(88,101,242,0.3)', borderRadius: 6, padding: '5px 12px', fontSize: 13, color: '#818cf8' }}>{ch}</span>
            ))}
          </div>
          <a
            href="#"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#5865F2', color: 'white', fontWeight: 700, fontSize: 16, padding: '14px 36px', borderRadius: 12, textDecoration: 'none', boxShadow: '0 0 30px rgba(88,101,242,0.4)', transition: 'all 0.3s' }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 50px rgba(88,101,242,0.6)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 30px rgba(88,101,242,0.4)'}
          >
            <svg width="22" height="22" viewBox="0 0 71 55" fill="none">
              <path d="M60.1 4.9A58.5 58.5 0 0 0 45.6.7a40.5 40.5 0 0 0-1.8 3.7 54.1 54.1 0 0 0-16.4 0A37.3 37.3 0 0 0 25.6.7a58.3 58.3 0 0 0-14.5 4.2C1.6 18.1-1 31.1.3 43.9a58.9 58.9 0 0 0 18 9.1 42.7 42.7 0 0 0 3.7-6 38.3 38.3 0 0 1-6-2.9l1.4-1.1a41.9 41.9 0 0 0 36.2 0l1.5 1.1a38.3 38.3 0 0 1-6 2.9 42.4 42.4 0 0 0 3.7 6 58.7 58.7 0 0 0 18-9.1c1.5-14.9-2.5-27.8-10.7-38.9ZM23.7 36.2c-3.5 0-6.4-3.3-6.4-7.2 0-4 2.8-7.2 6.4-7.2s6.5 3.2 6.4 7.2c0 4-2.8 7.2-6.4 7.2Zm23.6 0c-3.5 0-6.4-3.3-6.4-7.2 0-4 2.8-7.2 6.4-7.2s6.5 3.2 6.4 7.2c0 4-2.8 7.2-6.4 7.2Z" fill="currentColor" />
            </svg>
            Join Discord Server
          </a>
        </div>
      </div>
    </section>
  )
}

/* ── Scrolling banner ── */
function ScrollBanner() {
  const items = ['⚔️ PvP Tournaments', '💎 Survival+', '🏰 Factions', '☁️ Skyblock', '🎮 Mini-Games', '👑 Ranked Arenas', '🌍 Custom World', '🎁 Daily Rewards', '⚡ Events', '🏆 Leaderboards']
  const doubled = [...items, ...items]
  return (
    <div style={{ overflow: 'hidden', borderTop: '1px solid rgba(74,222,128,0.1)', borderBottom: '1px solid rgba(74,222,128,0.1)', background: 'rgba(74,222,128,0.03)', padding: '12px 0' }}>
      <div className="animate-marquee" style={{ display: 'flex', gap: 0, whiteSpace: 'nowrap', width: 'max-content' }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ padding: '0 28px', fontSize: 13, fontWeight: 600, color: '#334155' }}>
            {item} <span style={{ color: '#1e293b', marginLeft: 28 }}>•</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── Footer ── */
function Footer() {
  return (
    <footer style={{ background: '#050810', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '56px 24px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <GrassBlock size={32} />
              <span className="font-pixel" style={{ fontSize: 11, color: '#4ade80' }}>CraftMC</span>
            </div>
            <p style={{ color: '#475569', fontSize: 14, lineHeight: 1.7, maxWidth: 220 }}>
              The best Minecraft server network. Join thousands of players daily.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              {['Discord', 'Twitter', 'YouTube', 'TikTok'].map(s => (
                <a key={s} href="#" style={{ width: 34, height: 34, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, textDecoration: 'none', color: 'white', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(74,222,128,0.1)'; e.currentTarget.style.borderColor = 'rgba(74,222,128,0.3)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
                >
                  {s === 'Discord' ? '💬' : s === 'Twitter' ? '🐦' : s === 'YouTube' ? '▶️' : '🎵'}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Play', links: ['Home', 'Game Modes', 'Leaderboard', 'Vote', 'Events'] },
            { title: 'Store', links: ['Ranks', 'Crate Keys', 'Cosmetics', 'Gift Cards', 'Bundles'] },
            { title: 'Support', links: ['Discord', 'Bug Reports', 'Rules', 'Ban Appeals', 'Contact'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontSize: 13, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>{col.title}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(l => (
                  <a key={l} href="#" style={{ color: '#475569', fontSize: 14, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#4ade80'}
                    onMouseLeave={e => e.target.style.color = '#475569'}
                  >{l}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: '#1e293b', fontSize: 13 }}>© 2026 CraftMC Network. Not affiliated with Mojang Studios.</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(l => (
              <a key={l} href="#" style={{ color: '#1e293b', fontSize: 13, textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#4ade80'}
                onMouseLeave={e => e.target.style.color = '#1e293b'}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ── Particle float keyframe (injected once) ── */
const particleStyle = `
@keyframes particle-float {
  0%   { transform: translateY(100vh) rotate(0deg); opacity: 0; }
  5%   { opacity: 0.7; }
  95%  { opacity: 0.7; }
  100% { transform: translateY(-120px) rotate(540deg); opacity: 0; }
}
`

/* ── App ── */
export default function App() {
  return (
    <>
      <style>{particleStyle}</style>
      <Stars />
      <Particles />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <StatsBar />
        <ScrollBanner />
        <Features />
        <Store />
        <Leaderboard />
        <Vote />
        <Community />
      </main>
      <Footer />
    </>
  )
}
