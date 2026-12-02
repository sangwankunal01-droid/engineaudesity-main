import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtelier } from '../context/AtelierContext';

export default function VehicleCard({ car, variant = 'showroom' }) {
  const { vault, compare, toggleVault, toggleCompare, openTestDriveModal } = useAtelier();
  const navigate = useNavigate();

  const isSaved = vault.includes(car.id);
  const isCompared = compare.includes(car.id);

  if (variant === 'list') {
    return (
      <article className="p-space-md bg-surface-container-low rounded-DEFAULT border border-white/5 hover:border-primary/40 flex flex-col md:flex-row items-center gap-space-md shadow-md">
        <div
          onClick={() => navigate(`/dossier/${car.id}`)}
          className="w-full md:w-56 h-36 shrink-0 relative rounded-DEFAULT overflow-hidden cursor-pointer"
        >
          <img className="w-full h-full object-cover" src={car.images.exterior} alt={car.name} />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleVault(car.id);
            }}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-surface-container-lowest/80 text-on-surface hover:text-primary"
          >
            <span
              className={`material-symbols-outlined text-base ${isSaved ? 'text-primary' : ''}`}
              style={isSaved ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              favorite
            </span>
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-between w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] text-outline uppercase tracking-wider">
                {car.marqueHouse} • {car.category.toUpperCase()}
              </span>
              <h2
                onClick={() => navigate(`/dossier/${car.id}`)}
                className="font-display text-xl text-on-surface font-bold hover:text-primary cursor-pointer"
              >
                {car.name}
              </h2>
              <p className="text-xs text-on-surface-variant">
                {car.variant} • {car.mileage}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <span className="font-display text-xl text-primary font-bold">
                {car.priceDisplay}
              </span>
              <span className="block text-[10px] text-outline uppercase">Ex-Showroom Bonded</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-space-sm pt-space-xs border-t border-white/5">
            <span className="text-xs text-on-surface-variant font-mono">
              <b>{car.power}</b> HP
            </span>
            <span className="text-xs text-on-surface-variant font-mono">
              <b>{car.acceleration}s</b> (0-100)
            </span>
            <span className="text-xs text-on-surface-variant font-mono">
              <b>{car.topSpeed}</b> km/h
            </span>
            <span className="text-xs text-on-surface-variant font-mono">
              <b>{car.transmission}</b>
            </span>
            <div className="ml-auto flex items-center gap-2">
              <label className="flex items-center gap-1.5 text-outline text-xs uppercase cursor-pointer mr-2">
                <input
                  type="checkbox"
                  checked={isCompared}
                  onChange={() => toggleCompare(car.id)}
                  className="accent-primary"
                />
                <span>Compare</span>
              </label>
              <button
                type="button"
                onClick={() => navigate(`/dossier/${car.id}`)}
                className="px-space-md py-1.5 rounded-DEFAULT bg-primary text-on-primary text-[11px] uppercase font-bold hover:bg-primary-fixed"
              >
                Dossier
              </button>
              <button
                type="button"
                onClick={() => openTestDriveModal(car.id)}
                className="px-space-md py-1.5 rounded-DEFAULT bg-surface-container-high text-on-surface text-[11px] uppercase hover:text-primary"
              >
                Test Drive
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex flex-col bg-surface-container rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/5 hover:border-primary/40">
      <div
        onClick={() => navigate(`/dossier/${car.id}`)}
        className="relative w-full aspect-[16/10] bg-surface-container-lowest overflow-hidden cursor-pointer"
      >
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          src={car.images.exterior}
          alt={car.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-black/20 pointer-events-none" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2.5 py-1 rounded-DEFAULT bg-surface-container-lowest/80 backdrop-blur-md text-primary text-[10px] uppercase tracking-wider font-bold">
            {variant === 'inventory' ? 'Allocated' : `${car.year} Model`}
          </span>
          <span className="px-2.5 py-1 rounded-DEFAULT bg-surface-container-lowest/80 backdrop-blur-md text-on-surface text-[10px] flex items-center gap-1 font-semibold">
            {variant === 'inventory' ? (
              car.location.split(' ')[0]
            ) : (
              <>
                <span
                  className="material-symbols-outlined text-xs text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                {car.rating}
              </>
            )}
          </span>
        </div>
        <button
          type="button"
          title={isSaved ? 'Remove from Vault' : 'Save to Vault'}
          onClick={(e) => {
            e.stopPropagation();
            toggleVault(car.id);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-on-surface hover:text-primary transition-colors"
        >
          <span
            className={`material-symbols-outlined text-base ${isSaved ? 'text-primary' : ''}`}
            style={isSaved ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            favorite
          </span>
        </button>
      </div>

      <div className="p-space-lg flex flex-col flex-1">
        <div className="flex justify-between items-start mb-space-sm gap-2">
          <div className="min-w-0">
            <span className="text-[10px] text-outline uppercase tracking-wider font-bold block">
              {car.marqueHouse}
            </span>
            <h3
              onClick={() => navigate(`/dossier/${car.id}`)}
              className="font-display text-lg text-on-surface leading-tight mt-0.5 cursor-pointer hover:text-primary transition-colors font-bold"
            >
              {car.name}
            </h3>
            <span className="text-xs text-on-surface-variant font-mono block truncate">
              {car.variant}
            </span>
          </div>
          <span className="text-base text-primary font-bold whitespace-nowrap ml-2">
            {car.priceDisplay}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 py-space-sm my-space-sm bg-surface-container-lowest/50 rounded-DEFAULT p-space-sm">
          <div className="flex flex-col text-center">
            <span className="text-[10px] text-outline uppercase">Output</span>
            <span className="text-sm text-on-surface font-bold">{car.power} HP</span>
          </div>
          <div className="flex flex-col text-center">
            <span className="text-[10px] text-outline uppercase">0-100 KM/H</span>
            <span className="text-sm text-on-surface font-bold">{car.acceleration}s</span>
          </div>
          <div className="flex flex-col text-center">
            <span className="text-[10px] text-outline uppercase">V-Max</span>
            <span className="text-sm text-on-surface font-bold">{car.topSpeed} km/h</span>
          </div>
        </div>

        <div className="mt-auto pt-space-sm flex items-center justify-between gap-space-sm">
          <label
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 cursor-pointer text-outline hover:text-on-surface select-none"
          >
            <input
              type="checkbox"
              checked={isCompared}
              onChange={() => toggleCompare(car.id)}
              className="w-4 h-4 accent-primary rounded cursor-pointer"
            />
            <span className="text-[10px] uppercase tracking-wider font-bold">Compare</span>
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate(`/dossier/${car.id}`)}
              className="px-space-md py-2 rounded-DEFAULT bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface text-[11px] uppercase tracking-wider font-bold transition-colors shadow-sm"
            >
              {variant === 'inventory' ? 'Dossier' : 'Atelier Dossier'}
            </button>
            {variant === 'inventory' && (
              <button
                type="button"
                onClick={() => openTestDriveModal(car.id)}
                className="px-space-md py-2 rounded-DEFAULT bg-primary text-on-primary hover:bg-primary-fixed text-[11px] uppercase tracking-wider font-bold transition-colors"
              >
                Test Drive
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
