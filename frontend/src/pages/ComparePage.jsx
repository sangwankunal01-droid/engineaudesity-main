import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtelier } from '../context/AtelierContext';
import { velocitySound } from '../utils/soundEngine';

export default function ComparePage() {
  const {
    cars,
    compare,
    getCarById,
    toggleCompare,
    addToCompare,
    openTestDriveModal,
    showToast,
  } = useAtelier();
  const navigate = useNavigate();

  const [deltasHighlighted, setDeltasHighlighted] = useState(false);
  const [savedLabel, setSavedLabel] = useState('Save Portfolio');
  const candidateDrawerRef = useRef(null);

  const selectedCars = compare.map((id) => getCarById(id)).filter(Boolean);
  const candidates = cars.filter((c) => !compare.includes(c.id));

  const totalHP = selectedCars.reduce((sum, c) => sum + c.power, 0);
  const avgAcc = selectedCars.length
    ? (selectedCars.reduce((sum, c) => sum + c.acceleration, 0) / selectedCars.length).toFixed(2)
    : '0.00';

  const maxHP = Math.max(...selectedCars.map((c) => c.power));
  const minAcc = Math.min(...selectedCars.map((c) => c.acceleration));
  const maxSpeed = Math.max(...selectedCars.map((c) => c.topSpeed));
  const minWeight = Math.min(...selectedCars.map((c) => c.dryWeight));

  const toggleDifferences = () => {
    velocitySound.playClick();
    setDeltasHighlighted((prev) => {
      const next = !prev;
      showToast(
        next ? 'Leading telemetry differentials illuminated.' : 'Standard matrix alignment restored.'
      );
      return next;
    });
  };

  const handleSavePortfolio = () => {
    velocitySound.playGoldChime();
    setSavedLabel('Dossier Saved');
    showToast('Telemetry matrix locked to your Atelier Collector Profile.');
  };

  const renderMatrixRow = (label, getter, isHighlight) => (
    <div
      key={label}
      className="grid grid-cols-12 gap-space-md py-3 px-space-md border-b border-white/5 items-center hover:bg-surface-container/40 transition-colors"
    >
      <div className="col-span-3 text-xs text-outline font-medium uppercase tracking-wider">
        {label}
      </div>
      {selectedCars.map((car) => {
        const val = getter(car);
        const active = isHighlight && isHighlight(car);
        return (
          <div
            key={car.id}
            className={`col-span-3 text-sm ${
              active
                ? 'text-primary font-bold bg-primary/10 p-1.5 rounded-DEFAULT border border-primary/30 flex items-center justify-between'
                : 'text-on-surface font-medium'
            }`}
          >
            <span>{val}</span>
            {active && (
              <span className="material-symbols-outlined text-sm text-primary">military_tech</span>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flex flex-col w-full relative overflow-hidden">
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Matrix Header Section */}
      <div className="w-full px-space-md sm:px-space-xl pt-space-lg pb-space-md max-w-[1720px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
          <div className="flex flex-col max-w-4xl">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs uppercase tracking-widest text-primary font-bold">
                Precision Telemetry Bench · Direct Head-to-Head
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-DEFAULT bg-surface-container-high text-outline uppercase font-mono">
                Matrix v4.8
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl text-on-surface uppercase font-extrabold tracking-tight">
              Velocity Technical Matrix
            </h1>
            <p className="text-sm text-secondary mt-1 max-w-3xl">
              Evaluate performance dynamics, technical architecture, and telemetry across your
              curated shortlist.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleDifferences}
              className={`px-space-md py-2 rounded-DEFAULT text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-1.5 border border-white/10 ${
                deltasHighlighted
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-base ${
                  deltasHighlighted ? 'text-on-primary' : 'text-primary'
                }`}
              >
                compare_arrows
              </span>
              <span>Highlight Deltas</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-space-md py-2 rounded-DEFAULT bg-surface-container hover:bg-surface-container-high text-on-surface text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-1.5 border border-white/10"
            >
              <span className="material-symbols-outlined text-base">download</span>
              <span>Export Dossier</span>
            </button>

            <button
              type="button"
              onClick={handleSavePortfolio}
              className="px-space-md py-2 rounded-DEFAULT bg-primary-container text-on-primary-container hover:bg-primary text-xs uppercase tracking-widest font-bold transition-all flex items-center gap-1.5 shadow-lg gold-glow"
            >
              <span className="material-symbols-outlined text-base">bookmark_add</span>
              <span>{savedLabel}</span>
            </button>
          </div>
        </div>

        {/* Telemetry Summary Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-space-md p-space-sm rounded-DEFAULT bg-surface-container-lowest border border-white/5">
          <div className="flex flex-col px-space-sm py-1">
            <span className="text-[10px] uppercase text-outline font-bold">
              Shortlist Benchmark
            </span>
            <span className="font-display text-lg text-on-surface font-bold">
              {selectedCars.length} Supercars Selected
            </span>
          </div>
          <div className="flex flex-col px-space-sm py-1">
            <span className="text-[10px] uppercase text-outline font-bold">Combined Output</span>
            <span className="font-display text-lg text-primary font-bold">
              {totalHP.toLocaleString('en-IN')} HP Combined
            </span>
          </div>
          <div className="flex flex-col px-space-sm py-1">
            <span className="text-[10px] uppercase text-outline font-bold">
              Median Acceleration
            </span>
            <span className="font-display text-lg text-on-surface font-bold">
              {avgAcc}s (0-100 km/h Avg)
            </span>
          </div>
          <div className="flex flex-col px-space-sm py-1">
            <span className="text-[10px] uppercase text-outline font-bold">
              Atelier Allocation
            </span>
            <span className="font-display text-lg text-secondary font-bold">
              Immediate Bonded Delivery
            </span>
          </div>
        </div>
      </div>

      {/* Comparison Matrix Bench Wrapper */}
      <div className="w-full px-space-md sm:px-space-xl pb-space-xl max-w-[1720px] mx-auto overflow-x-auto relative z-10">
        <div className="min-w-[1020px] flex flex-col">
          {/* Sticky Header with Cars */}
          <div className="sticky top-28 z-30 bg-surface/95 backdrop-blur-xl pt-2 pb-4 border-b border-white/10">
            <div className="grid grid-cols-12 gap-space-md items-stretch">
              <div className="col-span-3 rounded-DEFAULT bg-surface-container-low p-space-md flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase text-primary tracking-widest font-bold">
                    Comparative Matrix
                  </span>
                  <h3 className="font-display text-xl text-on-surface font-bold">
                    Atelier Spec Deck
                  </h3>
                  <p className="text-xs text-outline mt-1">
                    Direct engineering telemetry verified via Velocity Technical Lab.
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-secondary uppercase font-bold">
                    All Prices Ex-Showroom
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-DEFAULT bg-surface-container text-primary font-bold">
                    INR Standard
                  </span>
                </div>
              </div>

              {selectedCars.map((car) => (
                <div
                  key={car.id}
                  className="col-span-3 rounded-DEFAULT bg-surface-container p-space-md flex flex-col justify-between relative group hover:bg-surface-container-high transition-all shadow-md border border-white/5"
                >
                  <button
                    type="button"
                    title="Remove from Matrix"
                    onClick={() => toggleCompare(car.id)}
                    className="absolute top-2 right-2 p-1 rounded-full bg-surface-container-lowest/80 text-outline hover:text-error transition-colors"
                  >
                    <span className="material-symbols-outlined text-base">close</span>
                  </button>
                  <div>
                    <div className="flex items-center gap-1 text-primary mb-1">
                      <span
                        className="material-symbols-outlined text-xs"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        verified
                      </span>
                      <span className="text-[10px] uppercase tracking-wider font-bold">
                        {car.marqueHouse.split(' ')[0]} Verified
                      </span>
                    </div>
                    <h4
                      onClick={() => navigate(`/dossier/${car.id}`)}
                      className="text-base text-on-surface font-bold hover:text-primary cursor-pointer"
                    >
                      {car.name}
                    </h4>
                    <p className="font-display text-lg text-primary font-bold my-1">
                      {car.priceDisplay}
                    </p>
                    <div
                      onClick={() => navigate(`/dossier/${car.id}`)}
                      className="relative w-full h-28 my-2 overflow-hidden rounded-DEFAULT bg-surface-container-lowest cursor-pointer"
                    >
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        src={car.images.exterior}
                        alt={car.name}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/dossier/${car.id}`)}
                      className="flex-1 py-1.5 rounded-DEFAULT bg-primary text-on-primary text-[10px] uppercase font-bold hover:bg-primary-fixed"
                    >
                      Dossier
                    </button>
                    <button
                      type="button"
                      onClick={() => openTestDriveModal(car.id)}
                      className="py-1.5 px-3 rounded-DEFAULT bg-surface-container-high text-on-surface text-[10px] uppercase hover:text-primary font-bold"
                    >
                      Test Drive
                    </button>
                  </div>
                </div>
              ))}

              {selectedCars.length < 3 && (
                <div
                  onClick={() =>
                    candidateDrawerRef.current?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="col-span-3 rounded-DEFAULT border-2 border-dashed border-white/10 p-space-md flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-4xl text-outline mb-2">
                    add_circle
                  </span>
                  <span className="text-sm text-on-surface font-semibold">
                    Add Third Vehicle
                  </span>
                  <span className="text-[10px] text-outline mt-1 uppercase">
                    Choose from Curated Inventory
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Telemetry Rows */}
          <div className="flex flex-col mt-4">
            <div className="py-2 px-space-md bg-surface-container-lowest uppercase tracking-widest text-xs text-primary font-bold">
              1. Powertrain &amp; Dynamic Output
            </div>
            {renderMatrixRow('Engine Architecture', (c) => c.engine)}
            {renderMatrixRow('Displacement / Battery', (c) => c.displacement)}
            {renderMatrixRow(
              'Horsepower (BHP)',
              (c) => `${c.power} HP`,
              (c) => deltasHighlighted && c.power === maxHP
            )}
            {renderMatrixRow('Peak Torque', (c) => c.torque)}
            {renderMatrixRow(
              '0-100 km/h (Sprint)',
              (c) => `${c.acceleration}s`,
              (c) => deltasHighlighted && c.acceleration === minAcc
            )}
            {renderMatrixRow(
              'Top Speed (V-Max)',
              (c) => `${c.topSpeed} km/h`,
              (c) => deltasHighlighted && c.topSpeed === maxSpeed
            )}

            <div className="py-2 px-space-md bg-surface-container-lowest uppercase tracking-widest text-xs text-primary font-bold mt-4">
              2. Chassis &amp; Aerodynamic Load
            </div>
            {renderMatrixRow('Transmission', (c) => c.transmission)}
            {renderMatrixRow('Drivetrain Telemetry', (c) => c.drivetrain)}
            {renderMatrixRow(
              'Dry Kerb Weight',
              (c) => `${c.dryWeight} kg`,
              (c) => deltasHighlighted && c.dryWeight === minWeight
            )}
            {renderMatrixRow('Power-to-Weight', (c) => c.powerToWeight)}
            {renderMatrixRow('Aero Downforce Load', (c) => c.downforce)}
            {renderMatrixRow('Braking (100 - 0 km/h)', (c) => c.braking100To0)}

            <div className="py-2 px-space-md bg-surface-container-lowest uppercase tracking-widest text-xs text-primary font-bold mt-4">
              3. Atelier Provenance &amp; Allocation
            </div>
            {renderMatrixRow('Allocation Batch', (c) => c.allocation)}
            {renderMatrixRow('Chassis VIN', (c) => c.chassisVin)}
            {renderMatrixRow('Bonded Suite Location', (c) => c.location)}
            {renderMatrixRow('Odometer Mileage', (c) => c.mileage)}
          </div>
        </div>

        {/* Candidate Cars Drawer */}
        <div
          ref={candidateDrawerRef}
          className="mt-space-xl p-space-lg bg-surface-container-low rounded-xl border border-white/5"
        >
          <div className="flex items-center justify-between mb-space-md pb-2 border-b border-white/5">
            <div>
              <span className="text-xs text-primary uppercase font-bold tracking-widest">
                Atelier Vault Reserve
              </span>
              <h3 className="font-display text-xl text-on-surface uppercase font-bold mt-0.5">
                Available Candidates for Comparative Bench
              </h3>
            </div>
            <span className="text-xs text-outline">
              Select any vehicle to engage into Matrix (Max 4)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {candidates.length === 0 ? (
              <p className="col-span-full text-center text-outline text-xs">
                All available atelier models are already integrated into the active bench.
              </p>
            ) : (
              candidates.map((car) => (
                <div
                  key={car.id}
                  className="rounded-DEFAULT bg-surface-container p-space-md flex flex-col justify-between hover:bg-surface-container-high transition-all group shadow-sm border border-white/5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-secondary uppercase font-bold">
                        {car.marqueHouse}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-DEFAULT bg-surface-container-highest text-secondary uppercase font-bold">
                        {car.power} HP
                      </span>
                    </div>
                    <h4 className="text-base text-on-surface font-bold">{car.name}</h4>
                    <p className="font-display text-lg text-primary font-bold my-1">
                      {car.priceDisplay}
                    </p>
                    <div className="relative w-full h-28 my-2 overflow-hidden rounded-DEFAULT bg-surface-container-lowest">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        src={car.images.exterior}
                        alt={car.name}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-1 text-center text-[10px] text-outline my-2">
                      <div className="bg-surface-container-low p-1 rounded-DEFAULT">
                        <span className="block text-on-surface font-bold">
                          {car.acceleration}s
                        </span>
                        0-100
                      </div>
                      <div className="bg-surface-container-low p-1 rounded-DEFAULT">
                        <span className="block text-on-surface font-bold">{car.topSpeed}</span>
                        V-Max
                      </div>
                      <div className="bg-surface-container-low p-1 rounded-DEFAULT">
                        <span className="block text-on-surface font-bold">{car.dryWeight}kg</span>
                        Dry Wt
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCompare(car.id)}
                    className="mt-2 w-full py-2 rounded-DEFAULT bg-surface-container-highest group-hover:bg-primary text-on-surface group-hover:text-on-primary text-[11px] uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                    <span>Engage into Matrix</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
