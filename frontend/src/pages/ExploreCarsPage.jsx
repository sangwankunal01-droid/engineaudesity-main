import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import VehicleCard from '../components/VehicleCard';
import { useAtelier } from '../context/AtelierContext';

const MARQUES = [
  'Ferrari',
  'Porsche',
  'Lamborghini',
  'McLaren',
  'Aston Martin',
  'Rolls-Royce',
  'Bentley',
  'Maserati',
];

export default function ExploreCarsPage() {
  const { cars, filters, setFilters, resetFilters } = useAtelier();

  const toggleMarque = (marque) => {
    setFilters((prev) => {
      const exists = prev.marques.includes(marque);
      return {
        ...prev,
        marques: exists
          ? prev.marques.filter((m) => m !== marque)
          : [...prev.marques, marque],
      };
    });
  };

  const filteredCars = useMemo(() => {
    const list = cars.filter((car) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const match =
          car.name.toLowerCase().includes(q) ||
          car.marque.toLowerCase().includes(q) ||
          car.engine.toLowerCase().includes(q) ||
          car.category.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (filters.marques.length > 0 && !filters.marques.includes(car.marque)) {
        return false;
      }
      if (filters.category !== 'all' && car.category !== filters.category) {
        return false;
      }
      if (filters.powertrain !== 'all' && car.powertrainType !== filters.powertrain) {
        return false;
      }
      const carCr = car.priceINR / 10000000;
      if (carCr > filters.maxPriceCr) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (filters.sort === 'price-asc') sorted.sort((a, b) => a.priceINR - b.priceINR);
    else if (filters.sort === 'price-desc') sorted.sort((a, b) => b.priceINR - a.priceINR);
    else if (filters.sort === 'power-desc') sorted.sort((a, b) => b.power - a.power);
    else if (filters.sort === 'acc-asc') sorted.sort((a, b) => a.acceleration - b.acceleration);
    else if (filters.sort === 'year-desc') sorted.sort((a, b) => b.year - a.year);
    return sorted;
  }, [cars, filters]);

  const activeFilterCount =
    (filters.search ? 1 : 0) +
    filters.marques.length +
    (filters.category !== 'all' ? 1 : 0) +
    (filters.powertrain !== 'all' ? 1 : 0) +
    (filters.maxPriceCr < 12 ? 1 : 0);

  return (
    <div className="flex flex-col w-full">
      {/* Inventory Header Banner */}
      <div className="w-full bg-surface-container-lowest py-space-lg border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />
        <div className="w-full px-space-md sm:px-space-xl mx-auto flex flex-col gap-1 relative z-10 max-w-7xl">
          <div className="flex items-center gap-1.5 text-outline text-xs uppercase tracking-widest">
            <Link to="/" className="hover:text-primary transition-colors">
              Atelier
            </Link>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-primary font-bold">Current Inventory</span>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-on-surface-variant">Allocations 2024–2025</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mt-1">
            <div>
              <h1 className="font-display text-3xl sm:text-5xl uppercase font-extrabold text-on-surface tracking-tight">
                The Velocity Atelier
              </h1>
              <p className="text-sm text-on-surface-variant max-w-3xl mt-1">
                Explore {cars.length} certified exotics, bespoke hypercars, luxury performance SUVs,
                and electrified grand tourers available for immediate bonded delivery.
              </p>
            </div>

            <div className="flex items-center gap-space-md bg-surface-container-high/80 p-space-sm rounded-DEFAULT backdrop-blur-md border border-white/5 shadow-lg">
              <div className="flex flex-col px-2">
                <span className="text-[10px] uppercase text-outline font-bold">Atelier Status</span>
                <span className="text-xs text-primary flex items-center gap-1 font-bold">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Live Telemetry Sync
                </span>
              </div>
              <div className="w-px h-6 bg-surface-variant" />
              <div className="flex flex-col px-2">
                <span className="text-[10px] uppercase text-outline font-bold">Bonded Cities</span>
                <span className="text-xs text-on-surface font-semibold">
                  Mumbai • Delhi • BLR • DXB
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Inventory Canvas */}
      <div className="w-full px-space-md sm:px-space-xl mx-auto py-space-lg max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
          {/* Filter Matrix Sidebar */}
          <aside className="lg:col-span-3 flex flex-col gap-space-md">
            <div className="bg-surface-container-low rounded-DEFAULT p-space-md border border-white/5 shadow-xl flex flex-col gap-space-md sticky top-32">
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-lg">tune</span>
                  <span className="text-xs uppercase tracking-wider text-on-surface font-bold">
                    Filter Matrix
                  </span>
                  {activeFilterCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-DEFAULT bg-primary-container text-on-primary-container text-[10px] font-bold">
                      {activeFilterCount} Active
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[11px] uppercase tracking-wider text-outline hover:text-primary transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-xs">restart_alt</span> Reset
                </button>
              </div>

              {/* Price Slider */}
              <div className="flex flex-col gap-1.5 bg-surface-container p-space-sm rounded-DEFAULT">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[11px] uppercase tracking-wider text-outline font-bold">
                    Capital Bracket
                  </span>
                  <span className="text-primary font-bold font-mono">
                    ₹ 75L - ₹ {filters.maxPriceCr.toFixed(2)} Cr
                  </span>
                </div>
                <input
                  type="range"
                  min="75"
                  max="1200"
                  value={Math.round(filters.maxPriceCr * 100)}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      maxPriceCr: Number(e.target.value) / 100,
                    }))
                  }
                  className="w-full accent-primary bg-surface-variant cursor-pointer h-1.5 rounded-DEFAULT"
                />
                <div className="grid grid-cols-2 gap-1 mt-1">
                  {[
                    { label: 'Under ₹ 5 Cr', val: 4.85 },
                    { label: 'Under ₹ 6 Cr', val: 6.0 },
                    { label: 'Under ₹ 8 Cr', val: 8.0 },
                    { label: '₹ 12 Cr (All)', val: 12.0 },
                  ].map((b) => (
                    <button
                      key={b.val}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, maxPriceCr: b.val }))}
                      className={`px-1.5 py-1 text-center rounded-DEFAULT text-[10px] uppercase font-bold transition-colors ${
                        filters.maxPriceCr === b.val
                          ? 'bg-primary/20 text-primary'
                          : 'bg-surface-container-high text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Curated Marques */}
              <div className="flex flex-col gap-1">
                <span className="text-[11px] uppercase tracking-wider text-outline font-bold mb-1">
                  Curated Marques
                </span>
                <div className="flex flex-col gap-1 max-h-52 overflow-y-auto pr-1">
                  {MARQUES.map((m) => {
                    const count = cars.filter((c) => c.marque === m).length;
                    const checked = filters.marques.includes(m);
                    return (
                      <label
                        key={m}
                        className="flex items-center justify-between p-1.5 rounded-DEFAULT hover:bg-surface-container cursor-pointer transition-colors group text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleMarque(m)}
                            className="accent-primary rounded w-3.5 h-3.5"
                          />
                          <span className="text-on-surface group-hover:text-primary">{m}</span>
                        </div>
                        <span className="text-[10px] text-outline font-mono">{count}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Architecture Filter */}
              <div className="flex flex-col gap-1 pt-2 border-t border-white/5">
                <span className="text-[11px] uppercase tracking-wider text-outline font-bold mb-1">
                  Architecture
                </span>
                <div className="grid grid-cols-2 gap-1 text-[11px]">
                  {[
                    { id: 'all', label: `All (${cars.length})` },
                    {
                      id: 'supercar',
                      label: `Supercar (${cars.filter((c) => c.category === 'supercar').length})`,
                    },
                    {
                      id: 'sedan',
                      label: `GT Saloon (${cars.filter((c) => c.category === 'sedan').length})`,
                    },
                    {
                      id: 'suv',
                      label: `SUV (${cars.filter((c) => c.category === 'suv').length})`,
                    },
                    {
                      id: 'ev',
                      label: `Hyper-EV (${cars.filter((c) => c.category === 'ev').length})`,
                    },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, category: cat.id }))}
                      className={`p-1.5 rounded-DEFAULT text-left uppercase transition-colors ${
                        filters.category === cat.id
                          ? 'bg-primary text-on-primary font-bold'
                          : 'bg-surface-container text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Powertrain Filter */}
              <div className="flex flex-col gap-1 pt-2 border-t border-white/5">
                <span className="text-[11px] uppercase tracking-wider text-outline font-bold mb-1">
                  Powertrain
                </span>
                <div className="flex flex-col gap-1 text-xs">
                  {[
                    { id: 'all', label: 'All Powertrains' },
                    { id: 'combustion', label: 'Pure Combustion (ICE)' },
                    { id: 'hybrid', label: 'Electrified Hybrid (PHEV)' },
                    { id: 'electric', label: 'Pure Electric (BEV)' },
                  ].map((p) => (
                    <label
                      key={p.id}
                      className="flex items-center gap-2 cursor-pointer text-on-surface-variant hover:text-on-surface"
                    >
                      <input
                        type="radio"
                        name="powertrain"
                        checked={filters.powertrain === p.id}
                        onChange={() => setFilters((prev) => ({ ...prev, powertrain: p.id }))}
                        className="accent-primary"
                      />
                      <span>{p.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Inventory Results Stage */}
          <section className="lg:col-span-9 flex flex-col gap-space-md">
            {/* Toolbar */}
            <div className="bg-surface-container-low p-space-sm rounded-DEFAULT border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-space-sm">
              <div className="relative w-full sm:w-72">
                <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-outline text-lg">
                  search
                </span>
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                  placeholder="SEARCH MODEL, MARQUE, V8, V12..."
                  className="w-full bg-surface-container-lowest text-xs py-2 pl-9 pr-3 rounded-DEFAULT border border-white/5 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary uppercase font-mono"
                />
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto gap-space-sm">
                <span className="text-xs text-outline font-mono">
                  Viewing {filteredCars.length} of {cars.length} Curated Allocations
                </span>

                <div className="relative">
                  <select
                    value={filters.sort}
                    onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value }))}
                    className="bg-surface-container-lowest text-xs py-2 px-2.5 pr-7 rounded-DEFAULT border border-white/5 text-on-surface cursor-pointer focus:outline-none focus:border-primary uppercase font-mono appearance-none"
                  >
                    <option value="featured">Sort: Atelier Curation</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="power-desc">Horsepower: Highest</option>
                    <option value="acc-asc">0-100: Fastest</option>
                    <option value="year-desc">Year: Newest</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-1.5 top-2 text-outline pointer-events-none text-sm">
                    unfold_more
                  </span>
                </div>

                <div className="flex items-center rounded-DEFAULT bg-surface-container p-0.5 border border-white/5">
                  <button
                    type="button"
                    title="Grid Layout"
                    onClick={() => setFilters((prev) => ({ ...prev, layout: 'grid' }))}
                    className={`p-1 rounded-DEFAULT ${
                      filters.layout === 'grid'
                        ? 'text-primary'
                        : 'text-outline hover:text-on-surface'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">grid_view</span>
                  </button>
                  <button
                    type="button"
                    title="Technical List Layout"
                    onClick={() => setFilters((prev) => ({ ...prev, layout: 'list' }))}
                    className={`p-1 rounded-DEFAULT ${
                      filters.layout === 'list'
                        ? 'text-primary'
                        : 'text-outline hover:text-on-surface'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">view_list</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Cars Listing */}
            {filteredCars.length === 0 ? (
              <div className="p-space-xl text-center bg-surface-container rounded-xl border border-white/5 my-space-lg">
                <span className="material-symbols-outlined text-5xl text-outline mb-2">
                  search_off
                </span>
                <h3 className="font-display text-xl text-on-surface">
                  No Atelier Vehicles Match These Specifications
                </h3>
                <p className="text-sm text-on-surface-variant max-w-md mx-auto mt-2">
                  Adjust your price bracket or marque filters to view available collector
                  allocations.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-space-md px-space-lg py-2 rounded-DEFAULT bg-primary text-on-primary text-xs font-bold uppercase tracking-wider"
                >
                  Reset Filter Matrix
                </button>
              </div>
            ) : filters.layout === 'list' ? (
              <div className="flex flex-col gap-space-md">
                {filteredCars.map((car) => (
                  <VehicleCard key={car.id} car={car} variant="list" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-lg">
                {filteredCars.map((car) => (
                  <VehicleCard key={car.id} car={car} variant="inventory" />
                ))}
              </div>
            )}

            {/* Private Mandate Banner */}
            <div className="bg-gradient-to-r from-surface-container-high via-surface-container-highest to-surface-container-high rounded-DEFAULT p-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md border border-white/10 shadow-xl mt-space-md">
              <div>
                <span className="text-primary text-[10px] uppercase font-bold tracking-widest flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">support_agent</span>
                  Private Client Acquisition Desk
                </span>
                <h3 className="font-display text-xl text-on-surface uppercase font-bold mt-0.5">
                  Seeking an Off-Market Allocation?
                </h3>
                <p className="text-xs text-on-surface-variant max-w-lg mt-1">
                  Our directors maintain ties with collectors in Geneva, London, Dubai, and Monaco.
                  Submit a confidential acquisition mandate.
                </p>
              </div>
              <Link
                to="/contact"
                className="px-space-lg py-2.5 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed transition-colors shadow-lg whitespace-nowrap gold-glow"
              >
                Initiate Mandate
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
