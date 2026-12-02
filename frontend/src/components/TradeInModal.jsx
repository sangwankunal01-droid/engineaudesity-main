import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';

export default function TradeInModal() {
  const { cars, tradeInOpen, setTradeInOpen, submitTradeIn } = useAtelier();

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [currentVehicle, setCurrentVehicle] = useState('');
  const [mileage, setMileage] = useState('');
  const [targetCarId, setTargetCarId] = useState(cars[0]?.id || 'ferrari-296-gtb');
  const [notes, setNotes] = useState('');

  if (!tradeInOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitTradeIn({
      clientName,
      clientEmail,
      currentVehicle,
      mileage,
      targetCarId,
      notes,
    });
    setClientName('');
    setClientEmail('');
    setCurrentVehicle('');
    setMileage('');
    setNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-space-md">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={() => setTradeInOpen(false)}
      />
      <div className="relative w-full max-w-xl bg-surface-container rounded-xl border border-white/10 shadow-2xl p-space-lg sm:p-space-xl flex flex-col gap-space-md z-10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-2 border-b border-white/5">
          <div>
            <span className="text-[10px] text-primary uppercase font-bold tracking-widest block">
              Chief Valuer Intake
            </span>
            <h3 className="font-display text-2xl text-on-surface uppercase font-bold">
              Trade-In Appraisal &amp; Commission
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setTradeInOpen(false)}
            className="p-1 rounded text-outline hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-space-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-outline uppercase font-bold">
                Client Full Name *
              </label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Gautam Singhal"
                className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-outline uppercase font-bold">
                Confidential Email *
              </label>
              <input
                type="email"
                required
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="collector@private.com"
                className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-outline uppercase font-bold">
                Current Hypercar (Trade-In) *
              </label>
              <input
                type="text"
                required
                value={currentVehicle}
                onChange={(e) => setCurrentVehicle(e.target.value)}
                placeholder="e.g. 2022 Porsche 911 GT3 Touring"
                className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-outline uppercase font-bold">
                Odometer Mileage *
              </label>
              <input
                type="text"
                required
                value={mileage}
                onChange={(e) => setMileage(e.target.value)}
                placeholder="3,400 km"
                className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary font-mono"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-outline uppercase font-bold">
              Desired Allocation / Target Vehicle
            </label>
            <select
              value={targetCarId}
              onChange={(e) => setTargetCarId(e.target.value)}
              className="w-full bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary cursor-pointer"
            >
              {cars.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.priceDisplay})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-outline uppercase font-bold">
              Provenance &amp; Specifications Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Single owner, full service record with authorized atelier, factory PTS paint..."
              className="bg-surface-container-lowest text-xs p-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary h-20 resize-none font-mono"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed transition-colors shadow-lg gold-glow mt-1"
          >
            Submit Valuation Dossier to Chief Valuer
          </button>
        </form>
      </div>
    </div>
  );
}
