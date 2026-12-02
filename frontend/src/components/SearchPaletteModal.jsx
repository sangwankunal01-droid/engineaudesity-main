import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtelier } from '../context/AtelierContext';

export default function SearchPaletteModal() {
  const { cars, searchOpen, setSearchOpen } = useAtelier();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  if (!searchOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = cars.filter((car) => {
    if (!q) return true;
    return (
      car.name.toLowerCase().includes(q) ||
      car.marque.toLowerCase().includes(q) ||
      car.engine.toLowerCase().includes(q) ||
      car.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 p-space-md">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => setSearchOpen(false)}
      />
      <div className="relative w-full max-w-2xl bg-surface-container rounded-xl border border-white/15 shadow-2xl overflow-hidden z-10">
        <div className="p-space-md bg-surface-container-low border-b border-white/10 flex items-center gap-space-sm">
          <span className="material-symbols-outlined text-primary text-2xl">search</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="SEARCH BY MODEL, BRAND, POWER (V8/V12), OR BODY STYLE..."
            className="bg-transparent text-sm text-on-surface placeholder:text-outline focus:outline-none w-full uppercase font-mono"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="text-xs text-outline font-mono px-1.5 py-0.5 bg-surface-container rounded"
          >
            ESC
          </button>
        </div>

        <div className="p-space-md max-h-96 overflow-y-auto flex flex-col gap-2">
          {matches.length === 0 ? (
            <div className="p-space-lg text-center text-outline">
              <p>No telemetry records found for &quot;{query}&quot;.</p>
            </div>
          ) : (
            matches.map((car) => (
              <div
                key={car.id}
                onClick={() => {
                  setSearchOpen(false);
                  navigate(`/dossier/${car.id}`);
                }}
                className="p-space-sm rounded-DEFAULT bg-surface-container hover:bg-surface-container-high transition-colors flex items-center justify-between cursor-pointer border border-transparent hover:border-primary/30"
              >
                <div className="flex items-center gap-space-sm">
                  <img
                    className="w-16 h-10 object-cover rounded-DEFAULT"
                    src={car.images.exterior}
                    alt={car.name}
                  />
                  <div>
                    <h4 className="text-sm text-on-surface font-bold">{car.name}</h4>
                    <span className="text-[11px] text-outline">
                      {car.marqueHouse} • {car.power} HP
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm text-primary font-bold">{car.priceDisplay}</span>
                  <span className="block text-[10px] text-outline uppercase">{car.category}</span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-space-sm bg-surface-container-lowest border-t border-white/5 flex items-center justify-between text-[11px] text-outline px-space-md">
          <span>Quick jump to vehicle dossier</span>
          <span>
            Press <kbd className="px-1 py-0.5 bg-surface-container rounded font-mono">ESC</kbd> to
            exit
          </span>
        </div>
      </div>
    </div>
  );
}
