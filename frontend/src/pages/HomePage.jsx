import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import VehicleCard from '../components/VehicleCard';
import { useAtelier } from '../context/AtelierContext';
import { HERO_BG_URL } from '../data/cars';
import { calculateEMI, formatINR } from '../utils/formatters';
import { velocitySound } from '../utils/soundEngine';

const PATRON_REVIEWS = [
  {
    quote:
      'The discretion and white-glove logistics for my 296 GTB were peerless. From dyno verification to direct enclosed airfreight into Delhi Aerocity, it felt like an ultra-exclusive private atelier.',
    name: 'Lord Henry M.',
    role: 'Automotive Patron, Geneva / Dubai',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDF0_MatureGentleman_European',
  },
  {
    quote:
      'Acquiring my 992 GT3 RS Weissach through Velocity eliminated months of waitlists. Their mechanical inspection dossier gave me absolute confidence on the track.',
    name: 'Ananya S.',
    role: 'Founding Partner, Mumbai BKC',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuFemaleTechFounder',
  },
  {
    quote:
      'The mechanical telemetry matrix was 80 pages long with cylinder compression figures and telemetry heatmaps. Truly the highest echelon of hypercar stewardship in the subcontinent.',
    name: 'Rajeshwar V. Rao',
    role: 'Heritage Car Trustee, Bengaluru',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDVNqNyBeAJatejcttbEof37JmjrDofzdCL-tXdiIWDN207Q4XdhvrXFvntlJLac44pogjZRvAdkaQV6plIF6Blbyt85G_RAJ4uNjT3Jl7Ey5kPHT41mBBttnywWG22iChwfqs_NYpSo7DoMkJ-OGqOZmzRaVFCcM4keQ0cMwJAsMzazr_hUtRT1mYrZM8w-bbmXwfdhKEWzYykFbenAcoot1dmejhOlO831OWAk8A',
  },
];

export default function HomePage() {
  const { cars, setFilters, openTestDriveModal, showToast } = useAtelier();
  const navigate = useNavigate();

  // Quick Search Dock local state
  const [dockCategory, setDockCategory] = useState('all');
  const [dockMarque, setDockMarque] = useState('all');
  const [dockPriceCr, setDockPriceCr] = useState(8.5);

  // Interactive Finance Calculator state
  const [principalCr, setPrincipalCr] = useState(5.4);
  const [downPct, setDownPct] = useState(30);
  const [tenure, setTenure] = useState(48);

  // Syndicate newsletter state
  const [syndicateEmail, setSyndicateEmail] = useState('');
  const [syndicateSent, setSyndicateSent] = useState(false);

  const emiData = calculateEMI({
    vehiclePrice: principalCr * 10000000,
    downPaymentPercent: downPct,
    tenureMonths: tenure,
    annualRate: 8.5,
  });

  const handleDockSearch = () => {
    velocitySound.playClick();
    setFilters((prev) => ({
      ...prev,
      category: dockCategory,
      marques: dockMarque !== 'all' ? [dockMarque] : [],
      maxPriceCr: Number(dockPriceCr),
    }));
    navigate('/inventory');
  };

  const handleCategoryJump = (categoryId) => {
    velocitySound.playClick();
    setFilters((prev) => ({ ...prev, category: categoryId }));
    navigate('/inventory');
  };

  const handleSyndicateSubmit = (e) => {
    e.preventDefault();
    if (!syndicateEmail.trim()) return;
    setSyndicateSent(true);
    setSyndicateEmail('');
    velocitySound.playGoldChime();
    showToast('Syndicate access cipher requested.');
  };

  const featuredCars = cars.slice(0, 6);

  const disciplines = [
    {
      id: 'supercar',
      icon: 'sports_score',
      title: 'Supercars & Track',
      desc: 'Lightweight carbon tubs, downforce aero wings, and high-revving naturally aspirated engines.',
      count: cars.filter((c) => c.category === 'supercar').length,
    },
    {
      id: 'sedan',
      icon: 'airline_seat_recline_extra',
      title: 'Grand Tourers',
      desc: 'V12 twin-turbo engines, hand-stitched semi-aniline leather, and intercontinental high speed.',
      count: cars.filter((c) => c.category === 'sedan').length,
    },
    {
      id: 'suv',
      icon: 'terrain',
      title: 'Performance SUVs',
      desc: 'Aston Martin DBX707 and super-SUVs with 48V active anti-roll and sports car telemetry.',
      count: cars.filter((c) => c.category === 'suv').length,
    },
    {
      id: 'ev',
      icon: 'electric_bolt',
      title: 'Electrified Hyper-EV',
      desc: 'Whisper-quiet electric propulsion, instant torque, and Starlight interior architecture.',
      count: cars.filter((c) => c.category === 'ev').length,
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest min-h-[640px] lg:min-h-[720px] flex items-center">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center mix-blend-luminosity opacity-40 scale-105 transition-transform duration-1000 ease-out"
          style={{ backgroundImage: `url('${HERO_BG_URL}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface-container-lowest/85" />
        <div className="absolute -top-32 right-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

        <div className="relative w-full px-space-md sm:px-space-xl pt-20 pb-space-xl flex flex-col items-center text-center max-w-7xl mx-auto z-10">
          <div className="inline-flex items-center gap-space-sm px-space-md py-1.5 rounded-full bg-surface-container-high/80 backdrop-blur-md shadow-sm mb-space-lg border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs text-primary tracking-widest uppercase font-bold">
              Atelier Collection • Edition MMXXV
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-on-surface max-w-5xl font-extrabold leading-none">
            Drive Your Dream. <br />
            <span className="bg-gradient-to-r from-primary via-tertiary to-primary-fixed-dim bg-clip-text text-transparent">
              Define Your Journey.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl mt-space-md font-normal leading-relaxed">
            Discover exceptional automobiles crafted for extraordinary experiences. Handcrafted
            precision, electrified exhilaration, and certified heritage for discerning international
            patrons.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-space-md mt-space-xl">
            <Link
              to="/inventory"
              className="inline-flex items-center gap-space-sm px-space-xl py-3.5 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed shadow-xl transition-all duration-300 gold-glow"
            >
              <span>Explore Collection</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
            <button
              type="button"
              onClick={() => openTestDriveModal('ferrari-296-gtb')}
              className="inline-flex items-center gap-space-sm px-space-xl py-3.5 rounded-DEFAULT bg-surface-container/80 backdrop-blur-md text-on-surface text-xs uppercase tracking-widest font-bold hover:bg-surface-container-high transition-all duration-300 border border-white/10"
            >
              <span className="material-symbols-outlined text-base text-primary">speed</span>
              <span>Book Private Test Drive</span>
            </button>
          </div>

          {/* Quick Telemetry Metric Bar */}
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-space-md mt-space-xl pt-space-lg bg-surface-container-low/70 backdrop-blur-lg rounded-xl p-space-lg border border-white/5 shadow-2xl">
            <div className="flex flex-col items-center text-center p-space-xs">
              <span className="font-display text-2xl sm:text-3xl text-primary font-bold">100%</span>
              <span className="text-xs text-on-surface-variant uppercase tracking-wider mt-1">
                Verified Provenance &amp; Dyno
              </span>
            </div>
            <div className="flex flex-col items-center text-center p-space-xs">
              <span className="font-display text-2xl sm:text-3xl text-on-surface font-bold">
                ₹0 Down
              </span>
              <span className="text-xs text-on-surface-variant uppercase tracking-wider mt-1">
                Structured Atelier Financing
              </span>
            </div>
            <div className="flex flex-col items-center text-center p-space-xs">
              <span className="font-display text-2xl sm:text-3xl text-on-surface font-bold">
                48 Hours
              </span>
              <span className="text-xs text-on-surface-variant uppercase tracking-wider mt-1">
                White-Glove Bonded Dispatch
              </span>
            </div>
            <div className="flex flex-col items-center text-center p-space-xs">
              <span className="font-display text-2xl sm:text-3xl text-primary font-bold">
                4 Ateliers
              </span>
              <span className="text-xs text-on-surface-variant uppercase tracking-wider mt-1">
                Mumbai • Delhi • BLR • Dubai
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK SEARCH DOCK */}
      <section
        className="w-full px-space-md sm:px-space-xl -mt-8 relative z-20 max-w-7xl mx-auto"
        id="test-drive-dock"
      >
        <div className="bg-surface-container/95 backdrop-blur-xl p-space-lg rounded-xl shadow-2xl border border-white/10 flex flex-col lg:flex-row items-stretch gap-space-md">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-space-md">
            {/* Silhouette Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] text-outline uppercase tracking-wider font-bold">
                Aero Architecture
              </label>
              <div className="relative">
                <select
                  value={dockCategory}
                  onChange={(e) => setDockCategory(e.target.value)}
                  className="w-full bg-surface-container-lowest text-on-surface text-sm py-3 px-space-md rounded-DEFAULT border border-white/5 focus:outline-none focus:border-primary transition-colors cursor-pointer appearance-none"
                >
                  <option value="all">All Silhouettes</option>
                  <option value="supercar">Supercars &amp; Track (6)</option>
                  <option value="suv">Ultra-Luxury SUVs (1)</option>
                  <option value="sedan">Grand Tourer &amp; Saloon (2)</option>
                  <option value="ev">Electrified Hyper-EV (1)</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-3 text-outline pointer-events-none text-sm">
                  unfold_more
                </span>
              </div>
            </div>

            {/* Marque Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] text-outline uppercase tracking-wider font-bold">
                Heritage Marque
              </label>
              <div className="relative">
                <select
                  value={dockMarque}
                  onChange={(e) => setDockMarque(e.target.value)}
                  className="w-full bg-surface-container-lowest text-on-surface text-sm py-3 px-space-md rounded-DEFAULT border border-white/5 focus:outline-none focus:border-primary transition-colors cursor-pointer appearance-none"
                >
                  <option value="all">Every Atelier House</option>
                  <option value="Ferrari">Ferrari Maranello</option>
                  <option value="Porsche">Porsche Stuttgart</option>
                  <option value="Lamborghini">Lamborghini Sant&apos;Agata</option>
                  <option value="McLaren">McLaren Woking</option>
                  <option value="Aston Martin">Aston Martin Gaydon</option>
                  <option value="Rolls-Royce">Rolls-Royce Goodwood</option>
                  <option value="Bentley">Bentley Crewe</option>
                  <option value="Maserati">Maserati Modena</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-3 text-outline pointer-events-none text-sm">
                  unfold_more
                </span>
              </div>
            </div>

            {/* Price Range */}
            <div className="flex flex-col gap-1.5 justify-center">
              <div className="flex justify-between items-center">
                <label className="text-[11px] text-outline uppercase tracking-wider font-bold">
                  Ceiling Allocation
                </label>
                <span className="text-xs text-primary font-bold font-mono">
                  ₹ {Number(dockPriceCr).toFixed(2)} Cr
                </span>
              </div>
              <div className="py-2 flex items-center">
                <input
                  type="range"
                  min="1.5"
                  max="12"
                  step="0.25"
                  value={dockPriceCr}
                  onChange={(e) => setDockPriceCr(parseFloat(e.target.value))}
                  className="w-full accent-primary bg-surface-container-lowest h-1.5 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={handleDockSearch}
              className="w-full lg:w-auto px-space-xl py-3.5 rounded-DEFAULT bg-primary hover:bg-primary-fixed text-on-primary text-xs uppercase tracking-widest font-bold transition-all shadow-lg flex items-center justify-center gap-2 whitespace-nowrap gold-glow"
            >
              <span className="material-symbols-outlined text-base">search</span>
              <span>Inspect Allocations</span>
            </button>
          </div>
        </div>
      </section>

      {/* SHOWROOM SECTION */}
      <section
        className="w-full px-space-md sm:px-space-xl py-space-xl max-w-7xl mx-auto mt-space-lg"
        id="showroom"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <div className="flex items-center gap-1.5 text-primary text-xs uppercase tracking-widest font-bold mb-1">
              <span className="material-symbols-outlined text-sm">verified</span>
              <span>Curated Flagship Inventory</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-on-surface uppercase font-bold">
              Iconic Engineering Masterpieces
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Verified provenance, dyno-tested telemetry, and bespoke concierge readiness.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/inventory"
              className="px-space-md py-2 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-wider font-bold"
            >
              View All ({cars.length})
            </Link>
            <button
              type="button"
              onClick={() => handleCategoryJump('supercar')}
              className="px-space-md py-2 rounded-DEFAULT bg-surface-container-high text-on-surface-variant hover:text-on-surface text-xs uppercase tracking-wider"
            >
              Supercars
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump('ev')}
              className="px-space-md py-2 rounded-DEFAULT bg-surface-container-high text-on-surface-variant hover:text-on-surface text-xs uppercase tracking-wider"
            >
              Electrified
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {featuredCars.map((car) => (
            <VehicleCard key={car.id} car={car} variant="showroom" />
          ))}
        </div>

        <div className="flex justify-center mt-space-xl">
          <Link
            to="/inventory"
            className="inline-flex items-center gap-space-sm px-space-xl py-3 rounded-DEFAULT bg-surface-container-high hover:bg-surface-variant text-primary text-xs uppercase tracking-widest font-bold transition-all border border-primary/20 hover:border-primary"
          >
            <span>Explore Complete Atelier Matrix ({cars.length} Vehicles)</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* CLASS DISTINCTION & CATEGORIES TEASER */}
      <section className="w-full px-space-md sm:px-space-xl py-space-xl bg-surface-container-low max-w-7xl mx-auto rounded-xl my-space-lg border border-white/5 shadow-inner">
        <div className="flex flex-col items-center text-center mb-space-xl">
          <span className="text-xs text-primary uppercase tracking-widest font-bold">
            Class Distinction
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-on-surface uppercase font-bold mt-1">
            Four Disciplines of Velocity
          </h2>
          <p className="text-sm text-on-surface-variant max-w-xl mt-1">
            Precision engineered silhouettes for circuit supremacy, grand continental touring, and
            electrified serenity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
          {disciplines.map((d) => (
            <div
              key={d.id}
              onClick={() => handleCategoryJump(d.id)}
              className="group p-space-lg rounded-DEFAULT bg-surface-container hover:bg-surface-container-high border border-white/5 hover:border-primary/50 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <span className="material-symbols-outlined text-3xl text-primary mb-2">
                  {d.icon}
                </span>
                <h3 className="font-display text-lg text-on-surface font-bold uppercase">
                  {d.title}
                </h3>
                <p className="text-xs text-on-surface-variant mt-1">{d.desc}</p>
              </div>
              <div className="flex items-center justify-between pt-space-md mt-space-md border-t border-white/5">
                <span className="text-[10px] uppercase text-outline font-mono">
                  {d.count} {d.count === 1 ? 'Allocation' : 'Allocations'}
                </span>
                <span className="material-symbols-outlined text-sm text-primary group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BESPOKE ACQUISITION BANNER (from Stitch Home design) */}
      <section className="w-full px-space-md sm:px-space-xl py-space-lg max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-surface-container-highest via-surface-container to-surface-container-high p-space-xl shadow-xl border border-white/10">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary/10 blur-[80px] pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-xl">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/20 text-primary text-[11px] tracking-widest uppercase font-bold mb-space-sm">
                <span className="material-symbols-outlined text-sm">workspace_premium</span>
                <span>Private Atelier Allocation Privilege</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-on-surface uppercase font-bold">
                The Gold Standard of Bespoke Acquisition
              </h2>
              <p className="text-sm text-on-surface-variant mt-space-sm leading-relaxed">
                Acquire with structured flexibility. Benefit from privileged private client
                financing, zero transfer friction, full escrow handling, and an exclusive private
                track day experience included with every delivery.
              </p>
              <div className="flex flex-wrap gap-space-md mt-space-lg text-xs text-on-surface">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-base">
                    check_circle
                  </span>
                  <span>8.50% Structured Private APR</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-base">
                    check_circle
                  </span>
                  <span>Complimentary Track Masterclass</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-base">
                    check_circle
                  </span>
                  <span>Discreet Off-Market Escrow</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-space-sm w-full lg:w-auto">
              <button
                type="button"
                onClick={() => openTestDriveModal('ferrari-296-gtb')}
                className="px-space-xl py-4 rounded-DEFAULT bg-primary hover:bg-primary-fixed text-on-primary text-xs font-bold uppercase tracking-widest transition-all shadow-md text-center"
              >
                Claim Private Syndicate Terms
              </button>
              <Link
                to="/contact"
                className="px-space-xl py-4 rounded-DEFAULT bg-surface-container-lowest text-on-surface text-xs font-bold uppercase tracking-widest hover:bg-surface-container transition-all text-center border border-white/10"
              >
                Speak with Concierge Partner
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ATELIER FINANCE CALCULATOR */}
      <section className="w-full px-space-md sm:px-space-xl py-space-xl max-w-7xl mx-auto">
        <div className="bg-surface-container rounded-xl p-space-lg sm:p-space-xl border border-white/10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            <span className="text-xs text-primary uppercase tracking-widest font-bold">
              Atelier Private Financial Desk
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-on-surface uppercase font-bold leading-tight">
              Tailored Capital Architecture
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              We orchestrate bespoke, tax-efficient financial structures for sovereign collectors.
              From single bullet facility maturities to corporate lease transfers with zero upfront
              allocation penalties.
            </p>
            <div className="flex flex-col gap-2 pt-2 border-t border-white/5 text-xs text-outline">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">verified</span>
                <span>Tier-1 Bonded Banking Partnerships (Swiss, UAE, Indian HNIs)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">verified</span>
                <span>Confidential Non-Disclosure Agreement Guaranteed</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-container-lowest p-space-lg rounded-xl border border-white/5 shadow-inner flex flex-col gap-space-md">
            {/* Principal Slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-outline uppercase font-bold">Vehicle Capital Allocation</span>
                <span className="text-primary font-bold font-mono text-sm">
                  ₹ {principalCr.toFixed(2)} Cr
                </span>
              </div>
              <input
                type="range"
                min="1.0"
                max="12.0"
                step="0.25"
                value={principalCr}
                onChange={(e) => setPrincipalCr(parseFloat(e.target.value))}
                className="w-full accent-primary bg-surface-container h-1.5 rounded cursor-pointer"
              />
            </div>

            {/* Downpayment Slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-outline uppercase font-bold">
                  Initial Atelier Deposit (Down Payment)
                </span>
                <span className="text-on-surface font-bold font-mono text-sm">
                  {downPct}% ({formatINR(emiData.downPayment)})
                </span>
              </div>
              <input
                type="range"
                min="15"
                max="75"
                step="5"
                value={downPct}
                onChange={(e) => setDownPct(parseInt(e.target.value, 10))}
                className="w-full accent-primary bg-surface-container h-1.5 rounded cursor-pointer"
              />
            </div>

            {/* Tenure Buttons */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-outline uppercase font-bold">Amortization Tenure</span>
              <div className="grid grid-cols-4 gap-2">
                {[24, 36, 48, 60].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTenure(m)}
                    className={`py-2 text-center rounded-DEFAULT text-xs uppercase transition-colors ${
                      tenure === m
                        ? 'bg-primary text-on-primary font-bold'
                        : 'bg-surface-container-high text-on-surface font-semibold'
                    }`}
                  >
                    {m} Mo
                  </button>
                ))}
              </div>
            </div>

            {/* Calculated Output Telemetry */}
            <div className="p-space-md bg-surface-container rounded-DEFAULT border border-white/5 flex flex-col gap-3 mt-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-outline uppercase tracking-wider block">
                    Estimated Structured Outlay
                  </span>
                  <span className="font-display text-2xl text-primary font-bold">
                    {formatINR(emiData.emi)} / mo
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-outline uppercase tracking-wider block">
                    Total Interest Charge
                  </span>
                  <span className="text-sm font-bold text-on-surface font-mono">
                    {formatINR(emiData.totalInterest)}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] text-outline uppercase mb-1">
                  <span>Principal Facility</span>
                  <span>Finance Charge</span>
                </div>
                <div className="w-full h-2 bg-surface-variant rounded-full overflow-hidden flex">
                  <div
                    className="bg-primary h-full transition-all duration-300"
                    style={{ width: `${emiData.principalPct}%` }}
                  />
                  <div className="bg-primary/30 h-full flex-1" />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openTestDriveModal('ferrari-296-gtb')}
              className="w-full py-3 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed transition-colors shadow-lg gold-glow"
            >
              Request Confidential Financial Pre-Approval
            </button>
          </div>
        </div>
      </section>

      {/* PATRON REVIEWS & TESTIMONIALS */}
      <section className="w-full px-space-md sm:px-space-xl py-space-xl max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-space-xl">
          <span className="text-xs text-primary uppercase tracking-widest font-bold">
            Patron Ledger
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-on-surface uppercase font-bold mt-1">
            Endorsed by Discerning Connoisseurs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {PATRON_REVIEWS.map((review) => (
            <div
              key={review.name}
              className="p-space-lg bg-surface-container rounded-xl border border-white/5 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 text-primary mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="text-sm text-on-surface-variant italic">&quot;{review.quote}&quot;</p>
              </div>
              <div className="flex items-center gap-3 pt-space-md mt-space-md border-t border-white/5">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high">
                  <img
                    className="w-full h-full object-cover"
                    src={review.avatar}
                    alt={review.name}
                  />
                </div>
                <div>
                  <span className="text-sm font-bold text-on-surface block">{review.name}</span>
                  <span className="text-[10px] text-outline uppercase font-mono">
                    {review.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SYNDICATE VIP NEWSLETTER DISPATCH */}
      <section className="w-full px-space-md sm:px-space-xl py-space-xl bg-surface-container-lowest max-w-7xl mx-auto rounded-xl my-space-lg shadow-2xl relative overflow-hidden border border-white/5">
        <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-primary/10 blur-[90px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-space-xl">
          <div className="max-w-xl">
            <span className="text-xs text-primary uppercase tracking-widest font-bold">
              Confidential Dispatch
            </span>
            <h2 className="font-display text-2xl sm:text-3xl text-on-surface mt-1 font-bold">
              Join The Velocity Syndicate
            </h2>
            <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
              Receive privileged notice on off-market consignments, homologation specials, and
              direct allocation slots before public release.
            </p>
          </div>
          <div className="w-full md:w-auto flex-1 max-w-md">
            <form onSubmit={handleSyndicateSubmit} className="flex flex-col gap-2">
              <div className="flex items-center rounded-DEFAULT bg-surface-container p-1 border border-white/10">
                <input
                  type="email"
                  required
                  value={syndicateEmail}
                  onChange={(e) => setSyndicateEmail(e.target.value)}
                  placeholder="ENTER CLIENT PRIVILEGED EMAIL"
                  className="bg-transparent px-space-md py-2.5 text-xs text-on-surface placeholder:text-outline focus:outline-none w-full uppercase font-mono"
                />
                <button
                  type="submit"
                  className="px-space-lg py-2.5 rounded-DEFAULT bg-primary hover:bg-primary-fixed text-on-primary text-xs uppercase tracking-wider whitespace-nowrap transition-colors font-bold"
                >
                  Request Invite
                </button>
              </div>
              {syndicateSent && (
                <p className="text-primary text-xs mt-1 font-semibold">
                  ✓ Access cipher requested. An Atelier Private Liaison will contact you.
                </p>
              )}
              <span className="text-[10px] text-outline">
                Guaranteed NDAs adhered to. Zero spam, strictly confidential automotive bulletins.
              </span>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
