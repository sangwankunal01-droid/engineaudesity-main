import React, { useEffect, useState } from 'react';
import { useAtelier } from '../context/AtelierContext';

export default function TestDriveModal() {
  const { cars, testDriveModal, closeTestDriveModal, submitTestDrive } = useAtelier();

  const [carId, setCarId] = useState(testDriveModal.carId || 'ferrari-296-gtb');
  const [atelier, setAtelier] = useState('Mumbai BKC Suite');
  const [date, setDate] = useState('2026-12-10');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('collector@atelier.sovereign');
  const [chauffeurService, setChauffeurService] = useState(true);

  useEffect(() => {
    if (testDriveModal.carId) {
      setCarId(testDriveModal.carId);
    }
  }, [testDriveModal.carId]);

  if (!testDriveModal.open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitTestDrive({
      carId,
      clientName,
      clientPhone,
      clientEmail,
      atelier,
      date,
      chauffeurService,
    });
    setClientName('');
    setClientPhone('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-space-md">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={closeTestDriveModal}
      />
      <div className="relative w-full max-w-xl bg-surface-container rounded-xl border border-white/10 shadow-2xl p-space-lg sm:p-space-xl flex flex-col gap-space-md z-10 max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-2 border-b border-white/5">
          <div>
            <span className="text-[10px] text-primary uppercase font-bold tracking-widest block">
              Private Concierge Protocol
            </span>
            <h3 className="font-display text-2xl text-on-surface uppercase font-bold">
              Book Atelier Test Drive
            </h3>
          </div>
          <button
            type="button"
            onClick={closeTestDriveModal}
            className="p-1 rounded text-outline hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-space-md">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-outline uppercase font-bold">
              Select Atelier Allocation *
            </label>
            <div className="relative">
              <select
                value={carId}
                onChange={(e) => setCarId(e.target.value)}
                className="w-full bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary cursor-pointer appearance-none"
              >
                {cars.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.priceDisplay})
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-outline pointer-events-none text-sm">
                unfold_more
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-outline uppercase font-bold">
                Atelier Location *
              </label>
              <select
                value={atelier}
                onChange={(e) => setAtelier(e.target.value)}
                className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary cursor-pointer"
              >
                <option value="Mumbai BKC Suite">Mumbai - Bandra Kurla Complex</option>
                <option value="Delhi Aerocity Pavilion">Delhi NCR - Aerocity Horizon</option>
                <option value="Bengaluru Lavelle Gallery">Bengaluru - Lavelle Road</option>
                <option value="Dubai DIFC Precinct">Dubai - DIFC Gate Precinct</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-outline uppercase font-bold">
                Preferred Date *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary font-mono cursor-pointer"
              />
            </div>
          </div>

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
                placeholder="Lord Sterling Vance"
                className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] text-outline uppercase font-bold">
                Contact Number *
              </label>
              <input
                type="tel"
                required
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="+91 98200 XXXXX"
                className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary font-mono"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-outline uppercase font-bold">
              Confidential Email Address *
            </label>
            <input
              type="email"
              required
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              placeholder="client@patrontrust.com"
              className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary font-mono"
            />
          </div>

          <label className="p-space-sm bg-surface-container-lowest rounded-DEFAULT border border-white/5 text-[11px] text-outline flex items-center gap-2 cursor-pointer hover:border-primary/40 transition-colors">
            <input
              type="checkbox"
              checked={chauffeurService}
              onChange={(e) => setChauffeurService(e.target.checked)}
              className="rounded accent-primary w-4 h-4"
            />
            <span className="material-symbols-outlined text-primary text-base">local_taxi</span>
            <span>
              Complimentary Mercedes-Maybach Chauffeur dispatch to your residence or private
              aviation hangar.
            </span>
          </label>

          <button
            type="submit"
            className="w-full py-3 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed transition-colors shadow-lg gold-glow mt-1"
          >
            Confirm Private Test Drive Session
          </button>
        </form>
      </div>
    </div>
  );
}
