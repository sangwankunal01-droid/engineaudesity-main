import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtelier } from '../context/AtelierContext';

export default function VaultDrawer() {
  const {
    vault,
    vaultOpen,
    setVaultOpen,
    getCarById,
    toggleVault,
    openTestDriveModal,
  } = useAtelier();
  const navigate = useNavigate();

  if (!vaultOpen) return null;

  const savedCars = vault.map((id) => getCarById(id)).filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 transition-opacity duration-300">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={() => setVaultOpen(false)}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-surface-container-lowest border-l border-white/10 shadow-2xl flex flex-col">
        <div className="p-space-lg border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">favorite</span>
            <span className="font-display text-lg text-on-surface uppercase font-bold">
              Private Atelier Vault
            </span>
            <span className="text-xs px-2 py-0.5 rounded-DEFAULT bg-primary text-on-primary font-bold">
              {vault.length} Vehicles
            </span>
          </div>
          <button
            type="button"
            onClick={() => setVaultOpen(false)}
            className="p-1 rounded text-outline hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-space-md flex flex-col gap-2">
          {savedCars.length === 0 ? (
            <div className="p-space-xl text-center text-outline">
              <span className="material-symbols-outlined text-5xl mb-2 text-outline/50">
                favorite_border
              </span>
              <p className="text-sm font-semibold text-on-surface">
                Your Atelier Vault is Empty
              </p>
              <p className="text-xs mt-1">
                Tap the heart icon on any hypercar in the collection to reserve it in your private
                portfolio.
              </p>
              <button
                type="button"
                onClick={() => {
                  setVaultOpen(false);
                  navigate('/inventory');
                }}
                className="mt-space-md px-space-md py-2 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase font-bold"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            savedCars.map((car) => (
              <div
                key={car.id}
                className="p-space-sm bg-surface-container rounded-DEFAULT border border-white/5 flex gap-space-sm items-center relative group"
              >
                <img
                  className="w-24 h-16 object-cover rounded-DEFAULT"
                  src={car.images.exterior}
                  alt={car.name}
                />
                <div className="flex-1 min-w-0">
                  <h4
                    onClick={() => {
                      setVaultOpen(false);
                      navigate(`/dossier/${car.id}`);
                    }}
                    className="text-sm text-on-surface font-bold truncate cursor-pointer hover:text-primary"
                  >
                    {car.name}
                  </h4>
                  <p className="text-xs text-primary font-bold">{car.priceDisplay}</p>
                  <span className="text-[11px] text-outline">
                    {car.power} HP • {car.acceleration}s
                  </span>
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    type="button"
                    title="View Dossier"
                    onClick={() => {
                      setVaultOpen(false);
                      navigate(`/dossier/${car.id}`);
                    }}
                    className="p-1 text-outline hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-base">visibility</span>
                  </button>
                  <button
                    type="button"
                    title="Remove from Vault"
                    onClick={() => toggleVault(car.id)}
                    className="p-1 text-outline hover:text-error transition-colors"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-space-md border-t border-white/5 bg-surface-container flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs text-outline">
            <span>Bonded Storage</span>
            <span className="text-primary font-semibold">Immediate Priority Dispatch</span>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-1">
            <button
              type="button"
              onClick={() => {
                setVaultOpen(false);
                navigate('/compare');
              }}
              className="py-2.5 rounded-DEFAULT bg-surface-container-high text-on-surface text-xs uppercase font-bold hover:text-primary"
            >
              Compare Vault
            </button>
            <button
              type="button"
              onClick={() => {
                setVaultOpen(false);
                openTestDriveModal(vault[0] || 'ferrari-296-gtb');
              }}
              className="py-2.5 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase font-bold hover:bg-primary-fixed gold-glow"
            >
              Schedule Drives
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
