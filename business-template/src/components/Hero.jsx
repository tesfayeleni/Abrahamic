import businessInfo from '../data/businessInfo'

// Decorative cross SVG inline
function CrossOrnament({ size = 24, color = 'var(--gold)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="12" y1="2" x2="12" y2="22" stroke={color} strokeWidth="1" />
      <line x1="2" y1="8" x2="22" y2="8" stroke={color} strokeWidth="1" />
      <circle cx="12" cy="12" r="2" stroke={color} strokeWidth="1" fill="none" />
    </svg>
  )
}

export default function Hero() {
  const { hero, name, nameAmharic, stats, whatsapp } = businessInfo
  const wa = `https://wa.me/${whatsapp}?text=Hello, I'd like to enquire about wedding planning services.`

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${hero.image})` }}
      />

      {/* Layered overlays for depth */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(30,15,10,0.85) 0%, rgba(78,21,32,0.65) 50%, rgba(30,15,10,0.5) 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(30,15,10,0.9) 0%, transparent 60%)' }} />

      {/* Grain */}
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`
      }} />

      {/* Decorative border frame */}
      <div className="absolute inset-6 md:inset-10 pointer-events-none" style={{ border: '1px solid rgba(201,160,80,0.15)' }} />

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-12 pt-28 pb-16">

        {/* Badge */}
        <div className="flex items-center gap-3 mb-8" style={{ color: 'var(--gold-light)' }}>
          <div className="h-px w-8" style={{ background: 'var(--gold)' }} />
          <span className="text-xs tracking-widest uppercase font-light">{hero.badge}</span>
          <div className="h-px w-8" style={{ background: 'var(--gold)' }} />
        </div>

        {/* Cross ornament */}
        <div className="mb-6 opacity-70">
          <CrossOrnament size={32} />
        </div>

        {/* Amharic name */}
        <div
          className="font-display text-lg md:text-xl mb-2 font-light"
          style={{ color: 'rgba(250,245,238,0.5)', letterSpacing: '0.15em' }}
        >
          {nameAmharic}
        </div>

        {/* Main Headline */}
        <h1
          className="font-display font-light leading-[1.05] mb-3"
          style={{ color: 'var(--cream)', fontSize: 'clamp(2.8rem, 8vw, 6.5rem)' }}
        >
          {hero.headline_light}
        </h1>
        <h1
          className="font-display font-light italic leading-[1.05] mb-10"
          style={{ color: 'var(--gold-light)', fontSize: 'clamp(2.8rem, 8vw, 6.5rem)' }}
        >
          {hero.headline_italic}
        </h1>

        {/* Thin gold rule */}
        <div className="flex items-center gap-4 mb-10">
          <div className="h-px w-12" style={{ background: 'var(--gold)' }} />
          <CrossOrnament size={14} />
          <div className="h-px w-12" style={{ background: 'var(--gold)' }} />
        </div>

        {/* Sub description */}
        <p
          className="max-w-xl text-base md:text-lg font-light leading-relaxed mb-12"
          style={{ color: 'rgba(250,245,238,0.65)', fontFamily: 'Jost, sans-serif' }}
        >
          {businessInfo.description}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a href={`https://wa.me/${whatsapp}?text=Hello, I'd like to plan my wedding.`} target="_blank" rel="noopener noreferrer" className="btn-maroon">
            {hero.cta_primary}
          </a>
          <a href="#services" className="btn-ghost">
            {hero.cta_secondary}
          </a>
        </div>

        {/* Stats */}
        {stats && (
          <div className="mt-20 flex flex-wrap justify-center gap-12 md:gap-20">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div
                  className="font-display font-light"
                  style={{ color: 'var(--cream)', fontSize: '2.25rem' }}
                >
                  {s.value}
                </div>
                <div className="text-xs tracking-widest uppercase mt-1" style={{ color: 'rgba(201,160,80,0.7)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <div className="w-px h-12 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full"
            style={{
              background: 'linear-gradient(to bottom, var(--gold), transparent)',
              animation: 'scrollDown 2s ease-in-out infinite',
              height: '100%',
            }}
          />
        </div>
        <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(201,160,80,0.5)' }}>Scroll</span>
      </div>

      <style>{`
        @keyframes scrollDown {
          0%   { transform: translateY(-100%); opacity: 0; }
          30%  { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
