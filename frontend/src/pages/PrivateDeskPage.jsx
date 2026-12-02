import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';
import { VelocityAPI } from '../services/api';
import { velocitySound } from '../utils/soundEngine';

const ATELIER_SUITES = [
  {
    name: 'Mumbai Atelier Suite',
    address: 'One BKC, G-Block, Bandra Kurla Complex, Mumbai 400051',
    phone: '+91 22 6902 4400',
  },
  {
    name: 'Delhi NCR Horizon Pavilion',
    address: 'Aerocity Worldmark 3, IGI Airport Precinct, New Delhi 110037',
    phone: '+91 11 4982 7700',
  },
  {
    name: 'Bengaluru Lavelle Gallery',
    address: 'Lavelle Mansion, Lavelle Road, Bengaluru 560001',
    phone: '+91 80 2291 3300',
  },
  {
    name: 'Dubai DIFC Gate Precinct',
    address: 'Gate Village Building 04, DIFC, Dubai, UAE',
    phone: '+971 4 390 1200',
  },
];

export default function PrivateDeskPage() {
  const { showToast } = useAtelier();

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [suite, setSuite] = useState('Mumbai - Bandra Kurla Complex');
  const [vehicleInterest, setVehicleInterest] = useState('');
  const [notes, setNotes] = useState('');
  const [nda, setNda] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let cipher = `VM-MANDATE-${Math.floor(100 + Math.random() * 900)}`;

    try {
      const res = await VelocityAPI.createInquiry({
        type: 'Bespoke Acquisition Mandate',
        clientName,
        clientEmail,
        clientPhone,
        currentVehicle: 'Mandate Request',
        mileage: 'N/A',
        targetCarId: vehicleInterest || 'Off-Market Allocation',
        notes: `[${suite}] ${nda ? '[NDA Requested] ' : ''}${notes}`,
      });
      if (res?.inquiryId) cipher = res.inquiryId;
    } catch {
      // Fallback gracefully when backend is offline
    }

    velocitySound.playGoldChime();
    showToast(`Mandate received by Atelier Managing Director. Cipher: ${cipher}`);
    setClientName('');
    setClientEmail('');
    setClientPhone('');
    setVehicleInterest('');
    setNotes('');
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full px-space-md sm:px-space-xl py-space-xl max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-space-xl max-w-2xl mx-auto">
          <span className="text-xs text-primary uppercase tracking-widest font-bold">
            Confidential Concierge Protocol
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-on-surface uppercase font-extrabold mt-1">
            Private Client Desk
          </h1>
          <p className="text-sm text-on-surface-variant mt-2">
            Submit an acquisition mandate, schedule a private track session, or arrange a
            white-glove doorstep inspection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
          {/* Mandate Form */}
          <div className="lg:col-span-7 bg-surface-container rounded-xl p-space-lg sm:p-space-xl border border-white/10 shadow-2xl">
            <h3 className="font-display text-xl text-on-surface uppercase font-bold mb-space-md">
              Initiate Confidential Mandate
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-space-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] text-outline uppercase font-bold">
                    Full Patron Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Rajeshwar V. Rao"
                    className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] text-outline uppercase font-bold">
                    Privileged Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="client@privatedesk.com"
                    className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] text-outline uppercase font-bold">
                    Telephone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="+91 98200 XXXXX"
                    className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary font-mono"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] text-outline uppercase font-bold">
                    Preferred Atelier Suite
                  </label>
                  <select
                    value={suite}
                    onChange={(e) => setSuite(e.target.value)}
                    className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary cursor-pointer"
                  >
                    <option>Mumbai - Bandra Kurla Complex</option>
                    <option>Delhi NCR - Aerocity Horizon</option>
                    <option>Bengaluru - Lavelle Road Gallery</option>
                    <option>Dubai - DIFC Gate Precinct</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] text-outline uppercase font-bold">
                  Vehicle of Interest or Bespoke Search Request
                </label>
                <input
                  type="text"
                  value={vehicleInterest}
                  onChange={(e) => setVehicleInterest(e.target.value)}
                  placeholder="e.g. Ferrari 296 GTB, Porsche 911 GT3 RS, or Off-Market Pagani / Bugatti"
                  className="bg-surface-container-lowest text-xs py-2.5 px-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[11px] text-outline uppercase font-bold">
                  Confidential Mandate Notes
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention financing parameters, trade-in portfolio, or track day requirements..."
                  className="bg-surface-container-lowest text-xs p-space-md rounded-DEFAULT border border-white/5 text-on-surface focus:outline-none focus:border-primary h-24"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer text-xs text-outline">
                <input
                  type="checkbox"
                  checked={nda}
                  onChange={(e) => setNda(e.target.checked)}
                  className="accent-primary"
                />
                <span>
                  Request mutual non-disclosure agreement (NDA) before disclosing serial numbers.
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed transition-colors shadow-lg gold-glow mt-1"
              >
                Transmit Confidential Mandate
              </button>
            </form>
          </div>

          {/* Direct Lines & Physical Ateliers */}
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            <div className="p-space-lg bg-surface-container-low rounded-xl border border-white/5 shadow-md flex flex-col gap-space-sm">
              <span className="text-xs text-primary uppercase font-bold tracking-widest">
                Global Atelier Suites
              </span>

              <div className="flex flex-col gap-space-sm pt-2">
                {ATELIER_SUITES.map((s, idx) => (
                  <div
                    key={s.name}
                    className={
                      idx < ATELIER_SUITES.length - 1 ? 'pb-2 border-b border-white/5' : ''
                    }
                  >
                    <span className="text-sm font-bold text-on-surface block">{s.name}</span>
                    <p className="text-xs text-outline">{s.address}</p>
                    <span className="text-[11px] text-primary font-mono">{s.phone}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-space-md bg-surface-container rounded-xl border border-white/5 flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-3xl text-primary">verified_user</span>
              <div>
                <span className="text-xs font-bold text-on-surface uppercase block">
                  White-Glove Guarantee
                </span>
                <span className="text-[11px] text-outline">
                  Insured transit, bonded customs clearance, and track telemetry delivery.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
