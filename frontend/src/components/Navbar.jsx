import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAtelier } from '../context/AtelierContext';
import { ATELIER_EMBLEM_URL, PATRON_AVATAR_URL } from '../data/cars';
import { velocitySound } from '../utils/soundEngine';

export default function Navbar() {
  const {
    cars,
    vault,
    compare,
    telemetry,
    backendInfo,
    setSearchOpen,
    setVaultOpen,
    openTestDriveModal,
    setTradeInOpen,
  } = useAtelier();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'py-space-sm transition-colors text-primary font-bold shadow-[inset_0_-2px_0_0_#f2ca50] text-sm'
      : 'text-on-surface-variant hover:text-on-surface text-sm font-semibold py-space-sm transition-colors';

  const handleNavClick = () => {
    velocitySound.playClick();
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.8)] border-b border-white/5">
      <div className="h-20 w-full px-space-md sm:px-space-xl flex items-center justify-between">
        {/* Logo & Emblem */}
        <div className="flex items-center gap-space-lg">
          <Link
            to="/"
            onClick={handleNavClick}
            className="flex items-center gap-space-sm group"
          >
            <img
              alt="VELOCITY MOTORS Emblem"
              className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
              src={ATELIER_EMBLEM_URL}
            />
            <div className="flex flex-col">
              <span className="font-display text-xl uppercase tracking-wider text-on-surface leading-none font-bold">
                Velocity
              </span>
              <span className="text-[10px] uppercase tracking-widest text-primary font-bold">
                Motors Atelier
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation Menu */}
        <nav className="hidden xl:flex items-center gap-space-lg">
          <NavLink to="/" end onClick={handleNavClick} className={navLinkClass}>
            Home
          </NavLink>

          <div className="relative flex items-center">
            <NavLink to="/inventory" onClick={handleNavClick} className={navLinkClass}>
              Explore Cars
            </NavLink>
            <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded-DEFAULT bg-surface-container-high text-primary uppercase font-bold tracking-wider">
              {cars.length} Allocations
            </span>
          </div>

          <NavLink to="/categories" onClick={handleNavClick} className={navLinkClass}>
            Categories
          </NavLink>

          <div className="relative flex items-center">
            <NavLink to="/compare" onClick={handleNavClick} className={navLinkClass}>
              Compare
            </NavLink>
            <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded-DEFAULT bg-primary-container text-on-primary-container uppercase font-bold">
              {compare.length} Selected
            </span>
          </div>

          <NavLink to="/about" onClick={handleNavClick} className={navLinkClass}>
            About
          </NavLink>

          <NavLink to="/contact" onClick={handleNavClick} className={navLinkClass}>
            Private Desk
          </NavLink>

          <div className="relative flex items-center">
            <NavLink to="/concierge" onClick={handleNavClick} className={navLinkClass}>
              Concierge Desk
            </NavLink>
            <span className="ml-1.5 text-[9px] px-1.5 py-0.5 rounded-DEFAULT bg-primary/20 text-primary border border-primary/40 uppercase font-bold tracking-wider">
              Executive
            </span>
          </div>
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-space-sm sm:gap-space-md">
          {/* Quick Search Palette Button */}
          <button
            type="button"
            onClick={() => {
              velocitySound.playClick();
              setSearchOpen(true);
            }}
            title="Global Search (Ctrl+K)"
            className="p-2 sm:p-space-sm rounded-DEFAULT bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-2 group"
          >
            <span className="material-symbols-outlined block text-xl">search</span>
            <span className="hidden md:inline-block text-[11px] text-outline font-mono px-1.5 py-0.5 bg-surface-container-lowest rounded">
              ⌘K
            </span>
          </button>

          {/* Vault (Wishlist) Button */}
          <button
            type="button"
            onClick={() => {
              velocitySound.playClick();
              setVaultOpen(true);
            }}
            title="Open Private Vault"
            className="relative p-2 sm:p-space-sm rounded-DEFAULT bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined block text-xl">favorite</span>
            {vault.length > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] bg-primary text-on-primary w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {vault.length}
              </span>
            )}
          </button>

          {/* Book Test Drive Button */}
          <button
            type="button"
            onClick={() => openTestDriveModal('ferrari-296-gtb')}
            className="hidden sm:inline-flex items-center justify-center px-space-md lg:px-space-lg py-2 rounded-DEFAULT bg-primary-container text-on-primary-container text-xs uppercase tracking-widest font-bold hover:bg-primary transition-all gold-glow"
          >
            Book Test Drive
          </button>

          {/* Sovereign Collector Profile Avatar */}
          <div className="relative group cursor-pointer">
            <div className="p-0.5 rounded-full bg-primary-container/40 hover:bg-primary transition-all">
              <img
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover"
                src={PATRON_AVATAR_URL}
              />
            </div>
            {/* Profile Quick Flyout */}
            <div className="absolute right-0 top-10 w-64 bg-surface-container-lowest p-space-md rounded-DEFAULT border border-white/10 shadow-2xl opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all z-50">
              <div className="flex flex-col pb-2 border-b border-white/5">
                <span className="text-xs uppercase text-primary font-bold tracking-widest">
                  Sovereign Patron
                </span>
                <span className="text-sm font-bold text-on-surface">Rajeshwar V. Rao</span>
                <span className="text-[11px] text-outline">Bonded Vault ID: VM-BLR-094</span>
              </div>
              <div className="flex flex-col gap-1 pt-2 text-xs">
                <Link
                  to="/inventory"
                  className="py-1 text-on-surface-variant hover:text-primary transition-colors flex items-center justify-between"
                >
                  <span>Atelier Allocations</span>
                  <span className="text-[10px] text-outline font-mono">
                    {cars.length} Available
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setVaultOpen(true)}
                  className="py-1 text-left text-on-surface-variant hover:text-primary transition-colors flex items-center justify-between"
                >
                  <span>Private Vault</span>
                  <span className="text-[10px] text-primary font-bold">{vault.length} Saved</span>
                </button>
                <Link
                  to="/compare"
                  className="py-1 text-on-surface-variant hover:text-primary transition-colors flex items-center justify-between"
                >
                  <span>Comparison Bench</span>
                  <span className="text-[10px] text-outline font-mono">
                    {compare.length} Active
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            title="Toggle Menu"
            className="xl:hidden p-2 rounded-DEFAULT bg-surface-container text-on-surface"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Live Telemetry & Atelier Ticker Ribbon */}
      <div className="h-8 w-full bg-surface-container-lowest/95 border-t border-white/5 px-space-md sm:px-space-xl flex items-center justify-between text-[11px] font-mono text-outline overflow-x-auto whitespace-nowrap">
        <div className="flex items-center gap-4">
          <span
            className={`inline-flex items-center gap-1.5 font-bold ${
              backendInfo.online ? 'text-emerald-400' : 'text-primary'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full animate-pulse ${
                backendInfo.online ? 'bg-emerald-400' : 'bg-primary'
              }`}
            />
            <span>
              {backendInfo.online
                ? `ATELIER REST ENGINE: ONLINE (${backendInfo.version})`
                : 'ATELIER TELEMETRY: LOCAL MODE'}
            </span>
          </span>
          <span className="text-white/20">|</span>
          <span className="text-on-surface-variant flex items-center gap-2">
            {telemetry.circuits.map((circuit, idx) => (
              <React.Fragment key={circuit.name}>
                {idx > 0 && <span className="text-white/20">•</span>}
                <span>
                  🏁 {circuit.name}: {circuit.tempC}°C {circuit.condition}
                </span>
              </React.Fragment>
            ))}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-primary/90 hidden md:inline-flex items-center gap-2">
            <span>💱 EUR/INR ₹{telemetry.forexRates.EUR_INR}</span>
            <span className="text-white/20">•</span>
            <span>USD/INR ₹{telemetry.forexRates.USD_INR}</span>
            <span className="text-white/20">•</span>
            <span>GBP/INR ₹{telemetry.forexRates.GBP_INR}</span>
          </span>
          <span className="text-white/20 hidden md:inline">|</span>
          <button
            type="button"
            onClick={() => {
              velocitySound.playClick();
              setTradeInOpen(true);
            }}
            className="text-primary hover:text-primary-fixed underline text-xs font-bold uppercase tracking-wider"
          >
            + Appraise Trade-In
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-low border-b border-white/10 px-space-md py-space-md flex flex-col gap-space-sm">
          {[
            { to: '/', label: 'Home' },
            { to: '/inventory', label: `Explore Cars (${cars.length})` },
            { to: '/categories', label: 'Categories' },
            { to: '/compare', label: `Comparative Matrix (${compare.length})` },
            { to: '/dossier/ferrari-296-gtb', label: 'Flagship Dossier' },
            { to: '/concierge', label: 'Concierge Desk (Executive)' },
            { to: '/about', label: 'About Velocity Atelier' },
            { to: '/contact', label: 'Private Concierge Desk' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={handleNavClick}
              className={`py-2 text-sm font-semibold ${
                location.pathname === item.to ? 'text-primary' : 'text-on-surface'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openTestDriveModal('ferrari-296-gtb');
            }}
            className="w-full py-2.5 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold mt-2"
          >
            Book Private Test Drive
          </button>
        </div>
      )}
    </header>
  );
}
