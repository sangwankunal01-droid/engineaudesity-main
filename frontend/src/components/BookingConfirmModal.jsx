import React from 'react';
import { useAtelier } from '../context/AtelierContext';

export default function BookingConfirmModal() {
  const { bookingReceipt, setBookingReceipt } = useAtelier();

  if (!bookingReceipt) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-space-md">
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        onClick={() => setBookingReceipt(null)}
      />
      <div className="relative w-full max-w-lg bg-surface-container rounded-xl border border-primary/40 shadow-2xl p-space-xl flex flex-col items-center text-center gap-space-md z-10 gold-glow-lg">
        <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-3xl">verified</span>
        </div>

        <span className="text-xs text-primary uppercase font-bold tracking-widest">
          White-Glove Protocol Confirmed
        </span>
        <h3 className="font-display text-2xl text-on-surface uppercase font-bold leading-tight">
          Atelier Access Cipher Issued
        </h3>

        <div className="w-full bg-surface-container-lowest p-space-md rounded-DEFAULT border border-white/10 flex flex-col gap-2 my-2 text-left">
          <div className="flex justify-between items-center pb-2 border-b border-white/5">
            <span className="text-[10px] text-outline uppercase font-bold">
              Booking Access Cipher
            </span>
            <span className="text-sm font-mono font-bold text-primary">
              {bookingReceipt.refCode}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-outline">Vehicle</span>
            <span className="text-on-surface font-semibold">{bookingReceipt.carName}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-outline">Client</span>
            <span className="text-on-surface font-semibold">{bookingReceipt.clientName}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-outline">Location</span>
            <span className="text-on-surface font-semibold">{bookingReceipt.atelier}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-outline">Date</span>
            <span className="text-on-surface font-mono">{bookingReceipt.date}</span>
          </div>
        </div>

        <p className="text-xs text-on-surface-variant">
          An Atelier Liaison officer has been assigned. Please present this cipher upon arrival at
          the bonded reception suite.
        </p>

        <button
          type="button"
          onClick={() => setBookingReceipt(null)}
          className="w-full py-2.5 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed transition-colors"
        >
          Acknowledge &amp; Close
        </button>
      </div>
    </div>
  );
}
