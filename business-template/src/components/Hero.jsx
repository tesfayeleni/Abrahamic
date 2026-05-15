import businessInfo from '../data/businessInfo'

export default function Hero() {
  const { name, tagline, description, hero, stats, whatsapp } = businessInfo
  const whatsappLink = `https://wa.me/${whatsapp}?text=Hi! I'd like to book an appointment.`

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden grain"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${hero.image})` }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      {/* Decorative circle */}
      <div
        className="absolute -right-32 -top-32 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
        style={{ background: 'var(--accent)' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase mb-6 px-4 py-2 rounded-full border border-white/20 text-white/80 backdrop-blur-sm"
            style={{ animationDelay: '0ms' }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: 'var(--accent)' }}
            />
            {hero.badge}
          </div>

          {/* Headline */}
          <h1
            className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[0.95] mb-6"
            style={{ animationDelay: '100ms' }}
          >
            {name}
          </h1>

          {/* Tagline */}
          <p className="font-display text-xl md:text-2xl text-white/80 italic font-light mb-5 leading-relaxed">
            {tagline}
          </p>

          {/* Description */}
          <p className="text-white/65 text-base md:text-lg leading-relaxed mb-10 max-w-lg font-light">
            {description}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-center"
            >
              {hero.cta_primary}
            </a>
            <a
              href="#services"
              className="btn-outline text-white text-center"
            >
              {hero.cta_secondary}
            </a>
          </div>

          {/* Stats */}
          {stats && stats.length > 0 && (
            <div className="mt-16 flex flex-wrap gap-10">
              {stats.map((stat, i) => (
                <div key={i}>
                  <div className="font-display text-3xl md:text-4xl text-white font-medium">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/50 tracking-widest uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
