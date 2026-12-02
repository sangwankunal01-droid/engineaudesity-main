import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtelier } from '../context/AtelierContext';
import { velocitySound } from '../utils/soundEngine';

export default function ConciergeDeskPage() {
  const {
    cars,
    bookings,
    inquiries,
    setAddCarOpen,
    setTradeInOpen,
    refreshConciergeData,
    updateBookingStatus,
    cancelBooking,
    updateInquiryStatus,
    deleteAllocation,
  } = useAtelier();

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    refreshConciergeData();
  }, [refreshConciergeData]);

  const totalValuationCr = (
    cars.reduce((sum, c) => sum + (Number(c.priceINR) || 0), 0) / 10000000
  ).toFixed(2);

  const switchTab = (tab) => {
    velocitySound.playClick();
    setActiveTab(tab);
  };

  const getStatusBadgeClass = (status) => {
    if (status === 'Chauffeur Dispatched') {
      return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    }
    if (status === 'Completed') {
      return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    }
    if (status === 'Cancelled') {
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    }
    return 'bg-primary/20 text-primary border-primary/30';
  };

  return (
    <div className="flex flex-col w-full">
      {/* Concierge Hero Header */}
      <section className="w-full bg-gradient-to-b from-surface-container-lowest via-surface-container-low to-surface py-space-xl border-b border-white/5">
        <div className="w-full px-space-md sm:px-space-xl max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-space-lg">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs uppercase tracking-widest text-primary font-bold">
                Atelier Executive Command Matrix
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl text-on-surface uppercase font-bold tracking-tight">
              Concierge &amp; Allocation Desk
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1 leading-relaxed">
              Real-time oversight for sovereign client reservations, bonded allocation fleet
              telemetry, and bespoke trade-in appraisals.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => {
                velocitySound.playClick();
                setAddCarOpen(true);
              }}
              className="px-space-lg py-2.5 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed transition-all shadow-lg gold-glow flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">add_circle</span>
              Allocate New Hypercar
            </button>
            <button
              type="button"
              onClick={() => {
                velocitySound.playClick();
                setTradeInOpen(true);
              }}
              className="px-space-lg py-2.5 rounded-DEFAULT bg-surface-container-high border border-white/10 text-on-surface text-xs uppercase tracking-widest font-bold hover:border-primary/50 transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">swap_horiz</span>
              Trade-In Intake
            </button>
          </div>
        </div>
      </section>

      {/* Key Performance Metrics */}
      <section className="w-full px-space-md sm:px-space-xl max-w-7xl mx-auto -mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
          <div className="p-space-md bg-surface-container rounded-xl border border-white/10 shadow-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] text-outline uppercase font-bold tracking-wider block">
                Fleet Valuation
              </span>
              <span className="font-display text-2xl text-primary font-bold">
                ₹ {totalValuationCr} Cr
              </span>
              <span className="text-[10px] text-on-surface-variant block mt-0.5">
                Bonded Atelier Assets
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-xl">account_balance</span>
            </div>
          </div>

          <div className="p-space-md bg-surface-container rounded-xl border border-white/10 shadow-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] text-outline uppercase font-bold tracking-wider block">
                Curated Allocations
              </span>
              <span className="font-display text-2xl text-on-surface font-bold">
                {cars.length} Cars
              </span>
              <span className="text-[10px] text-emerald-400 block mt-0.5">
                100% Verified Telemetry
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <span className="material-symbols-outlined text-xl">sports_score</span>
            </div>
          </div>

          <div className="p-space-md bg-surface-container rounded-xl border border-white/10 shadow-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] text-outline uppercase font-bold tracking-wider block">
                VIP Test Drives
              </span>
              <span className="font-display text-2xl text-primary font-bold">
                {bookings.length} Sessions
              </span>
              <span className="text-[10px] text-on-surface-variant block mt-0.5">
                White-Glove Chauffeur
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-xl">calendar_month</span>
            </div>
          </div>

          <div className="p-space-md bg-surface-container rounded-xl border border-white/10 shadow-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] text-outline uppercase font-bold tracking-wider block">
                Client Inquiries
              </span>
              <span className="font-display text-2xl text-on-surface font-bold">
                {inquiries.length} Inquiries
              </span>
              <span className="text-[10px] text-on-surface-variant block mt-0.5">
                Trade-Ins &amp; Commissions
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-secondary/10 border border-secondary/30 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-xl">mark_email_unread</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Desk Management Workspace */}
      <section className="w-full px-space-md sm:px-space-xl max-w-7xl mx-auto py-space-xl flex flex-col gap-space-lg">
        {/* Tab Switcher */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2 gap-2 flex-wrap">
          <div className="flex items-center gap-space-sm sm:gap-space-md flex-wrap">
            {[
              { id: 'bookings', label: 'VIP Test Drives' },
              { id: 'inquiries', label: 'Trade-Ins & Inquiries' },
              { id: 'fleet', label: 'Live Fleet Inventory' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                className={`px-space-md py-2 rounded-DEFAULT text-xs uppercase font-bold tracking-wider transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={refreshConciergeData}
            title="Reload live data"
            className="p-2 rounded bg-surface-container text-outline hover:text-primary transition-colors flex items-center gap-1 text-xs"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
            <span className="hidden sm:inline">Sync Live</span>
          </button>
        </div>

        {/* TAB 1: VIP TEST DRIVE RESERVATIONS */}
        {activeTab === 'bookings' && (
          <div className="bg-surface-container rounded-xl border border-white/10 shadow-xl overflow-hidden">
            <div className="p-space-md bg-surface-container-low border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-lg">hotel_class</span>
                <span className="font-display text-sm uppercase text-on-surface font-bold">
                  Confirmed VIP Reservations &amp; Circuit Slots
                </span>
              </div>
              <span className="text-xs text-outline font-mono">
                Synced with Bonded Atelier Protocol
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-container-lowest text-outline uppercase font-mono border-b border-white/5 text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Cipher Ref</th>
                    <th className="py-3 px-4">Client Name</th>
                    <th className="py-3 px-4">Allocated Hypercar</th>
                    <th className="py-3 px-4">Atelier Suite</th>
                    <th className="py-3 px-4">Appointment Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Concierge Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-body">
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-6 text-center text-outline">
                        No VIP reservations on file.
                      </td>
                    </tr>
                  ) : (
                    bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-surface-container-high/40 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-primary">{b.id}</td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-on-surface">{b.clientName}</div>
                          <div className="text-[10px] text-outline font-mono">
                            {b.clientPhone || b.clientEmail}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-on-surface">{b.carName}</td>
                        <td className="py-3 px-4 text-outline">{b.atelier}</td>
                        <td className="py-3 px-4 font-mono text-outline">{b.date}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getStatusBadgeClass(
                              b.status
                            )}`}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right space-x-1 whitespace-nowrap">
                          {b.status !== 'Chauffeur Dispatched' && b.status !== 'Completed' && (
                            <button
                              type="button"
                              onClick={() => updateBookingStatus(b.id, 'Chauffeur Dispatched')}
                              className="px-2 py-1 rounded bg-surface-container-high hover:bg-primary hover:text-on-primary text-[10px] uppercase font-bold text-primary border border-primary/30 transition-colors"
                            >
                              Dispatch Maybach
                            </button>
                          )}
                          {b.status !== 'Completed' && (
                            <button
                              type="button"
                              onClick={() => updateBookingStatus(b.id, 'Completed')}
                              className="px-2 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500 hover:text-black text-[10px] uppercase font-bold text-emerald-400 border border-emerald-500/30 transition-colors"
                            >
                              Complete
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => cancelBooking(b.id)}
                            title="Cancel"
                            className="px-1.5 py-1 rounded hover:bg-red-500/20 text-outline hover:text-red-400 text-xs"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: INQUIRIES & APPRAISALS */}
        {activeTab === 'inquiries' && (
          <div className="bg-surface-container rounded-xl border border-white/10 shadow-xl overflow-hidden">
            <div className="p-space-md bg-surface-container-low border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-lg">swap_horiz</span>
                <span className="font-display text-sm uppercase text-on-surface font-bold">
                  Trade-In Appraisals &amp; Bespoke Commission Requests
                </span>
              </div>
              <span className="text-xs text-outline font-mono">
                Assigned to Chief Atelier Valuer
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-container-lowest text-outline uppercase font-mono border-b border-white/5 text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Inquiry ID</th>
                    <th className="py-3 px-4">Client Contact</th>
                    <th className="py-3 px-4">Current Vehicle (Trade-In)</th>
                    <th className="py-3 px-4">Target Allocation</th>
                    <th className="py-3 px-4">Valuation Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-body">
                  {inquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-outline">
                        No client inquiries on file.
                      </td>
                    </tr>
                  ) : (
                    inquiries.map((inq) => (
                      <tr
                        key={inq.id}
                        className="hover:bg-surface-container-high/40 transition-colors"
                      >
                        <td className="py-3 px-4 font-mono font-bold text-secondary">{inq.id}</td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-on-surface">{inq.clientName}</div>
                          <div className="text-[10px] text-outline font-mono">
                            {inq.clientEmail}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono text-primary">
                          {inq.currentVehicle || 'None'}{' '}
                          <span className="text-outline text-[10px]">({inq.mileage})</span>
                        </td>
                        <td className="py-3 px-4 text-on-surface">{inq.targetCarId}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-surface-container-high border border-white/10 text-on-surface">
                            {inq.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              updateInquiryStatus(inq.id, 'Valuation Approved by Chief Valuer')
                            }
                            className="px-2 py-1 rounded bg-primary text-on-primary text-[10px] uppercase font-bold hover:bg-primary-fixed transition-colors"
                          >
                            Approve Valuation
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: FLEET INVENTORY */}
        {activeTab === 'fleet' && (
          <div className="bg-surface-container rounded-xl border border-white/10 shadow-xl overflow-hidden">
            <div className="p-space-md bg-surface-container-low border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-lg">
                  directions_car
                </span>
                <span className="font-display text-sm uppercase text-on-surface font-bold">
                  Bonded Hypercar Inventory Fleet
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAddCarOpen(true)}
                className="px-3 py-1 bg-primary text-on-primary text-[11px] uppercase font-bold rounded"
              >
                + New Allocation
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-container-lowest text-outline uppercase font-mono border-b border-white/5 text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Preview</th>
                    <th className="py-3 px-4">Hypercar Model</th>
                    <th className="py-3 px-4">Marque House</th>
                    <th className="py-3 px-4">Power &amp; Sprint</th>
                    <th className="py-3 px-4">Price (INR)</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-body">
                  {cars.map((car) => (
                    <tr
                      key={car.id}
                      className="hover:bg-surface-container-high/40 transition-colors"
                    >
                      <td className="py-2 px-4">
                        <img
                          src={car.images?.exterior || ''}
                          className="w-12 h-8 object-cover rounded border border-white/10"
                          alt={car.name}
                        />
                      </td>
                      <td className="py-2 px-4">
                        <div className="font-bold text-on-surface">{car.name}</div>
                        <div className="text-[10px] text-outline font-mono">{car.variant}</div>
                      </td>
                      <td className="py-2 px-4 text-outline">{car.marque}</td>
                      <td className="py-2 px-4 font-mono text-primary">
                        {car.power} HP • {car.acceleration}s
                      </td>
                      <td className="py-2 px-4 font-bold text-primary font-mono">
                        {car.priceDisplay}
                      </td>
                      <td className="py-2 px-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          {car.status || 'Available'}
                        </span>
                      </td>
                      <td className="py-2 px-4 text-right space-x-1 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => navigate(`/dossier/${car.id}`)}
                          className="px-2 py-1 rounded bg-surface-container-high text-on-surface text-[10px] uppercase font-bold hover:text-primary transition-colors"
                        >
                          Dossier
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteAllocation(car.id)}
                          title="Remove Allocation"
                          className="p-1 rounded text-outline hover:text-red-400 transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
