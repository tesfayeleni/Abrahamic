import businessInfo from '../data/businessInfo'

export default function Services() {
  const { services, whatsapp } = businessInfo
  const whatsappLink = (service) =>
    `https://wa.me/${whatsapp}?text=Hi! I'm interested in ${service}.`

  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span
            className="text-xs font-medium tracking-widest uppercase mb-4 block"
            style={{ color: 'var(--accent)' }}
          >
            What We Offer
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-light text-stone-900 mb-4">
            Our Services
          </h2>
          <div
            className="w-12 h-px mx-auto"
            style={{ background: 'var(--accent)' }}
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <a
              key={i}
              href={whatsappLink(service.title)}
              target="_blank"
              rel="noopener noreferrer"
              className={`reveal reveal-delay-${(i % 4) + 1} group relative p-8 rounded-2xl border border-stone-100 bg-stone-50/50 hover:bg-white hover:shadow-xl hover:shadow-stone-200/60 transition-all duration-400 flex flex-col gap-4`}
            >
              {/* Icon */}
              <div
                className="text-2xl w-12 h-12 flex items-center justify-center rounded-xl transition-colors duration-300"
                style={{
                  color: 'var(--accent)',
                  background: 'var(--brand-50)',
                }}
              >
                {service.icon}
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className="font-display text-xl font-medium text-stone-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              {/* Price + CTA */}
              <div className="flex items-center justify-between mt-2 pt-4 border-t border-stone-100">
                <span
                  className="text-sm font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  {service.price}
                </span>
                <span className="text-xs text-stone-400 group-hover:text-stone-700 transition-colors flex items-center gap-1">
                  Book via WhatsApp
                  <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
