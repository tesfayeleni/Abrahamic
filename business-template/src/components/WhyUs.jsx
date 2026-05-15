import businessInfo from '../data/businessInfo'

export default function WhyUs() {
  const { pillars } = businessInfo

  return (
    <section
      className="relative py-16 md:py-20"
      style={{ background: 'var(--maroon)' }}
    >
      {/* Top edge line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }} />
      {/* Bottom edge line */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0">
          {pillars.map((p, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} flex flex-col items-center text-center px-8 ${
                i < pillars.length - 1 ? 'md:border-r' : ''
              }`}
              style={{ borderColor: 'rgba(201,160,80,0.2)' }}
            >
              <div
                className="font-display text-3xl mb-4"
                style={{ color: 'var(--gold)' }}
              >
                {p.symbol}
              </div>
              <h3
                className="font-display text-xl md:text-2xl font-light mb-3"
                style={{ color: 'var(--cream)' }}
              >
                {p.title}
              </h3>
              <p
                className="text-sm font-light leading-relaxed"
                style={{ color: 'rgba(250,245,238,0.55)' }}
              >
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
