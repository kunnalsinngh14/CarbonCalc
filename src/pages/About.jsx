import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const globalStats = [
    {
      icon: 'cloud',
      value: '421',
      unit: 'ppm',
      label: 'CO₂ Levels',
      description: 'Current atmospheric carbon dioxide concentration',
      color: '#D4A574',
    },
    {
      icon: 'thermostat',
      value: '1.1',
      unit: '°C',
      label: 'Temperature Rise',
      description: 'Global average temperature increase since pre-industrial era',
      color: '#E76F51',
    },
    {
      icon: 'ac_unit',
      value: '13%',
      unit: '/decade',
      label: 'Arctic Ice Loss',
      description: 'Rate of Arctic sea ice decline per decade',
      color: '#48CAE4',
    },
    {
      icon: 'waves',
      value: '3.6',
      unit: 'mm/yr',
      label: 'Sea Level Rise',
      description: 'Annual rate of global sea level increase',
      color: '#52B788',
    },
  ];

  const emissionSources = [
    { label: 'Transportation', percent: 29, color: '#E76F51' },
    { label: 'Electricity & Heat', percent: 25, color: '#D4A574' },
    { label: 'Industry', percent: 23, color: '#52796F' },
    { label: 'Other Sources', percent: 23, color: '#52B788' },
  ];

  const actionCards = [
    {
      icon: 'solar_power',
      title: 'Renewable Energy',
      description:
        'Switch to solar, wind, or hydroelectric power sources. Even partial adoption can reduce your household emissions by up to 80%.',
      savings: '~1.5 tons CO₂/yr',
    },
    {
      icon: 'directions_bus',
      title: 'Public Transport',
      description:
        'Opt for buses, trains, or carpooling instead of single-occupancy vehicles. Public transit produces 45% fewer emissions per mile.',
      savings: '~2.4 tons CO₂/yr',
    },
    {
      icon: 'park',
      title: 'Plant Trees',
      description:
        'A single mature tree absorbs approximately 22 kg of CO₂ per year while releasing oxygen back into the atmosphere.',
      savings: '~22 kg CO₂/tree/yr',
    },
    {
      icon: 'delete',
      title: 'Reduce Waste',
      description:
        'Minimize single-use plastics, compost organic waste, and practice the 3Rs — Reduce, Reuse, Recycle — in daily life.',
      savings: '~0.5 tons CO₂/yr',
    },
    {
      icon: 'restaurant',
      title: 'Eat Local',
      description:
        'Choose locally grown, seasonal produce to cut food transportation emissions. Consider reducing meat consumption for a bigger impact.',
      savings: '~0.8 tons CO₂/yr',
    },
    {
      icon: 'water_drop',
      title: 'Conserve Water',
      description:
        'Shorter showers, fixing leaks, and efficient appliances save water and the energy used to heat and transport it.',
      savings: '~0.3 tons CO₂/yr',
    },
  ];

  const infographicItems = [
    {
      icon: 'footprint',
      title: 'Personal Emissions',
      text: 'The average person generates about 4 tons of CO₂ equivalent per year globally, though this varies dramatically by country and lifestyle.',
    },
    {
      icon: 'factory',
      title: 'Human Activity',
      text: 'Since the Industrial Revolution, human activities have increased atmospheric CO₂ by over 50%, driving unprecedented climate change.',
    },
    {
      icon: 'eco',
      title: 'Natural Balance',
      text: 'Earth\'s natural carbon cycle balanced emissions and absorption for millennia — until fossil fuel burning tipped the scales.',
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FEFEF5', fontFamily: "'Manrope', sans-serif" }}>
      {/* ── Hero Section ── */}
      <section className="relative w-full overflow-hidden" style={{ minHeight: '480px' }}>
        <img
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600"
          alt="Lush green forest landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-28 md:py-36">
          <span
            className="material-symbols-outlined mb-4 text-5xl"
            style={{ color: '#52B788' }}
          >
            public
          </span>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Bitter', serif" }}
          >
            Understanding Carbon Footprint
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
            Learn how your daily choices shape the planet's future — and what you can do to make a difference.
          </p>
          <div className="mt-8 flex gap-4 flex-wrap justify-center">
            <a
              href="#what-is"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: '#2D6A4F' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1B4332')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2D6A4F')}
            >
              <span className="material-symbols-outlined text-xl">arrow_downward</span>
              Explore
            </a>
            <Link
              to="/calculators"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold border-2 border-white/40 text-white transition-all duration-300 hover:bg-white/10 hover:scale-105"
            >
              <span className="material-symbols-outlined text-xl">calculate</span>
              Calculate Yours
            </Link>
          </div>
        </div>
      </section>

      {/* ── What is Carbon Footprint? ── */}
      <section id="what-is" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 eco-badge"
            style={{ backgroundColor: '#52B78820', color: '#2D6A4F' }}
          >
            The Basics
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Bitter', serif", color: '#1A2E1A' }}
          >
            What is a Carbon Footprint?
          </h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: '#4A5568' }}>
            A carbon footprint is the total amount of greenhouse gases — primarily carbon dioxide and methane — generated
            by our actions, measured in tonnes of CO₂ equivalent.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {infographicItems.map((item, i) => (
            <div
              key={i}
              className="nature-card rounded-2xl p-8 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
              }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ backgroundColor: '#52B78820' }}
              >
                <span className="material-symbols-outlined text-3xl" style={{ color: '#2D6A4F' }}>
                  {item.icon}
                </span>
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ fontFamily: "'Bitter', serif", color: '#1A2E1A' }}
              >
                {item.title}
              </h3>
              <p style={{ color: '#4A5568', lineHeight: 1.7 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section Divider ── */}
      <div className="section-divider max-w-6xl mx-auto px-6">
        <div className="h-px w-full" style={{ background: 'linear-gradient(to right, transparent, #52B788, transparent)' }} />
      </div>

      {/* ── Global Impact ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 eco-badge"
            style={{ backgroundColor: '#E76F5120', color: '#E76F51' }}
          >
            The Crisis
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Bitter', serif", color: '#1A2E1A' }}
          >
            Global Impact in Numbers
          </h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: '#4A5568' }}>
            The consequences of rising emissions are measurable, accelerating, and demand immediate action.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {globalStats.map((stat, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-7 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
              }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: `${stat.color}20` }}
              >
                <span className="material-symbols-outlined text-3xl" style={{ color: stat.color }}>
                  {stat.icon}
                </span>
              </div>
              <div className="stat-number mb-1">
                <span
                  className="text-4xl font-extrabold"
                  style={{ fontFamily: "'Bitter', serif", color: '#1A2E1A' }}
                >
                  {stat.value}
                </span>
                <span className="text-lg font-semibold ml-1" style={{ color: '#4A5568' }}>
                  {stat.unit}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: '#2D6A4F' }}>
                {stat.label}
              </h3>
              <p className="text-sm" style={{ color: '#4A5568', lineHeight: 1.6 }}>
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section Divider ── */}
      <div className="section-divider max-w-6xl mx-auto px-6">
        <div className="h-px w-full" style={{ background: 'linear-gradient(to right, transparent, #D4A574, transparent)' }} />
      </div>

      {/* ── Sources of Carbon Emissions ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 eco-badge"
            style={{ backgroundColor: '#D4A57420', color: '#8B5E3C' }}
          >
            Breakdown
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Bitter', serif", color: '#1A2E1A' }}
          >
            Sources of Carbon Emissions
          </h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: '#4A5568' }}>
            Understanding where emissions come from is the first step toward meaningful reduction.
          </p>
        </div>

        <div
          className="rounded-2xl p-8 md:p-10 max-w-3xl mx-auto"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}
        >
          <div className="space-y-7">
            {emissionSources.map((source, i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-base" style={{ color: '#1A2E1A' }}>
                    {source.label}
                  </span>
                  <span
                    className="text-sm font-bold px-3 py-0.5 rounded-full"
                    style={{ backgroundColor: `${source.color}18`, color: source.color }}
                  >
                    {source.percent}%
                  </span>
                </div>
                <div className="w-full h-4 rounded-full overflow-hidden" style={{ backgroundColor: '#F1F5F9' }}>
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${source.percent}%`,
                      backgroundColor: source.color,
                      backgroundImage: `linear-gradient(90deg, ${source.color}, ${source.color}CC)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 flex flex-wrap items-center justify-center gap-5" style={{ borderTop: '1px solid #E2E8F0' }}>
            {emissionSources.map((source, i) => (
              <div key={i} className="flex items-center gap-2 text-sm" style={{ color: '#4A5568' }}>
                <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: source.color }} />
                {source.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section Divider ── */}
      <div className="section-divider max-w-6xl mx-auto px-6">
        <div className="h-px w-full" style={{ background: 'linear-gradient(to right, transparent, #52B788, transparent)' }} />
      </div>

      {/* ── How We Can Help ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 eco-badge"
            style={{ backgroundColor: '#52B78820', color: '#2D6A4F' }}
          >
            Take Action
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ fontFamily: "'Bitter', serif", color: '#1A2E1A' }}
          >
            How We Can Help
          </h2>
          <p className="text-lg max-w-3xl mx-auto" style={{ color: '#4A5568' }}>
            Every small action adds up. Here are impactful ways to shrink your carbon footprint starting today.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {actionCards.map((card, i) => (
            <div
              key={i}
              className="nature-card group rounded-2xl p-7 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300"
                style={{ backgroundColor: '#2D6A4F15' }}
              >
                <span className="material-symbols-outlined text-3xl" style={{ color: '#2D6A4F' }}>
                  {card.icon}
                </span>
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ fontFamily: "'Bitter', serif", color: '#1A2E1A' }}
              >
                {card.title}
              </h3>
              <p className="text-sm mb-4" style={{ color: '#4A5568', lineHeight: 1.7 }}>
                {card.description}
              </p>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                style={{ backgroundColor: '#52B78818', color: '#2D6A4F' }}
              >
                <span className="material-symbols-outlined text-base">trending_down</span>
                {card.savings}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA: Start Your Journey ── */}
      <section className="relative overflow-hidden" style={{ backgroundColor: '#1A2E1A' }}>
        {/* Decorative circles */}
        <div
          className="absolute -top-20 -left-20 w-64 h-64 rounded-full opacity-10"
          style={{ backgroundColor: '#52B788' }}
        />
        <div
          className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full opacity-10"
          style={{ backgroundColor: '#D4A574' }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
          <span className="material-symbols-outlined text-5xl mb-5 block" style={{ color: '#52B788' }}>
            rocket_launch
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Bitter', serif" }}
          >
            Start Your Journey
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Knowledge is the first step. Now measure your impact, discover where you stand, and get personalised
            recommendations to reduce your carbon footprint.
          </p>
          <Link
            to="/calculators"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
            style={{ backgroundColor: '#2D6A4F' }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1B4332')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2D6A4F')}
          >
            <span className="material-symbols-outlined text-2xl">calculate</span>
            Calculate Your Footprint
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
