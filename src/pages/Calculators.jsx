import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const STEPS = [
  { id: 1, label: 'Electricity', icon: 'bolt' },
  { id: 2, label: 'Heating & Cooling', icon: 'thermostat' },
  { id: 3, label: 'Residents', icon: 'group' },
];

const HEATING_TYPES = [
  { value: 'natural_gas', label: 'Natural Gas', icon: 'local_fire_department' },
  { value: 'electric', label: 'Electric', icon: 'electrical_services' },
  { value: 'heat_pump', label: 'Heat Pump', icon: 'heat_pump' },
  { value: 'wood', label: 'Wood', icon: 'fireplace' },
];

const NATIONAL_AVG_TONS = 0.92;

export default function Calculators() {
  // Navigation State
  const [domain, setDomain] = useState(null); // 'household' | 'transportation'
  const [subCategory, setSubCategory] = useState(null); // 'flight' | 'motorbike' | 'car'
  const [currentStep, setCurrentStep] = useState(1);

  // Household State
  const [kwh, setKwh] = useState(300);
  const [source, setSource] = useState('grid');
  const [heatingType, setHeatingType] = useState('natural_gas');
  const [heatingCost, setHeatingCost] = useState(120);
  const [usesAC, setUsesAC] = useState(false);
  const [residents, setResidents] = useState(2);

  // Flight State
  const [flightHours, setFlightHours] = useState(2);
  const [flightClass, setFlightClass] = useState('economy');
  const [flightType, setFlightType] = useState('round_trip');

  // Motorbike State
  const [motoDistance, setMotoDistance] = useState(100);
  const [motoEngine, setMotoEngine] = useState('medium');

  // Car State
  const [carDistance, setCarDistance] = useState(1000);
  const [carFuel, setCarFuel] = useState('gasoline');

  // Common State
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const calculateEmissions = async () => {
    setLoading(true);
    let payload = {};

    if (domain === 'household') {
      payload = {
        category: 'electricity',
        kwh: parseFloat(kwh),
        source,
        residents: parseInt(residents),
      };
    } else if (domain === 'transportation') {
      if (subCategory === 'flight') {
        payload = { category: 'flight', hours: flightHours, flightClass, type: flightType };
      } else if (subCategory === 'motorbike') {
        payload = { category: 'motorbike', distance: motoDistance, engine: motoEngine };
      } else if (subCategory === 'car') {
        payload = { category: 'car', distance: carDistance, fuel: carFuel };
      }
    }

    try {
      const response = await fetch('http://localhost:5000/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      setResult(data.emissions_tons);
      setShowResults(true);
    } catch (error) {
      console.error('Calculation error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (domain === 'household') {
      if (currentStep > 1) setCurrentStep(currentStep - 1);
      else setDomain(null);
    } else if (domain === 'transportation') {
      if (subCategory) setSubCategory(null);
      else setDomain(null);
    }
  };

  const handleReset = () => {
    setDomain(null);
    setSubCategory(null);
    setCurrentStep(1);
    setResult(null);
    setShowResults(false);
  };

  const getStepClass = (stepId) => {
    if (stepId < currentStep) return 'wizard-step wizard-step-completed';
    if (stepId === currentStep) return 'wizard-step wizard-step-active';
    return 'wizard-step wizard-step-inactive';
  };

  const sliderPercent = (value, min, max) => ((value - min) / (max - min)) * 100;

  /* ── Results Panel ─────────────────────────────────────────── */
  if (showResults && result !== null) {
    const comparisonPercent = Math.min((result / (NATIONAL_AVG_TONS * 1.5)) * 100, 100);
    const avgPercent = Math.min((NATIONAL_AVG_TONS / (NATIONAL_AVG_TONS * 1.5)) * 100, 100);
    const isBelowAvg = result < NATIONAL_AVG_TONS;

    return (
      <div className="min-h-screen bg-[#ECFDF5] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl">
          <div className="nature-card bg-white rounded-3xl border border-[#6EE7B7] shadow-xl overflow-hidden">
            <div
              className="px-8 pt-10 pb-8 text-center"
              style={{
                background: 'linear-gradient(135deg, #0891B2 0%, #52796F 50%, #10B981 100%)',
              }}
            >
              <span className="material-symbols-outlined text-white/80 text-[40px] mb-2">eco</span>
              <h2
                className="text-white text-lg tracking-wide uppercase mb-1"
                style={{ fontFamily: 'Fira Sans, sans-serif', fontWeight: 600 }}
              >
                Your Carbon Footprint
              </h2>
              <div className="flex items-end justify-center gap-2 mt-4">
                <span
                  className="text-white leading-none"
                  style={{ fontFamily: 'Fira Sans, serif', fontSize: '72px', fontWeight: 700 }}
                >
                  {result.toFixed(2)}
                </span>
                <span
                  className="text-white/70 mb-3"
                  style={{ fontFamily: 'Fira Sans, sans-serif', fontSize: '16px', fontWeight: 500 }}
                >
                  tons CO₂e / month
                </span>
              </div>
            </div>

            <div className="px-8 py-8">
              <p className="text-[#065F46] text-sm mb-4" style={{ fontFamily: 'Fira Sans, sans-serif' }}>
                Compared to the U.S. national average
              </p>

              {/* Your emissions bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#064E3B] uppercase tracking-wide">You</span>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: isBelowAvg ? '#0891B2' : '#8B5E3C' }}
                  >
                    {result.toFixed(2)} t
                  </span>
                </div>
                <div className="w-full bg-[#6EE7B7]/30 rounded-full h-4 overflow-hidden">
                  <div
                    className="h-4 rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: `${comparisonPercent}%`,
                      background: isBelowAvg
                        ? 'linear-gradient(90deg, #10B981, #0891B2)'
                        : 'linear-gradient(90deg, #8B5E3C, #C4743A)',
                    }}
                  />
                </div>
              </div>

              {/* National average bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#065F46] uppercase tracking-wide">National Avg.</span>
                  <span className="text-xs font-semibold text-[#065F46]">{NATIONAL_AVG_TONS} t</span>
                </div>
                <div className="w-full bg-[#6EE7B7]/30 rounded-full h-4 overflow-hidden">
                  <div
                    className="h-4 rounded-full bg-[#065F46]/40 transition-all duration-700 ease-out"
                    style={{ width: `${avgPercent}%` }}
                  />
                </div>
              </div>

              <div
                className="flex items-center gap-2 rounded-3xl px-4 py-3 mb-8"
                style={{
                  backgroundColor: isBelowAvg ? '#0891B215' : '#8B5E3C15',
                  border: `1px solid ${isBelowAvg ? '#0891B230' : '#8B5E3C30'}`,
                }}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ color: isBelowAvg ? '#0891B2' : '#8B5E3C' }}
                >
                  {isBelowAvg ? 'trending_down' : 'trending_up'}
                </span>
                <span
                  className="text-sm font-semibold"
                  style={{ color: isBelowAvg ? '#0891B2' : '#8B5E3C' }}
                >
                  {isBelowAvg
                    ? `${((1 - result / NATIONAL_AVG_TONS) * 100).toFixed(0)}% below the national average — great job!`
                    : `${((result / NATIONAL_AVG_TONS - 1) * 100).toFixed(0)}% above the national average`}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleReset}
                  className="btn-nature-outline flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-3xl text-sm font-semibold transition-all duration-200"
                  style={{
                    color: '#0891B2',
                    border: '2px solid #0891B2',
                    backgroundColor: 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#0891B2';
                    e.currentTarget.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#0891B2';
                  }}
                >
                  <span className="material-symbols-outlined text-[20px]">restart_alt</span>
                  Calculate Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Domain Selection ─────────────────────────────────────────── */
  if (domain === null) {
    return (
      <div className="min-h-screen bg-[#FEFEF5] px-6 py-16 md:py-24 font-body">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-5xl font-bold text-[#1A2E1A] mb-4" style={{ fontFamily: "'Bitter', Georgia, serif" }}>
              Calculate Your Carbon Footprint
            </h1>
            <p className="text-[#4A5568] text-lg max-w-2xl mx-auto">
              Select what you'd like to calculate today. We offer specialized tools for both household energy and personal transportation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <button
              onClick={() => setDomain('household')}
              className="nature-card p-10 flex flex-col items-center justify-center text-center hover:shadow-2xl transition-all duration-300 group cursor-pointer border-2 border-transparent hover:border-[#2D6A4F]"
            >
              <div className="w-20 h-20 rounded-full bg-[#D8F3DC] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#2D6A4F] text-[40px]">home</span>
              </div>
              <h2 className="text-2xl font-bold text-[#1A2E1A] mb-3" style={{ fontFamily: "'Bitter', Georgia, serif" }}>Household</h2>
              <p className="text-[#4A5568]">Calculate emissions from electricity, heating, and cooling your home.</p>
            </button>

            <button
              onClick={() => setDomain('transportation')}
              className="nature-card p-10 flex flex-col items-center justify-center text-center hover:shadow-2xl transition-all duration-300 group cursor-pointer border-2 border-transparent hover:border-[#2D6A4F]"
            >
              <div className="w-20 h-20 rounded-full bg-[#D8F3DC] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#2D6A4F] text-[40px]">directions_car</span>
              </div>
              <h2 className="text-2xl font-bold text-[#1A2E1A] mb-3" style={{ fontFamily: "'Bitter', Georgia, serif" }}>Transportation</h2>
              <p className="text-[#4A5568]">Calculate emissions from your flights, car rides, and motorbike journeys.</p>
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Transportation Sub-Category Selection ────────────────────── */
  if (domain === 'transportation' && subCategory === null) {
    return (
      <div className="min-h-screen bg-[#FEFEF5] px-6 py-16 md:py-24 font-body">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-5xl font-bold text-[#1A2E1A] mb-4" style={{ fontFamily: "'Bitter', Georgia, serif" }}>
              Transportation Calculator
            </h1>
            <p className="text-[#4A5568] text-lg max-w-2xl mx-auto">
              Which mode of transport would you like to measure?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <button
              onClick={() => setSubCategory('flight')}
              className="nature-card p-8 flex flex-col items-center justify-center text-center hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-[#D8F3DC] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#2D6A4F] text-[32px]">flight</span>
              </div>
              <h2 className="text-xl font-bold text-[#1A2E1A]" style={{ fontFamily: "'Bitter', Georgia, serif" }}>Flight</h2>
            </button>

            <button
              onClick={() => setSubCategory('car')}
              className="nature-card p-8 flex flex-col items-center justify-center text-center hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-[#D8F3DC] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#2D6A4F] text-[32px]">directions_car</span>
              </div>
              <h2 className="text-xl font-bold text-[#1A2E1A]" style={{ fontFamily: "'Bitter', Georgia, serif" }}>Car</h2>
            </button>

            <button
              onClick={() => setSubCategory('motorbike')}
              className="nature-card p-8 flex flex-col items-center justify-center text-center hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-[#D8F3DC] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[#2D6A4F] text-[32px]">two_wheeler</span>
              </div>
              <h2 className="text-xl font-bold text-[#1A2E1A]" style={{ fontFamily: "'Bitter', Georgia, serif" }}>Motorbike</h2>
            </button>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-[#52796F] hover:text-[#2D6A4F] font-semibold transition-colors"
            >
              <span className="material-symbols-outlined">arrow_back</span>
              Back to Domain Selection
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Transportation Forms ─────────────────────────────────────── */
  if (domain === 'transportation' && subCategory !== null) {
    return (
      <div className="min-h-screen bg-[#FEFEF5] px-6 py-12 md:py-16 font-body">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-16 h-16 rounded-full bg-[#D8F3DC] flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-[#2D6A4F] text-[32px]">
                {subCategory === 'flight' ? 'flight' : subCategory === 'car' ? 'directions_car' : 'two_wheeler'}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-[#1A2E1A] capitalize mb-2" style={{ fontFamily: "'Bitter', Georgia, serif" }}>
              {subCategory} Emissions
            </h1>
          </div>

          <div className="nature-card bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-[#C2CDBA] mb-8">
            
            {/* FLIGHT FORM */}
            {subCategory === 'flight' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <label className="block text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-4">Flight Duration (Hours)</label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="1"
                      max="24"
                      value={flightHours}
                      onChange={(e) => setFlightHours(parseInt(e.target.value))}
                      className="w-full h-2 bg-[#D8F3DC] rounded-lg appearance-none cursor-pointer accent-[#2D6A4F]"
                    />
                    <span className="text-xl font-bold text-[#064E3B] min-w-[3rem]">{flightHours}h</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-4">Class</label>
                    <select
                      value={flightClass}
                      onChange={(e) => setFlightClass(e.target.value)}
                      className="w-full bg-white border-2 border-[#D8F3DC] rounded-xl px-4 py-3 text-[#1A2E1A] font-medium focus:border-[#2D6A4F] focus:ring-0 outline-none transition-colors"
                    >
                      <option value="economy">Economy</option>
                      <option value="business">Business / First Class</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-4">Trip Type</label>
                    <select
                      value={flightType}
                      onChange={(e) => setFlightType(e.target.value)}
                      className="w-full bg-white border-2 border-[#D8F3DC] rounded-xl px-4 py-3 text-[#1A2E1A] font-medium focus:border-[#2D6A4F] focus:ring-0 outline-none transition-colors"
                    >
                      <option value="one_way">One-way</option>
                      <option value="round_trip">Round-trip</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* CAR FORM */}
            {subCategory === 'car' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <label className="block text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-4">Monthly Distance (Miles)</label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="50"
                      max="3000"
                      step="50"
                      value={carDistance}
                      onChange={(e) => setCarDistance(parseInt(e.target.value))}
                      className="w-full h-2 bg-[#D8F3DC] rounded-lg appearance-none cursor-pointer accent-[#2D6A4F]"
                    />
                    <span className="text-xl font-bold text-[#064E3B] min-w-[4rem]">{carDistance}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-4">Fuel Type</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {['gasoline', 'diesel', 'electric'].map(type => (
                      <button
                        key={type}
                        onClick={() => setCarFuel(type)}
                        className={`py-3 px-4 rounded-xl border-2 text-sm font-bold capitalize transition-all ${
                          carFuel === type ? 'border-[#2D6A4F] bg-[#2D6A4F] text-white shadow-md' : 'border-[#D8F3DC] bg-transparent text-[#4A5568] hover:border-[#52B788]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MOTORBIKE FORM */}
            {subCategory === 'motorbike' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <label className="block text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-4">Monthly Distance (Miles)</label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="10"
                      max="1500"
                      step="10"
                      value={motoDistance}
                      onChange={(e) => setMotoDistance(parseInt(e.target.value))}
                      className="w-full h-2 bg-[#D8F3DC] rounded-lg appearance-none cursor-pointer accent-[#2D6A4F]"
                    />
                    <span className="text-xl font-bold text-[#064E3B] min-w-[4rem]">{motoDistance}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-4">Engine Size</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'small', label: 'Under 125cc' },
                      { id: 'medium', label: '125cc - 500cc' },
                      { id: 'large', label: 'Over 500cc' }
                    ].map(type => (
                      <button
                        key={type.id}
                        onClick={() => setMotoEngine(type.id)}
                        className={`py-3 px-4 rounded-xl border-2 text-sm font-bold transition-all ${
                          motoEngine === type.id ? 'border-[#2D6A4F] bg-[#2D6A4F] text-white shadow-md' : 'border-[#D8F3DC] bg-transparent text-[#4A5568] hover:border-[#52B788]'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="btn-nature-outline flex items-center gap-2 px-6 py-3 rounded-3xl text-sm font-semibold transition-all duration-200"
              style={{
                color: '#2D6A4F',
                border: '2px solid #2D6A4F',
                backgroundColor: 'transparent',
              }}
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              Back
            </button>

            <button
              onClick={calculateEmissions}
              disabled={loading}
              className="btn-nature-primary flex items-center gap-2 px-8 py-3 rounded-3xl text-white text-sm font-semibold transition-all duration-200 shadow-md"
              style={{ backgroundColor: '#2D6A4F' }}
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
                  Calculating…
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">calculate</span>
                  Calculate My Footprint
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Household Wizard ─────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-[#FEFEF5] flex flex-col items-center py-10 px-4 sm:px-6">
      <div className="w-full max-w-4xl">
        {/* Header / Stepper */}
        <div className="mb-10 text-center">
          <h1
            className="text-3xl md:text-4xl font-extrabold text-[#1A2E1A] mb-8"
            style={{ fontFamily: "'Bitter', Georgia, serif" }}
          >
            Household Calculator
          </h1>
          <div className="flex items-center justify-center max-w-2xl mx-auto">
            {STEPS.map((step, idx) => (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center relative z-10 w-24">
                  <div className={getStepClass(step.id)}>
                    {step.id < currentStep ? (
                      <span className="material-symbols-outlined text-xl">check</span>
                    ) : (
                      <span className="material-symbols-outlined text-xl">{step.icon}</span>
                    )}
                  </div>
                  <span
                    className={`mt-3 text-xs font-semibold uppercase tracking-wider transition-colors duration-300 ${
                      step.id <= currentStep ? 'text-[#065F46]' : 'text-[#A0826D]'
                    }`}
                    style={{ fontFamily: 'Fira Sans, sans-serif' }}
                  >
                    {step.label}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className="flex-1 h-1 mx-2 bg-[#D8F3DC] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#10B981] transition-all duration-500 ease-in-out"
                      style={{ width: step.id < currentStep ? '100%' : '0%' }}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="nature-card bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-[#C2CDBA] mb-8 min-h-[400px]">
          {/* STEP 1: ELECTRICITY */}
          {currentStep === 1 && (
            <div className="space-y-10 animate-fade-in">
              <div className="text-center mb-8">
                <h2
                  className="text-2xl font-bold text-[#1A2E1A] mb-2"
                  style={{ fontFamily: "'Bitter', Georgia, serif" }}
                >
                  Electricity Usage
                </h2>
                <p className="text-[#4A5568] text-sm" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  Estimate your average monthly electricity consumption.
                </p>
              </div>

              <div>
                <label className="flex justify-between text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-6">
                  <span>Monthly Usage</span>
                  <span className="text-[#0891B2] bg-[#0891B215] px-3 py-1 rounded-full">{kwh} kWh</span>
                </label>
                <div className="relative pt-4 pb-2">
                  <div className="absolute top-1/2 left-0 w-full h-2 bg-[#D8F3DC] rounded-full -translate-y-1/2" />
                  <div
                    className="absolute top-1/2 left-0 h-2 bg-gradient-to-r from-[#10B981] to-[#0891B2] rounded-full -translate-y-1/2 pointer-events-none"
                    style={{ width: `${sliderPercent(kwh, 50, 2000)}%` }}
                  />
                  <input
                    type="range"
                    min="50"
                    max="2000"
                    step="10"
                    value={kwh}
                    onChange={(e) => setKwh(parseInt(e.target.value))}
                    className="w-full absolute top-1/2 left-0 -translate-y-1/2 h-2 opacity-0 cursor-pointer"
                  />
                  <div
                    className="w-6 h-6 bg-white border-2 border-[#0891B2] rounded-full shadow-md absolute top-1/2 -translate-y-1/2 pointer-events-none transition-transform hover:scale-110"
                    style={{ left: `calc(${sliderPercent(kwh, 50, 2000)}% - 12px)` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-[#52796F] mt-2 font-medium">
                  <span>50 kWh</span>
                  <span>2000+ kWh</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-4">
                  Energy Source
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setSource('grid')}
                    className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 ${
                      source === 'grid'
                        ? 'border-[#0891B2] bg-[#0891B208] shadow-sm'
                        : 'border-[#D8F3DC] hover:border-[#10B981]'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        source === 'grid' ? 'bg-[#0891B2] text-white' : 'bg-[#E5E7EB] text-[#4B5563]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]">power</span>
                    </div>
                    <div className="text-left">
                      <p
                        className={`font-bold ${source === 'grid' ? 'text-[#064E3B]' : 'text-[#4B5563]'}`}
                        style={{ fontFamily: 'Fira Sans, sans-serif' }}
                      >
                        Standard Grid
                      </p>
                      <p className="text-xs text-[#6B7280]">Mixed energy sources</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setSource('renewable')}
                    className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 ${
                      source === 'renewable'
                        ? 'border-[#10B981] bg-[#10B98108] shadow-sm'
                        : 'border-[#D8F3DC] hover:border-[#10B981]'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        source === 'renewable' ? 'bg-[#10B981] text-white' : 'bg-[#E5E7EB] text-[#4B5563]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]">solar_power</span>
                    </div>
                    <div className="text-left">
                      <p
                        className={`font-bold ${
                          source === 'renewable' ? 'text-[#064E3B]' : 'text-[#4B5563]'
                        }`}
                        style={{ fontFamily: 'Fira Sans, sans-serif' }}
                      >
                        100% Renewable
                      </p>
                      <p className="text-xs text-[#6B7280]">Solar, Wind, Hydro</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: HEATING & COOLING */}
          {currentStep === 2 && (
            <div className="space-y-10 animate-fade-in">
              <div className="text-center mb-8">
                <h2
                  className="text-2xl font-bold text-[#1A2E1A] mb-2"
                  style={{ fontFamily: "'Bitter', Georgia, serif" }}
                >
                  Climate Control
                </h2>
                <p className="text-[#4A5568] text-sm" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  How do you keep your home comfortable?
                </p>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-4">
                  Primary Heating Source
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {HEATING_TYPES.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setHeatingType(type.value)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-200 ${
                        heatingType === type.value
                          ? 'border-[#F59E0B] bg-[#F59E0B08] shadow-sm transform scale-105'
                          : 'border-[#D8F3DC] hover:border-[#FCD34D] hover:bg-[#FEFEF5]'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[28px]"
                        style={{ color: heatingType === type.value ? '#D97706' : '#9CA3AF' }}
                      >
                        {type.icon}
                      </span>
                      <span
                        className={`text-sm font-bold ${
                          heatingType === type.value ? 'text-[#92400E]' : 'text-[#4B5563]'
                        }`}
                        style={{ fontFamily: 'Fira Sans, sans-serif' }}
                      >
                        {type.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex justify-between text-sm font-bold text-[#064E3B] uppercase tracking-wide mb-6">
                  <span>Monthly Heating Cost</span>
                  <span className="text-[#F59E0B] bg-[#F59E0B15] px-3 py-1 rounded-full">
                    ${heatingCost}
                  </span>
                </label>
                <div className="relative pt-4 pb-2">
                  <div className="absolute top-1/2 left-0 w-full h-2 bg-[#D8F3DC] rounded-full -translate-y-1/2" />
                  <div
                    className="absolute top-1/2 left-0 h-2 bg-gradient-to-r from-[#FCD34D] to-[#F59E0B] rounded-full -translate-y-1/2 pointer-events-none"
                    style={{ width: `${sliderPercent(heatingCost, 0, 500)}%` }}
                  />
                  <input
                    type="range"
                    min="0"
                    max="500"
                    step="10"
                    value={heatingCost}
                    onChange={(e) => setHeatingCost(parseInt(e.target.value))}
                    className="w-full absolute top-1/2 left-0 -translate-y-1/2 h-2 opacity-0 cursor-pointer"
                  />
                  <div
                    className="w-6 h-6 bg-white border-2 border-[#F59E0B] rounded-full shadow-md absolute top-1/2 -translate-y-1/2 pointer-events-none transition-transform hover:scale-110"
                    style={{ left: `calc(${sliderPercent(heatingCost, 0, 500)}% - 12px)` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-5 bg-[#F3F4F6] rounded-2xl border border-[#E5E7EB]">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#3B82F6] text-[24px]">ac_unit</span>
                  <div>
                    <p className="text-sm font-bold text-[#1F2937]" style={{ fontFamily: 'Fira Sans, sans-serif' }}>
                      Air Conditioning
                    </p>
                    <p className="text-xs text-[#6B7280]">Regular use during summer months</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={usesAC}
                    onChange={(e) => setUsesAC(e.target.checked)}
                  />
                  <div className="w-11 h-6 bg-[#D1D5DB] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#3B82F6]"></div>
                </label>
              </div>
            </div>
          )}

          {/* STEP 3: RESIDENTS */}
          {currentStep === 3 && (
            <div className="space-y-10 animate-fade-in">
              <div className="text-center mb-8">
                <h2
                  className="text-2xl font-bold text-[#1A2E1A] mb-2"
                  style={{ fontFamily: "'Bitter', Georgia, serif" }}
                >
                  Household Size
                </h2>
                <p className="text-[#4A5568] text-sm" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  How many people share this energy consumption?
                </p>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    onClick={() => setResidents(num)}
                    className="flex flex-col items-center gap-1 p-4 rounded-2xl transition-all duration-300"
                    style={{
                      border: `2px solid ${residents === num ? '#0891B2' : '#6EE7B7'}`,
                      backgroundColor: residents === num ? '#0891B2' : 'transparent',
                      transform: residents === num ? 'scale(1.05)' : 'scale(1)',
                    }}
                  >
                    <span
                      className="material-symbols-outlined text-[28px]"
                      style={{ color: residents === num ? '#fff' : '#065F46' }}
                    >
                      person
                    </span>
                    <span
                      className="text-lg font-bold"
                      style={{
                        fontFamily: 'Fira Sans, serif',
                        color: residents === num ? '#fff' : '#064E3B',
                      }}
                    >
                      {num}
                    </span>
                    <span
                      className="text-[10px] font-semibold uppercase tracking-wide"
                      style={{
                        fontFamily: 'Fira Sans, sans-serif',
                        color: residents === num ? '#fff' : '#065F46',
                      }}
                    >
                      {num === 1 ? 'Person' : 'People'}
                    </span>
                  </button>
                ))}
              </div>

              {/* Summary preview */}
              <div
                className="mt-8 p-5 rounded-3xl"
                style={{
                  backgroundColor: '#0891B208',
                  border: '1px solid #6EE7B7',
                }}
              >
                <p
                  className="text-xs font-semibold text-[#065F46] uppercase tracking-wider mb-3"
                  style={{ fontFamily: 'Fira Sans, sans-serif' }}
                >
                  Summary
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#0891B2] text-[18px]">bolt</span>
                    <span className="text-sm text-[#064E3B]">{kwh} kWh / mo</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#0891B2] text-[18px]">solar_power</span>
                    <span className="text-sm text-[#064E3B] capitalize">{source === 'grid' ? 'Standard Grid' : 'Renewable'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#0891B2] text-[18px]">local_fire_department</span>
                    <span className="text-sm text-[#064E3B] capitalize">{heatingType.replace('_', ' ')} · ${heatingCost}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#0891B2] text-[18px]">group</span>
                    <span className="text-sm text-[#064E3B]">{residents} {residents === 1 ? 'Person' : 'People'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Navigation Buttons ─────────────────────────────── */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleBack}
            className="btn-nature-outline flex items-center gap-2 px-6 py-3 rounded-3xl text-sm font-semibold transition-all duration-200"
            style={{
              color: '#0891B2',
              border: '2px solid #0891B2',
              backgroundColor: 'transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0891B2';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#0891B2';
            }}
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Back
          </button>

          {currentStep < 3 ? (
            <button
              onClick={handleNext}
              className="btn-nature-primary flex items-center gap-2 px-8 py-3 rounded-3xl text-white text-sm font-semibold transition-all duration-200 shadow-md"
              style={{ backgroundColor: '#0891B2' }}
            >
              Next
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          ) : (
            <button
              onClick={calculateEmissions}
              disabled={loading}
              className="btn-nature-primary flex items-center gap-2 px-8 py-3 rounded-3xl text-white text-sm font-semibold transition-all duration-200 shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: loading ? '#52796F' : 'linear-gradient(135deg, #0891B2, #10B981)',
              }}
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
                  Calculating…
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">calculate</span>
                  Calculate My Footprint
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
