import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Tips = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Home', 'Transport', 'Food', 'Shopping'];

  const tips = [
    {
      id: 1,
      category: 'Home',
      icon: 'lightbulb',
      iconColor: '#D4A574',
      title: 'Switch to LED Lighting',
      description:
        'Replace all incandescent and CFL bulbs with LEDs. They use up to 80% less energy, last 25x longer, and dramatically reduce your electricity bill.',
      impact: 'Easy Win',
      savings: '~80 kg CO₂/yr',
    },
    {
      id: 2,
      category: 'Transport',
      icon: 'pedal_bike',
      iconColor: '#52B788',
      title: 'Cycle for Short Trips',
      description:
        'Swap car journeys under 5 km for cycling. It eliminates emissions entirely for those trips, improves fitness, and often gets you there faster in cities.',
      impact: 'High Impact',
      savings: '~0.5 tons CO₂/yr',
    },
    {
      id: 3,
      category: 'Food',
      icon: 'set_meal',
      iconColor: '#E76F51',
      title: 'Adopt Meatless Mondays',
      description:
        'Skipping meat just one day a week can save around 340 kg of CO₂ per year. Plant-based proteins like lentils and beans are affordable alternatives.',
      impact: 'High Impact',
      savings: '~340 kg CO₂/yr',
    },
    {
      id: 4,
      category: 'Shopping',
      icon: 'shopping_bag',
      iconColor: '#8B5E3C',
      title: 'Bring Reusable Bags',
      description:
        'A single reusable bag replaces hundreds of single-use plastic bags over its lifetime. Keep one in your car, backpack, or purse so you never forget.',
      impact: 'Easy Win',
      savings: '~5 kg CO₂/yr',
    },
    {
      id: 5,
      category: 'Home',
      icon: 'thermostat',
      iconColor: '#2D6A4F',
      title: 'Optimise Your Thermostat',
      description:
        'Lowering your thermostat by just 1°C in winter can cut heating bills by up to 10%. Use a programmable thermostat for automatic adjustments.',
      impact: 'Medium Impact',
      savings: '~300 kg CO₂/yr',
    },
    {
      id: 6,
      category: 'Transport',
      icon: 'directions_bus',
      iconColor: '#52796F',
      title: 'Use Public Transport',
      description:
        'Buses and trains produce 45% fewer greenhouse gases per passenger mile than private cars. Combine with walking for a near-zero commute.',
      impact: 'High Impact',
      savings: '~2.4 tons CO₂/yr',
    },
    {
      id: 7,
      category: 'Food',
      icon: 'local_grocery_store',
      iconColor: '#52B788',
      title: 'Buy Seasonal & Local',
      description:
        'Locally grown, seasonal produce skips the carbon cost of long-distance transport and cold storage. Visit farmers\' markets for the freshest options.',
      impact: 'Medium Impact',
      savings: '~200 kg CO₂/yr',
    },
    {
      id: 8,
      category: 'Home',
      icon: 'solar_power',
      iconColor: '#D4A574',
      title: 'Install Solar Panels',
      description:
        'Rooftop solar can offset 80% or more of your household electricity emissions. Many regions offer tax credits and net-metering to reduce upfront costs.',
      impact: 'High Impact',
      savings: '~1.5 tons CO₂/yr',
    },
    {
      id: 9,
      category: 'Shopping',
      icon: 'checkroom',
      iconColor: '#E76F51',
      title: 'Choose Sustainable Fashion',
      description:
        'The fashion industry produces 10% of global emissions. Buy fewer, higher-quality garments, shop secondhand, and repair clothes before replacing them.',
      impact: 'Medium Impact',
      savings: '~400 kg CO₂/yr',
    },
    {
      id: 10,
      category: 'Home',
      icon: 'water_drop',
      iconColor: '#48CAE4',
      title: 'Fix Leaks & Save Water',
      description:
        'A dripping tap wastes over 11,000 litres of water per year. Fixing leaks and using low-flow fixtures reduces both water use and the energy to heat it.',
      impact: 'Easy Win',
      savings: '~100 kg CO₂/yr',
    },
    {
      id: 11,
      category: 'Transport',
      icon: 'electric_car',
      iconColor: '#2D6A4F',
      title: 'Consider an EV',
      description:
        'Electric vehicles produce zero tailpipe emissions and are increasingly affordable. Even on a fossil-fuel grid, EVs are cleaner than petrol cars.',
      impact: 'High Impact',
      savings: '~2.0 tons CO₂/yr',
    },
    {
      id: 12,
      category: 'Food',
      icon: 'compost',
      iconColor: '#8B5E3C',
      title: 'Compost Food Waste',
      description:
        'Food in landfills produces methane — a greenhouse gas 80x more potent than CO₂. Composting at home turns scraps into nutrient-rich soil instead.',
      impact: 'Medium Impact',
      savings: '~200 kg CO₂/yr',
    },
    {
      id: 13,
      category: 'Shopping',
      icon: 'devices',
      iconColor: '#52796F',
      title: 'Extend Device Lifespan',
      description:
        'Manufacturing a smartphone generates ~70 kg of CO₂. Use your phone, laptop, and gadgets for at least 3-4 years and recycle them responsibly.',
      impact: 'Medium Impact',
      savings: '~150 kg CO₂/yr',
    },
    {
      id: 14,
      category: 'Home',
      icon: 'power',
      iconColor: '#E76F51',
      title: 'Unplug Standby Devices',
      description:
        'Idle electronics — "vampire power" — account for 5-10% of household electricity use. Use power strips to easily switch off clusters of devices.',
      impact: 'Easy Win',
      savings: '~100 kg CO₂/yr',
    },
  ];

  const ecoFacts = [
    {
      icon: 'forest',
      fact: 'A single large tree can absorb up to 22 kg of CO₂ per year and provide enough oxygen for two people.',
    },
    {
      icon: 'flight',
      fact: 'One round-trip transatlantic flight generates about 1.6 tonnes of CO₂ — nearly half the average annual footprint.',
    },
    {
      icon: 'lunch_dining',
      fact: 'If cattle were a country, they would be the world\'s third-largest greenhouse gas emitter after China and the US.',
    },
    {
      icon: 'recycling',
      fact: 'Recycling one aluminium can saves enough energy to run a TV for 3 hours.',
    },
    {
      icon: 'energy_savings_leaf',
      fact: 'Global renewable energy capacity surpassed 3,000 GW in 2023 — enough to power every home in Europe.',
    },
  ];

  const filteredTips =
    activeCategory === 'All' ? tips : tips.filter((tip) => tip.category === activeCategory);

  const impactBadgeStyles = {
    'High Impact': { bg: '#E76F5118', text: '#E76F51', icon: 'local_fire_department' },
    'Medium Impact': { bg: '#D4A57418', text: '#8B5E3C', icon: 'speed' },
    'Easy Win': { bg: '#52B78818', text: '#2D6A4F', icon: 'emoji_events' },
  };

  const categoryIcons = {
    All: 'apps',
    Home: 'home',
    Transport: 'commute',
    Food: 'restaurant',
    Shopping: 'storefront',
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FEFEF5', fontFamily: "'Manrope', sans-serif" }}>
      {/* ── Hero ── */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1A2E1A 0%, #2D6A4F 50%, #52796F 100%)',
          minHeight: '340px',
        }}
      >
        {/* Decorative elements */}
        <div
          className="absolute top-10 left-10 w-40 h-40 rounded-full opacity-10"
          style={{ backgroundColor: '#52B788' }}
        />
        <div
          className="absolute bottom-0 right-0 w-60 h-60 rounded-full opacity-10 translate-x-1/4 translate-y-1/4"
          style={{ backgroundColor: '#D4A574' }}
        />

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-20 md:py-28">
          <span className="material-symbols-outlined text-5xl mb-4" style={{ color: '#52B788' }}>
            tips_and_updates
          </span>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Bitter', serif" }}
          >
            Sustainable Living Guide
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl">
            Practical, science-backed tips to lower your carbon footprint — one habit at a time.
          </p>
        </div>
      </section>

      {/* ── Category Filter Tabs ── */}
      <div className="max-w-6xl mx-auto px-6 -mt-6 relative z-20">
        <div
          className="flex flex-wrap justify-center gap-2 p-2 rounded-2xl shadow-lg"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300"
                style={{
                  backgroundColor: isActive ? '#2D6A4F' : 'transparent',
                  color: isActive ? '#FFFFFF' : '#4A5568',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.backgroundColor = '#F1F5F9';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <span className="material-symbols-outlined text-lg">{categoryIcons[cat]}</span>
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* ── Tip Cards Grid ── */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <p className="text-sm font-semibold" style={{ color: '#4A5568' }}>
                Showing{' '}
                <span style={{ color: '#2D6A4F' }}>{filteredTips.length}</span>{' '}
                {filteredTips.length === 1 ? 'tip' : 'tips'}
                {activeCategory !== 'All' && (
                  <span>
                    {' '}in <span style={{ color: '#2D6A4F' }}>{activeCategory}</span>
                  </span>
                )}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {filteredTips.map((tip) => {
                const badge = impactBadgeStyles[tip.impact];
                return (
                  <div
                    key={tip.id}
                    className="nature-card group rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
                    style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${tip.iconColor}18` }}
                      >
                        <span
                          className="material-symbols-outlined text-2xl"
                          style={{ color: tip.iconColor }}
                        >
                          {tip.icon}
                        </span>
                      </div>
                      <span
                        className="eco-badge inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold"
                        style={{ backgroundColor: badge.bg, color: badge.text }}
                      >
                        <span className="material-symbols-outlined text-sm">{badge.icon}</span>
                        {tip.impact}
                      </span>
                    </div>

                    {/* Body */}
                    <h3
                      className="text-lg font-bold mb-2"
                      style={{ fontFamily: "'Bitter', serif", color: '#1A2E1A' }}
                    >
                      {tip.title}
                    </h3>
                    <p className="text-sm flex-1 mb-4" style={{ color: '#4A5568', lineHeight: 1.7 }}>
                      {tip.description}
                    </p>

                    {/* Footer */}
                    <div
                      className="flex items-center justify-between pt-4"
                      style={{ borderTop: '1px solid #F1F5F9' }}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: '#2D6A4F' }}>
                        <span className="material-symbols-outlined text-base">trending_down</span>
                        {tip.savings}
                      </div>
                      <span
                        className="text-xs font-semibold px-2.5 py-1 rounded-full"
                        style={{ backgroundColor: '#F1F5F9', color: '#4A5568' }}
                      >
                        {tip.category}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredTips.length === 0 && (
              <div className="text-center py-20">
                <span
                  className="material-symbols-outlined text-6xl mb-4 block"
                  style={{ color: '#CBD5E0' }}
                >
                  search_off
                </span>
                <p className="text-lg font-semibold" style={{ color: '#4A5568' }}>
                  No tips found for this category.
                </p>
              </div>
            )}
          </div>

          {/* ── Did You Know? Sidebar ── */}
          <aside className="w-full lg:w-80 flex-shrink-0">
            <div
              className="glass-card rounded-2xl p-6 sticky top-6"
              style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-2xl" style={{ color: '#D4A574' }}>
                  auto_awesome
                </span>
                <h3
                  className="text-xl font-bold"
                  style={{ fontFamily: "'Bitter', serif", color: '#1A2E1A' }}
                >
                  Did You Know?
                </h3>
              </div>

              <div className="space-y-5">
                {ecoFacts.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-3 p-3 rounded-xl transition-colors duration-200"
                    style={{ backgroundColor: '#FEFEF5' }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: '#52B78815' }}
                    >
                      <span
                        className="material-symbols-outlined text-xl"
                        style={{ color: '#2D6A4F' }}
                      >
                        {item.icon}
                      </span>
                    </div>
                    <p className="text-sm" style={{ color: '#4A5568', lineHeight: 1.65 }}>
                      {item.fact}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Stats */}
              <div
                className="mt-6 pt-6 grid grid-cols-2 gap-4 text-center"
                style={{ borderTop: '1px solid #E2E8F0' }}
              >
                <div>
                  <p className="text-2xl font-extrabold" style={{ fontFamily: "'Bitter', serif", color: '#2D6A4F' }}>
                    14
                  </p>
                  <p className="text-xs font-semibold" style={{ color: '#4A5568' }}>
                    Tips Available
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold" style={{ fontFamily: "'Bitter', serif", color: '#E76F51' }}>
                    8.2t
                  </p>
                  <p className="text-xs font-semibold" style={{ color: '#4A5568' }}>
                    Max Savings
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ── Section Divider ── */}
      <div className="section-divider max-w-6xl mx-auto px-6">
        <div
          className="h-px w-full"
          style={{ background: 'linear-gradient(to right, transparent, #52B788, transparent)' }}
        />
      </div>

      {/* ── Chatbot CTA ── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div
          className="relative overflow-hidden rounded-3xl p-10 md:p-14 text-center"
          style={{
            background: 'linear-gradient(135deg, #1A2E1A 0%, #2D6A4F 60%, #52796F 100%)',
          }}
        >
          {/* Decorative circles */}
          <div
            className="absolute -top-10 -left-10 w-44 h-44 rounded-full opacity-10"
            style={{ backgroundColor: '#52B788' }}
          />
          <div
            className="absolute -bottom-8 -right-8 w-36 h-36 rounded-full opacity-10"
            style={{ backgroundColor: '#D4A574' }}
          />

          <div className="relative z-10">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: '#52B78825' }}
            >
              <span className="material-symbols-outlined text-4xl" style={{ color: '#52B788' }}>
                smart_toy
              </span>
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "'Bitter', serif" }}
            >
              Have Questions?
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
              Our AI-powered EcoBalance assistant can answer your sustainability questions, suggest
              personalised tips, and help you track your progress.
            </p>
            <Link
              to="/chatbot"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
              style={{ backgroundColor: '#52B788' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#3DA073')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#52B788')}
            >
              <span className="material-symbols-outlined text-2xl">chat</span>
              Ask Our AI Assistant
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tips;
