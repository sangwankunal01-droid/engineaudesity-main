import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAtelier } from '../context/AtelierContext';
import { ATELIER_EMBLEM_URL } from '../data/cars';
import { velocitySound } from '../utils/soundEngine';

export default function Footer() {
  const { cars, setFilters, showToast } = useAtelier();
  const navigate = useNavigate();
  const [dispatchEmail, setDispatchEmail] = useState('');

  const handleCategoryClick = (categoryId) => {
    velocitySound.playClick();
    setFilters((prev) => ({ ...prev, category: categoryId }));
    navigate('/inventory');
  };

  const handleJoinDispatch = (e) => {
    e.preventDefault();
    if (!dispatchEmail.trim()) return;
    velocitySound.playGoldChime();
    showToast('Subscribed to confidential dispatch.');
    setDispatchEmail('');
  };

  return (
    <footer className="w-full bg-surface-container-lowest text-on-surface-variant pt-space-xl pb-space-lg border-t border-white/5 mt-auto">
      <div className="w-full px-space-md sm:px-space-xl max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl mb-space-xl">
        {/* Brand & Mission */}
        <div className="lg:col-span-2 flex flex-col gap-space-md pr-space-lg">
          <Link to="/" className="flex items-center gap-space-sm cursor-pointer">
            <img
              alt="VELOCITY MOTORS Emblem"
              className="h-8 w-auto object-contain"
              src={ATELIER_EMBLEM_URL}
            />
            <span className="font-display text-xl uppercase tracking-wider text-on-surface font-bold">
              Velocity Motors
            </span>
          </Link>
          <p className="text-xs text-on-surface-variant leading-relaxed max-w-md">
            Private automotive atelier serving discerning collectors globally. Precision engineering,
            peerless curation, and discreet acquisition of the world&apos;s most coveted hypercars
            and classic icons.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[10px] px-2 py-1 rounded-DEFAULT bg-surface-container text-primary uppercase font-bold tracking-wider">
              ISO 9001 Concierge Certified
            </span>
            <span className="text-[10px] px-2 py-1 rounded-DEFAULT bg-surface-container text-secondary uppercase font-bold tracking-wider">
              Bespoke Provenance Verified
            </span>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-primary font-bold mb-1">
            Car Disciplines
          </span>
          <button
            type="button"
            onClick={() => handleCategoryClick('supercar')}
            className="text-left text-xs hover:text-primary transition-colors"
          >
            Hypercars &amp; Track
          </button>
          <button
            type="button"
            onClick={() => handleCategoryClick('sedan')}
            className="text-left text-xs hover:text-primary transition-colors"
          >
            Grand Touring &amp; Saloons
          </button>
          <button
            type="button"
            onClick={() => handleCategoryClick('suv')}
            className="text-left text-xs hover:text-primary transition-colors"
          >
            Performance SUVs
          </button>
          <button
            type="button"
            onClick={() => handleCategoryClick('ev')}
            className="text-left text-xs hover:text-primary transition-colors"
          >
            Electrified Architecture
          </button>
          <Link
            to="/inventory"
            className="text-xs hover:text-primary transition-colors"
          >
            All {cars.length} Allocations
          </Link>
        </div>

        {/* Private Ateliers */}
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-primary font-bold mb-1">
            Private Ateliers
          </span>
          <div className="text-xs">
            <p className="text-on-surface font-semibold">Mumbai BKC</p>
            <p className="text-outline text-[11px]">Bandra Kurla Complex</p>
          </div>
          <div className="text-xs">
            <p className="text-on-surface font-semibold">Delhi NCR</p>
            <p className="text-outline text-[11px]">Aerocity Horizon Pavilion</p>
          </div>
          <div className="text-xs">
            <p className="text-on-surface font-semibold">Bengaluru</p>
            <p className="text-outline text-[11px]">Lavelle Road Gallery</p>
          </div>
          <div className="text-xs">
            <p className="text-on-surface font-semibold">Dubai DIFC</p>
            <p className="text-outline text-[11px]">Gate Precinct 04</p>
          </div>
        </div>

        {/* Atelier Dispatch */}
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-primary font-bold mb-1">
            Atelier Dispatch
          </span>
          <p className="text-xs text-on-surface-variant">
            Receive privileged notices on private allocations.
          </p>
          <form onSubmit={handleJoinDispatch} className="flex flex-col gap-1 mt-1">
            <div className="flex items-center rounded-DEFAULT bg-surface-container-low p-1 border border-white/5">
              <input
                type="email"
                required
                value={dispatchEmail}
                onChange={(e) => setDispatchEmail(e.target.value)}
                placeholder="CONFIDENTIAL INBOX"
                className="bg-transparent px-2 py-1 text-xs text-on-surface placeholder:text-outline focus:outline-none w-full font-mono"
              />
              <button
                type="submit"
                className="px-3 py-1 rounded-DEFAULT bg-primary-container text-on-primary-container text-xs uppercase font-bold hover:bg-primary transition-colors"
              >
                Join
              </button>
            </div>
            <span className="text-[10px] text-outline">Instant confirmation protocol</span>
          </form>
        </div>
      </div>

      {/* Copyright & Disclaimer */}
      <div className="w-full px-space-md sm:px-space-xl max-w-7xl mx-auto pt-space-md border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-outline">
        <p>© 2025 VELOCITY MOTORS ATELIER. ALL RIGHTS RESERVED. SOVEREIGN CLIENTELE NETWORK.</p>
        <div className="flex items-center gap-space-lg">
          <Link to="/about" className="hover:text-on-surface transition-colors">
            Discreet Privacy Protocol
          </Link>
          <Link to="/about" className="hover:text-on-surface transition-colors">
            Commission Terms
          </Link>
          <Link to="/contact" className="hover:text-on-surface transition-colors">
            Concierge Dispatch
          </Link>
        </div>
      </div>
    </footer>
  );
}
