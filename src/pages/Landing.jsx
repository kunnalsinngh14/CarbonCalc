import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

function AnimatedNumber({ target, suffix = '', prefix = '' }) {
  const [display, setDisplay] = useState('0');
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const isFloat = String(target).includes('.');
          const numericTarget = parseFloat(target);
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * numericTarget;

            if (isFloat) {
              setDisplay(current.toFixed(1));
            } else {
              setDisplay(Math.floor(current).toLocaleString());
            }

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              if (isFloat) {
                setDisplay(numericTarget.toFixed(1));
              } else {
                setDisplay(numericTarget.toLocaleString());
              }
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="stat-number">
      {prefix}{display}{suffix}
    </span>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen">

      {/* ═══════════════════════════════════════════════════════════
          1. HERO SECTION
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/background.jpg"
            alt="Lush green forest canopy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A2E1A]/80 via-[#1A2E1A]/60 to-[#1A2E1A]/90" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 text-center">
          {/* Eco Badge */}
          <div className="flex justify-center mb-8">
            <span className="eco-badge text-sm px-4 py-1.5">
              <span className="material-symbols-outlined text-base mr-1">verified</span>
              Free &amp; Open Source
            </span>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight"
            style={{ fontFamily: "'Bitter', Georgia, serif" }}
          >
            Understand Your Impact{' '}
            <br className="hidden sm:block" />
            <span className="text-[#52B788]">on the Planet</span>
          </h1>

          <p
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            EcoBalance helps you measure, understand, and reduce your carbon footprint
            with precise calculators, AI-powered insights, and actionable steps toward
            a sustainable future.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/calculators"
              className="btn-nature btn-nature-primary text-base px-8 py-4 w-full sm:w-auto"
            >
              <span className="material-symbols-outlined text-xl">eco</span>
              Calculate Your Footprint
            </Link>
            <Link
              to="/about"
              className="btn-nature btn-nature-outline !border-white !text-white hover:!bg-white hover:!text-[#1B4332] text-base px-8 py-4 w-full sm:w-auto"
            >
              <span className="material-symbols-outlined text-xl">info</span>
              Learn More
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-16 animate-bounce">
            <span className="material-symbols-outlined text-white/50 text-3xl">
              keyboard_arrow_down
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          2. WHAT & WHY CARDS
      ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#FEFEF5' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          {/* Section Header */}
          <div className="text-center mb-14">
            <div className="section-divider mx-auto mb-5" />
            <h2
              className="text-3xl md:text-4xl font-bold text-[#1A2E1A] mb-3"
              style={{ fontFamily: "'Bitter', Georgia, serif" }}
            >
              Knowledge Is the First Step
            </h2>
            <p
              className="text-[#4A5568] text-lg max-w-3xl mx-auto"
              style={{ fontFamily: "'Manrope', sans-serif" }}
            >
              Before you can act, you need to understand. Here's the foundation.
            </p>
          </div>

          {/* Two Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* WHAT Card */}
            <div className="nature-card p-8 md:p-10 flex flex-col">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-[#B7E4C7] flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[#2D6A4F] text-2xl">help</span>
                </div>
                <h3
                  className="text-xl md:text-2xl font-bold text-[#1A2E1A]"
                  style={{ fontFamily: "'Bitter', Georgia, serif" }}
                >
                  WHAT is a Carbon Calculator?
                </h3>
              </div>
              <p
                className="text-[#4A5568] leading-relaxed text-base"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                A carbon footprint calculator is a tool designed to estimate the total amount
                of greenhouse gases—primarily carbon dioxide—that are generated by our actions.
                It considers factors like your energy consumption, diet, transportation choices,
                and shopping habits to give you a clear, personalized metric of your environmental
                impact. Think of it as a health check-up, but for the planet.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Energy', 'Transport', 'Diet', 'Lifestyle'].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-[#D8F3DC] text-[#2D6A4F]"
                    style={{ fontFamily: "'Manrope', sans-serif" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* WHY Card */}
            <div className="nature-card p-8 md:p-10 flex flex-col">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-[#B7E4C7] flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[#2D6A4F] text-2xl">public</span>
                </div>
                <h3
                  className="text-xl md:text-2xl font-bold text-[#1A2E1A]"
                  style={{ fontFamily: "'Bitter', Georgia, serif" }}
                >
                  WHY is it Necessary?
                </h3>
              </div>
              <p
                className="text-[#4A5568] leading-relaxed text-base"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                You can't manage what you don't measure. Understanding your carbon footprint
                is the critical first step in combating climate change. By identifying which
                aspects of your lifestyle contribute most to emissions, you can make informed,
                high-impact decisions to reduce your footprint and help preserve the planet
                for future generations. Every fraction of a degree matters.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Awareness', 'Accountability', 'Action', 'Impact'].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-[#D8F3DC] text-[#2D6A4F]"
                    style={{ fontFamily: "'Manrope', sans-serif" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          3. IMPACT STATISTICS
      ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28" style={{ backgroundColor: '#D8F3DC' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          {/* Section Header */}
          <div className="text-center mb-14">
            <div className="section-divider mx-auto mb-5" />
            <h2
              className="text-3xl md:text-4xl font-bold text-[#1A2E1A] mb-3"
              style={{ fontFamily: "'Bitter', Georgia, serif" }}
            >
              The Numbers That Matter
            </h2>
            <p
              className="text-[#4A5568] text-lg max-w-3xl mx-auto"
              style={{ fontFamily: "'Manrope', sans-serif" }}
            >
              Real data driving real change across our global community.
            </p>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Stat 1 */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 rounded-full bg-[#B7E4C7] flex items-center justify-center mx-auto mb-5">
                <span
                  className="material-symbols-outlined text-[#2D6A4F] text-3xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  public
                </span>
              </div>
              <AnimatedNumber target="4.7" suffix="t" />
              <p
                className="mt-3 text-[#4A5568] font-medium"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                Global Avg CO₂/Person
              </p>
            </div>

            {/* Stat 2 */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 rounded-full bg-[#B7E4C7] flex items-center justify-center mx-auto mb-5">
                <span
                  className="material-symbols-outlined text-[#2D6A4F] text-3xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  forest
                </span>
              </div>
              <AnimatedNumber target="1000000" prefix="" suffix="+" />
              <p
                className="mt-3 text-[#4A5568] font-medium"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                Trees Planted by Community
              </p>
            </div>

            {/* Stat 3 */}
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 rounded-full bg-[#B7E4C7] flex items-center justify-center mx-auto mb-5">
                <span
                  className="material-symbols-outlined text-[#2D6A4F] text-3xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  trending_down
                </span>
              </div>
              <AnimatedNumber target="15" prefix="-" suffix="%" />
              <p
                className="mt-3 text-[#4A5568] font-medium"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                Avg Emission Reduction
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          4. NATURE PHOTO CTA
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600"
            alt="Sunlight streaming through a lush forest canopy"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A2E1A]/85 via-[#1A2E1A]/50 to-[#1A2E1A]/70" />
        </div>

        {/* CTA Content */}
        <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-10 text-center">
          <span className="material-symbols-outlined text-[#52B788] text-5xl mb-6 block">
            nature
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: "'Bitter', Georgia, serif" }}
          >
            Ready to Make a Difference?
          </h2>
          <p
            className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Join thousands of people who are taking actionable steps to reduce their
            carbon footprint and protect our planet for generations to come.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/calculators"
              className="btn-nature btn-nature-primary text-base px-8 py-4 w-full sm:w-auto !bg-[#52B788] hover:!bg-[#2D6A4F]"
            >
              <span className="material-symbols-outlined text-xl">arrow_forward</span>
              Get Started Now
            </Link>
            <Link
              to="/about"
              className="btn-nature btn-nature-outline !border-white !text-white hover:!bg-white hover:!text-[#1B4332] text-base px-8 py-4 w-full sm:w-auto"
            >
              <span className="material-symbols-outlined text-xl">groups</span>
              About EcoBalance
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
