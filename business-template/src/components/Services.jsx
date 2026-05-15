import businessInfo from '../data/businessInfo'

export default function Services() {
  const { services, whatsapp } = businessInfo
  const wa = (title) => `https://wa.me/${whatsapp}?text=Hello, I'd like to enquire about your ${title} service.`

  return (
    <section id="services" className="section-pad" style={{ background: 'var(--cream)' }}>
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-20 reveal">
          <span className="section-label">What We Offer</span>
          <h2
            className="font-display font-light mb-4"
            style={{ color: 'var(--warm-dark)', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
          >
            Our Services
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-10" style={{ background: 'var(--gold)' }} />
            <div className="w-1 h-1 rounded-full" style={{ background: 'var(--gold)' }} />
            <div className="h-px w-10" style={{ background: 'var(--gold)' }} />
          </div>
        </div>

        {/* Services — alternating large + small layout */}
        <div className="space-y-5">

          {/* First row: large card */}
          <div
            className="reveal group relative overflow-hidden p-10 md:p-14 cursor-pointer transition-all duration-500 hover:shadow-2xl"
            style={{ background: 'white', border: '1px solid rgba(201,160,80,0.15)' }}
            onClick={() => window.open(wa(services[0].title), '_blank')}
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-display text-3xl" style={{ color: 'var(--gold)' }}>{services[0].icon}</span>
                <div className="h-px flex-1" style={{ background: 'rgba(201,160,80,0.2)' }} />
                <span className="text-xs tracking-widest uppercase font-light" style={{ color: 'var(--gold)' }}>
                  {services[0].price}
                </span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-light mb-4" style={{ color: 'var(--maroon)' }}>
                {services[0].title}
              </h3>
              <p className="text-base font-light leading-relaxed" style={{ color: 'var(--warm-soft)' }}>
                {services[0].description}
              </p>
            </div>
            {/* Hover arrow */}
            <div
              className="absolute right-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-4"
              style={{ color: 'var(--gold)' }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>

          {/* Second row: 2 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.slice(1, 3).map((s, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} group relative overflow-hidden p-8 md:p-10 cursor-pointer transition-all duration-500 hover:shadow-xl`}
                style={{ background: i === 0 ? 'var(--maroon)' : 'white', border: '1px solid rgba(201,160,80,0.15)' }}
                onClick={() => window.open(wa(s.title), '_blank')}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-display text-2xl" style={{ color: i === 0 ? 'var(--gold)' : 'var(--gold)' }}>{s.icon}</span>
                  <div className="h-px flex-1" style={{ background: i === 0 ? 'rgba(201,160,80,0.3)' : 'rgba(201,160,80,0.2)' }} />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-light mb-3" style={{ color: i === 0 ? 'var(--cream)' : 'var(--maroon)' }}>
                  {s.title}
                </h3>
                <p className="text-sm font-light leading-relaxed mb-6" style={{ color: i === 0 ? 'rgba(250,245,238,0.6)' : 'var(--warm-soft)' }}>
                  {s.description}
                </p>
                <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--gold)' }}>
                  {s.price}
                </span>
              </div>
            ))}
          </div>

          {/* Third row: 2 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.slice(3).map((s, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} group relative overflow-hidden p-8 md:p-10 cursor-pointer transition-all duration-500 hover:shadow-xl`}
                style={{ background: 'white', border: '1px solid rgba(201,160,80,0.15)' }}
                onClick={() => window.open(wa(s.title), '_blank')}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-display text-2xl" style={{ color: 'var(--gold)' }}>{s.icon}</span>
                  <div className="h-px flex-1" style={{ background: 'rgba(201,160,80,0.2)' }} />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-light mb-3" style={{ color: 'var(--maroon)' }}>
                  {s.title}
                </h3>
                <p className="text-sm font-light leading-relaxed mb-6" style={{ color: 'var(--warm-soft)' }}>
                  {s.description}
                </p>
                <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--gold)' }}>
                  {s.price}
                </span>
              </div>
            ))}
          </div>

        </div>

        {/* CTA under services */}
        <div className="text-center mt-16 reveal">
          <p className="text-sm font-light mb-6" style={{ color: 'var(--warm-soft)' }}>
            Every package is tailored. Let's begin with a conversation.
          </p>
          <a
            href={`https://wa.me/${whatsapp}?text=Hello, I'd like to enquire about your services.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-maroon"
          >
            Enquire via WhatsApp
          </a>
        </div>

      </div>
    </section>
  )
}
