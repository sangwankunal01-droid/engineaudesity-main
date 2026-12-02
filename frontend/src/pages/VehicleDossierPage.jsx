import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAtelier } from '../context/AtelierContext';
import { calculateEMI, formatINR } from '../utils/formatters';
import { velocitySound } from '../utils/soundEngine';

export default function VehicleDossierPage() {
  const { carId } = useParams();
  const navigate = useNavigate();
  const {
    cars,
    getCarById,
    vault,
    toggleVault,
    addToCompare,
    openTestDriveModal,
    saveBespokeSpec,
    showToast,
  } = useAtelier();

  const car = getCarById(carId || 'ferrari-296-gtb');
  const inVault = vault.includes(car.id);

  const [viewMode, setViewMode] = useState('exterior');
  const [customImage, setCustomImage] = useState(null);
  const [selectedColor, setSelectedColor] = useState(
    car.colors?.[0] || { name: 'Atelier Spec', hex: '#d4af37' }
  );
  const [engineRunning, setEngineRunning] = useState(false);

  // Finance Calculator for this specific vehicle
  const [downPayment, setDownPayment] = useState(Math.round(car.priceINR * 0.35));
  const [tenureMonths, setTenureMonths] = useState(48);
  const [annualRate] = useState(8.5);

  useEffect(() => {
    setViewMode('exterior');
    setCustomImage(null);
    setSelectedColor(car.colors?.[0] || { name: 'Atelier Spec', hex: '#d4af37' });
    setDownPayment(Math.round(car.priceINR * 0.35));
    setEngineRunning(false);
    velocitySound.stopEngine();
    return () => {
      velocitySound.stopEngine();
    };
  }, [car.id, car.priceINR, car.colors]);

  const dpPct = Math.round((downPayment / car.priceINR) * 100);
  const emiData = calculateEMI({
    vehiclePrice: car.priceINR,
    downPaymentPercent: dpPct,
    tenureMonths,
    annualRate,
  });

  const activeImage =
    customImage ||
    (viewMode === 'cockpit'
      ? car.images.cockpit || car.images.exterior
      : viewMode === 'aero'
      ? car.images.aero || car.images.exterior
      : car.images.exterior);

  const thumbnails = [
    { label: 'Exterior Studio', src: car.images.exterior, view: 'exterior' },
    { label: 'Cockpit View', src: car.images.cockpit || car.images.exterior, view: 'cockpit' },
    { label: 'Aero Dynamics', src: car.images.aero || car.images.exterior, view: 'aero' },
    { label: 'Profile Spec', src: car.images.profile || car.images.exterior, view: 'exterior' },
  ];

  if (car.images.engine) {
    thumbnails.push({ label: 'Powertrain', src: car.images.engine, view: 'aero' });
  }

  const handleToggleEngine = () => {
    if (!engineRunning) {
      velocitySound.startEngine(car.soundProfile || 'v6-hybrid');
      setEngineRunning(true);
      showToast(`${car.name} ${car.engine.split(' ')[0]} engine ignited. Idle at 850 RPM.`);
    } else {
      velocitySound.stopEngine();
      setEngineRunning(false);
    }
  };

  const handleRevThrottle = () => {
    setEngineRunning(true);
    velocitySound.revThrottle(8400);
    showToast('Exhaust throttle blip to 8,400 RPM with overrun crackles!', 'speed');
  };

  const handleShare = () => {
    navigator.clipboard
      ?.writeText(window.location.href)
      .then(() => showToast('Dossier link copied to clipboard.'))
      .catch(() => showToast('Share link ready.'));
  };

  const peerAlternatives = cars.filter((c) => c.id !== car.id).slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* Dossier Heading Banner */}
      <section className="w-full px-space-md sm:px-space-xl pt-space-lg pb-space-sm bg-surface border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col gap-2">
          <nav className="flex items-center gap-1.5 text-outline text-xs uppercase tracking-wider">
            <Link to="/" className="hover:text-primary transition-colors">
              Atelier Index
            </Link>
            <span className="text-outline-variant">/</span>
            <Link to="/inventory" className="hover:text-primary transition-colors">
              Current Inventory
            </Link>
            <span className="text-outline-variant">/</span>
            <span className="text-on-surface font-semibold">{car.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md pt-1">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-DEFAULT bg-primary-container text-on-primary-container text-[10px] uppercase tracking-widest font-bold">
                  Provenance Certified
                </span>
                <span className="px-2 py-0.5 rounded-DEFAULT bg-surface-container-high text-primary text-[10px] uppercase tracking-wider font-semibold">
                  {car.allocation}
                </span>
                <span className="px-2 py-0.5 rounded-DEFAULT bg-surface-container-low text-secondary text-[10px] uppercase tracking-wider font-semibold">
                  {car.location}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl text-on-surface uppercase tracking-tight font-extrabold leading-none mt-1">
                {car.name}
              </h1>
              <p className="text-sm text-primary tracking-wide font-medium">{car.variant}</p>
            </div>

            <div className="flex items-center flex-wrap gap-2">
              <button
                type="button"
                onClick={() => toggleVault(car.id)}
                className="flex items-center gap-1.5 px-space-md py-2 rounded-DEFAULT bg-surface-container hover:bg-surface-container-high text-on-surface transition-colors border border-white/5 shadow-sm"
              >
                <span
                  className="material-symbols-outlined text-primary text-lg"
                  style={inVault ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  favorite
                </span>
                <span className="text-xs uppercase tracking-widest text-primary font-bold">
                  {inVault ? 'In Vault' : 'Add to Vault'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-1.5 px-space-md py-2 rounded-DEFAULT bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors border border-white/5"
              >
                <span className="material-symbols-outlined text-lg">share</span>
                <span className="text-xs uppercase tracking-widest">Share</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-space-md py-2 rounded-DEFAULT bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors border border-white/5"
              >
                <span className="material-symbols-outlined text-lg">file_download</span>
                <span className="text-xs uppercase tracking-widest">Spec PDF</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  addToCompare(car.id);
                  navigate('/compare');
                }}
                className="flex items-center gap-1.5 px-space-md py-2 rounded-DEFAULT bg-surface-container-high text-primary hover:bg-surface-variant transition-colors border border-primary/30"
              >
                <span className="material-symbols-outlined text-lg">compare_arrows</span>
                <span className="text-xs uppercase tracking-widest font-bold">Compare Bench</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Studio Canvas & Viewport Showcase */}
      <section className="w-full px-space-md sm:px-space-xl py-space-lg bg-surface max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
          {/* Stage Left: Viewport (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col gap-space-md">
            <div className="relative w-full aspect-[16/10] bg-surface-container-lowest rounded-DEFAULT overflow-hidden shadow-2xl border border-white/10 group">
              <img
                className="w-full h-full object-cover transition-all duration-700"
                src={activeImage}
                alt={car.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-black/30 pointer-events-none" />

              {/* Top Viewport Control Tabs */}
              <div className="absolute top-space-md left-space-md flex items-center gap-1 bg-surface-container-lowest/85 backdrop-blur-md p-1 rounded-DEFAULT border border-white/10">
                {[
                  { id: 'exterior', label: 'Studio 360°' },
                  { id: 'cockpit', label: 'Cockpit View' },
                  { id: 'aero', label: 'Aero Dynamics' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setViewMode(tab.id);
                      setCustomImage(null);
                    }}
                    className={`px-space-md py-1 rounded-DEFAULT text-xs uppercase tracking-widest font-bold transition-all ${
                      viewMode === tab.id && !customImage
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Technical Watermark / VIN Overlay */}
              <div className="absolute bottom-space-md left-space-md flex flex-col pointer-events-none">
                <span className="text-[10px] text-primary tracking-widest uppercase font-bold">
                  Atelier Chassis Ref
                </span>
                <span className="text-sm text-on-surface font-mono tracking-wider">
                  {car.chassisVin}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {thumbnails.map((thumb, idx) => {
                const isActive = activeImage === thumb.src;
                return (
                  <button
                    key={`${thumb.label}-${idx}`}
                    type="button"
                    onClick={() => {
                      setViewMode(thumb.view);
                      setCustomImage(thumb.src);
                    }}
                    className={`w-24 h-16 shrink-0 rounded-DEFAULT overflow-hidden border transition-all ${
                      isActive
                        ? 'border-primary ring-2 ring-primary opacity-100'
                        : 'border-white/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      className="w-full h-full object-cover"
                      src={thumb.src}
                      alt={thumb.label}
                    />
                  </button>
                );
              })}
            </div>

            {/* INTERACTIVE ENGINE ACOUSTICS SOUND SIMULATOR */}
            <div className="p-space-md bg-surface-container-low rounded-DEFAULT border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-space-md shadow-lg">
              <div className="flex items-center gap-space-sm">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">volume_up</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-primary font-bold block">
                    Engine Telemetry &amp; Exhaust Acoustic Simulator
                  </span>
                  <span className="text-sm font-bold text-on-surface">
                    {car.engine.split(' ')[0]}{' '}
                    {car.powertrainType === 'hybrid'
                      ? 'Hybrid'
                      : car.powertrainType.toUpperCase()}
                  </span>
                  <span className="text-[11px] text-outline block">
                    Formula 1 Acoustic Synthesis with Overrun Crackles
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleEngine}
                  className={`px-space-md py-2 rounded-DEFAULT bg-surface-container border hover:border-primary text-on-surface text-xs uppercase font-bold flex items-center gap-1.5 transition-all ${
                    engineRunning ? 'border-primary' : 'border-white/10'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-primary ${
                      engineRunning ? 'animate-pulse' : ''
                    }`}
                  >
                    {engineRunning ? 'stop_circle' : 'play_circle'}
                  </span>
                  <span>{engineRunning ? 'Stop Engine' : 'Start Ignition'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleRevThrottle}
                  className="px-space-md py-2 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase font-bold hover:bg-primary-fixed flex items-center gap-1.5 transition-all gold-glow"
                >
                  <span className="material-symbols-outlined">speed</span>
                  <span>Rev Throttle (8.5k RPM)</span>
                </button>
              </div>
            </div>

            {/* Vehicle Narrative & Factory Options */}
            <div className="p-space-lg bg-surface-container rounded-DEFAULT border border-white/5">
              <h3 className="font-display text-lg uppercase text-on-surface font-bold mb-2">
                Engineering &amp; Provenance Overview
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{car.description}</p>

              <div className="mt-space-md pt-space-md border-t border-white/5">
                <span className="text-xs uppercase text-primary font-bold tracking-widest block mb-2">
                  Factory Specifications &amp; Options
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {car.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-space-xs text-on-surface-variant text-xs"
                    >
                      <span className="material-symbols-outlined text-primary text-base">
                        check_circle
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Stage Right: Quick Telemetry & Concierge Dock (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <div className="p-space-lg bg-surface-container rounded-DEFAULT border border-white/10 shadow-xl flex flex-col gap-space-sm">
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <span className="text-[11px] text-outline uppercase font-bold">
                  Bonded Ex-Showroom
                </span>
                <span className="font-display text-2xl text-primary font-bold">
                  {car.priceDisplay}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 py-1">
                <div className="p-space-sm bg-surface-container-lowest rounded-DEFAULT text-center border border-white/5">
                  <span className="text-[10px] text-outline uppercase block">Output</span>
                  <span className="font-display text-xl text-on-surface font-bold">
                    {car.power} HP
                  </span>
                </div>
                <div className="p-space-sm bg-surface-container-lowest rounded-DEFAULT text-center border border-white/5">
                  <span className="text-[10px] text-outline uppercase block">0-100 km/h</span>
                  <span className="font-display text-xl text-on-surface font-bold">
                    {car.acceleration}s
                  </span>
                </div>
                <div className="p-space-sm bg-surface-container-lowest rounded-DEFAULT text-center border border-white/5">
                  <span className="text-[10px] text-outline uppercase block">V-Max</span>
                  <span className="font-display text-xl text-on-surface font-bold">
                    {car.topSpeed} km/h
                  </span>
                </div>
                <div className="p-space-sm bg-surface-container-lowest rounded-DEFAULT text-center border border-white/5">
                  <span className="text-[10px] text-outline uppercase block">Dry Kerb Wt</span>
                  <span className="font-display text-xl text-on-surface font-bold">
                    {car.dryWeight} kg
                  </span>
                </div>
              </div>

              {/* Bespoke Color Swatch Cluster */}
              <div className="pt-2 border-t border-white/5 flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-outline uppercase font-bold">Atelier Livery</span>
                  <span className="text-primary font-bold">{selectedColor.name}</span>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  {car.colors.map((c) => {
                    const isSelected = selectedColor.name === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        title={c.name}
                        onClick={() => {
                          setSelectedColor(c);
                          showToast(`Selected Atelier Livery: ${c.name}`);
                        }}
                        className={`w-8 h-8 rounded-full border border-white/20 transition-all ${
                          isSelected ? 'ring-2 ring-primary scale-110' : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => openTestDriveModal(car.id)}
                className="w-full mt-2 py-3 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed transition-colors shadow-lg gold-glow"
              >
                Book Private Atelier Test Drive
              </button>

              <button
                type="button"
                onClick={() =>
                  saveBespokeSpec({
                    car,
                    colorName: selectedColor.name,
                    colorHex: selectedColor.hex,
                  })
                }
                className="w-full py-2.5 rounded-DEFAULT bg-surface-container-high border border-primary/40 text-primary text-xs uppercase tracking-widest font-bold hover:bg-surface-bright transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">palette</span>
                <span>Save Bespoke Specification Sheet</span>
              </button>
            </div>

            {/* Tailored Finance Calculator Card */}
            <div className="p-space-md bg-surface-container-low rounded-DEFAULT border border-white/5 flex flex-col gap-space-sm shadow-md">
              <div className="flex items-center justify-between pb-1 border-b border-white/5">
                <span className="text-[11px] text-primary uppercase font-bold tracking-wider">
                  Atelier Finance Estimator
                </span>
                <span className="text-xs text-on-surface font-mono font-bold">
                  {formatINR(emiData.emi)} / mo
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-[11px] text-outline">
                  <span>Down Payment ({dpPct}%)</span>
                  <span className="text-on-surface font-mono">
                    {formatINR(downPayment)} ({dpPct}%)
                  </span>
                </div>
                <input
                  type="range"
                  min={Math.round(car.priceINR * 0.15)}
                  max={Math.round(car.priceINR * 0.8)}
                  step={500000}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-full accent-primary bg-surface-variant h-1 rounded cursor-pointer"
                />
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-[11px] text-outline">
                  <span>Tenure</span>
                  <span className="text-on-surface font-mono">
                    {tenureMonths} Months ({Math.round(tenureMonths / 12)} Yrs)
                  </span>
                </div>
                <input
                  type="range"
                  min="24"
                  max="60"
                  step="12"
                  value={tenureMonths}
                  onChange={(e) => setTenureMonths(Number(e.target.value))}
                  className="w-full accent-primary bg-surface-variant h-1 rounded cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-3 gap-1 text-[10px] bg-surface-container p-2 rounded-DEFAULT text-center font-mono mt-1">
                <div>
                  <span className="text-outline block">Principal</span>
                  <span className="text-on-surface font-bold">
                    {formatINR(emiData.loanAmount)}
                  </span>
                </div>
                <div>
                  <span className="text-outline block">Interest</span>
                  <span className="text-on-surface font-bold">
                    {formatINR(emiData.totalInterest)}
                  </span>
                </div>
                <div>
                  <span className="text-outline block">Total Outlay</span>
                  <span className="text-primary font-bold">{formatINR(emiData.totalOutlay)}</span>
                </div>
              </div>
            </div>

            {/* Direct Support Desk */}
            <div className="p-space-md bg-surface-container rounded-DEFAULT border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-outline uppercase font-bold block">
                  Assigned Atelier Curator
                </span>
                <span className="text-xs font-bold text-on-surface">Karanbir Malhotra</span>
                <span className="text-[10px] text-primary block">+91 22 6902 4400</span>
              </div>
              <Link
                to="/contact"
                className="px-space-md py-1.5 rounded-DEFAULT bg-surface-container-high text-on-surface text-[10px] uppercase font-bold hover:text-primary transition-colors"
              >
                Direct Message
              </Link>
            </div>
          </div>
        </div>

        {/* Full Technical Spec Matrix Sheet */}
        <div className="mt-space-xl p-space-lg bg-surface-container-lowest rounded-xl border border-white/5 shadow-2xl">
          <div className="flex items-center justify-between pb-space-sm mb-space-md border-b border-white/5">
            <div>
              <span className="text-xs text-primary uppercase tracking-widest font-bold">
                Atelier Specification Deck
              </span>
              <h3 className="font-display text-xl text-on-surface uppercase font-bold mt-0.5">
                Comprehensive Telemetry Parameters
              </h3>
            </div>
            <span className="text-xs text-outline font-mono uppercase">
              Verified via Velocity Technical Lab Mumbai
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-space-xl gap-y-2 text-xs">
            {[
              ['Internal Combustion Architecture', car.engine, false],
              ['Displacement', car.displacement, false],
              ['Transmission', car.transmission, false],
              ['Drivetrain Telemetry', car.drivetrain, false],
              ['Maximum Combined Output', `${car.power} ${car.powerUnit}`, true],
              ['Peak Torque', car.torque, false],
              ['0 - 100 km/h Sprint', `${car.acceleration} ${car.accUnit}`, true],
              ['Maximum Velocity (V-Max)', `${car.topSpeed} ${car.speedUnit}`, false],
              ['Dry Kerb Weight', `${car.dryWeight} ${car.weightUnit}`, false],
              ['Power-to-Weight Ratio', car.powerToWeight, false],
              ['Aerodynamic Downforce', car.downforce, false],
              ['Braking Distance (100 - 0 km/h)', car.braking100To0, false],
              ['Delivery / Odometer Mileage', car.mileage, false],
              ['Efficiency / Consumption', car.fuelEconomy, false],
            ].map(([label, value, highlight]) => (
              <div
                key={label}
                className="flex items-center justify-between py-2 border-b border-white/5 gap-4"
              >
                <span className="text-outline uppercase">{label}</span>
                <span
                  className={`font-mono font-bold text-right ${
                    highlight ? 'text-primary' : 'text-on-surface'
                  }`}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Curated Peer Alternatives */}
        <div className="mt-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-md">
            <div>
              <span className="text-xs uppercase tracking-widest text-primary font-bold">
                Comparative Curation
              </span>
              <h3 className="font-display text-2xl text-on-surface uppercase font-bold mt-0.5">
                Synchronous Atelier Alternatives
              </h3>
            </div>
            <Link
              to="/inventory"
              className="text-xs font-bold uppercase tracking-wider text-primary hover:text-on-surface transition-colors flex items-center gap-1"
            >
              <span>View All {cars.length} Allocations</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {peerAlternatives.map((peer) => (
              <div
                key={peer.id}
                className="group bg-surface-container rounded-DEFAULT overflow-hidden flex flex-col justify-between shadow-xl border border-white/5 hover:border-primary/40 transition-all"
              >
                <div
                  onClick={() => navigate(`/dossier/${peer.id}`)}
                  className="relative w-full aspect-[16/10] bg-surface-container-lowest overflow-hidden cursor-pointer"
                >
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={peer.images.exterior}
                    alt={peer.name}
                  />
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-0.5 rounded-DEFAULT bg-surface-container-lowest/80 backdrop-blur-md text-primary text-[10px] uppercase font-bold">
                      {peer.location.split(' ')[0]}
                    </span>
                  </div>
                  <div className="absolute bottom-2 right-2 font-mono font-bold text-on-surface bg-surface-container-lowest/80 px-2 py-0.5 rounded-DEFAULT text-[10px]">
                    {peer.power} HP • 0-100: {peer.acceleration}s
                  </div>
                </div>
                <div className="p-space-md flex flex-col gap-space-sm">
                  <div>
                    <span className="text-[10px] uppercase text-outline">{peer.marqueHouse}</span>
                    <h4 className="font-display text-lg text-on-surface font-bold">{peer.name}</h4>
                    <p className="text-sm text-primary font-bold">{peer.priceDisplay}</p>
                  </div>
                  <Link
                    to={`/dossier/${peer.id}`}
                    className="w-full text-center py-2 rounded-DEFAULT bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface text-[11px] uppercase tracking-widest font-bold transition-colors"
                  >
                    Inspect Dossier
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
