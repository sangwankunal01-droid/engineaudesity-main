import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AddCarModal from './components/AddCarModal';
import BespokeSpecModal from './components/BespokeSpecModal';
import BookingConfirmModal from './components/BookingConfirmModal';
import ConciergeChatWidget from './components/ConciergeChatWidget';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import SearchPaletteModal from './components/SearchPaletteModal';
import TestDriveModal from './components/TestDriveModal';
import Toast from './components/Toast';
import TradeInModal from './components/TradeInModal';
import VaultDrawer from './components/VaultDrawer';
import { AtelierProvider } from './context/AtelierContext';
import AboutPage from './pages/AboutPage';
import CategoriesPage from './pages/CategoriesPage';
import ComparePage from './pages/ComparePage';
import ConciergeDeskPage from './pages/ConciergeDeskPage';
import ExploreCarsPage from './pages/ExploreCarsPage';
import HomePage from './pages/HomePage';
import PrivateDeskPage from './pages/PrivateDeskPage';
import VehicleDossierPage from './pages/VehicleDossierPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AtelierProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
          <Navbar />

          <main className="w-full pt-28 flex-1 flex flex-col">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/inventory" element={<ExploreCarsPage />} />
              <Route path="/dossier" element={<VehicleDossierPage />} />
              <Route path="/dossier/:carId" element={<VehicleDossierPage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<PrivateDeskPage />} />
              <Route path="/concierge" element={<ConciergeDeskPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />

          {/* Global Modals, Drawers & Widgets */}
          <VaultDrawer />
          <TestDriveModal />
          <BookingConfirmModal />
          <SearchPaletteModal />
          <TradeInModal />
          <AddCarModal />
          <BespokeSpecModal />
          <ConciergeChatWidget />
          <Toast />
        </div>
      </BrowserRouter>
    </AtelierProvider>
  );
}
