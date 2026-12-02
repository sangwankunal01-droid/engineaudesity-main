import React from 'react';
import { useAtelier } from '../context/AtelierContext';

export default function BespokeSpecModal() {
  const { bespokeSpecReceipt, setBespokeSpecReceipt, showToast } = useAtelier();

  if (!bespokeSpecReceipt) return null;

  const copySpecLink = () => {
    const url = `${window.location.origin}/dossier/${bespokeSpecReceipt.carId}?spec=${bespokeSpecReceipt.specCode}`;
    navigator.clipboard
      ?.writeText(url)
      .then(() => showToast('Bespoke Specification URL copied to clipboard!'))
      .catch(() => showToast(`Spec Code: ${bespokeSpecReceipt.specCode}`));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-space-md">
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        onClick={() => setBespokeSpecReceipt(null)}
      />
      <div className="relative w-full max-w-lg bg-surface-container rounded-xl border border-primary/40 shadow-2xl p-space-lg sm:p-space-xl flex flex-col items-center text-center gap-space-md z-10 gold-glow-lg">
        <div className="w-14 h-14 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-3xl">palette</span>
        </div>

        <div>
          <span className="text-xs text-primary uppercase font-bold tracking-widest block">
            Official Atelier Commission
          </span>
          <h3 className="font-display text-2xl text-on-surface uppercase font-bold">
            Bespoke Specification Certificate
          </h3>
        </div>

        <div className="w-full bg-surface-container-lowest p-space-md rounded-DEFAULT border border-white/10 flex flex-col gap-2 my-1 text-left text-xs font-mono">
          <div className="flex justify-between items-center pb-2 border-b border-white/5">
            <span className="text-outline uppercase text-[10px]">Build Spec Code</span>
            <span className="text-sm font-bold text-primary">{bespokeSpecReceipt.specCode}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-outline">Vehicle</span>
            <span className="text-on-surface font-semibold">{bespokeSpecReceipt.carName}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-outline">Selected Livery</span>
            <div className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full border border-white/20"
                style={{ backgroundColor: bespokeSpecReceipt.colorHex }}
              />
              <span className="text-on-surface">{bespokeSpecReceipt.colorName}</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-outline">Aero Package</span>
            <span className="text-on-surface">Carbon Fiber Atelier High-Downforce</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-outline">Status</span>
            <span className="text-emerald-400 font-bold">Saved in Atelier Database</span>
          </div>
        </div>

        <div className="flex gap-2 w-full mt-2">
          <button
            type="button"
            onClick={copySpecLink}
            className="flex-1 py-2.5 rounded-DEFAULT bg-surface-container-high border border-white/10 text-on-surface text-xs uppercase font-bold hover:text-primary transition-colors"
          >
            Copy Spec Link
          </button>
          <button
            type="button"
            onClick={() => setBespokeSpecReceipt(null)}
            className="flex-1 py-2.5 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase font-bold hover:bg-primary-fixed transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
