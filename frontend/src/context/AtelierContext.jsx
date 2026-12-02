import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_BOOKINGS, INITIAL_INQUIRIES, VELOCITY_CARS } from '../data/cars';
import { VelocityAPI } from '../services/api';
import { velocitySound } from '../utils/soundEngine';

const AtelierContext = createContext(null);

const DEFAULT_FILTERS = {
  search: '',
  marques: [],
  category: 'all',
  maxPriceCr: 12.0,
  minPriceCr: 0.75,
  powertrain: 'all',
  sort: 'featured',
  layout: 'grid',
};

const DEFAULT_TELEMETRY = {
  circuits: [
    { name: 'Fiorano', tempC: '22.4', condition: 'Dry (Optimum Grip)' },
    { name: 'Nürburgring', tempC: '16.2', condition: 'Clear' },
    { name: 'Silverstone', tempC: '18.5', condition: 'High-Downforce' },
  ],
  forexRates: {
    EUR_INR: '91.24',
    USD_INR: '85.80',
    GBP_INR: '109.45',
  },
};

function loadStoredArray(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function AtelierProvider({ children }) {
  const [cars, setCars] = useState(VELOCITY_CARS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [inquiries, setInquiries] = useState(INITIAL_INQUIRIES);
  const [telemetry, setTelemetry] = useState(DEFAULT_TELEMETRY);
  const [backendInfo, setBackendInfo] = useState({ online: false, version: 'LOCAL' });

  const [vault, setVault] = useState(() =>
    loadStoredArray('velocity_vault', ['ferrari-296-gtb', 'porsche-911-gt3-rs'])
  );
  const [compare, setCompare] = useState(() =>
    loadStoredArray('velocity_compare', [
      'ferrari-296-gtb',
      'porsche-911-gt3-rs',
      'aston-martin-dbs-770',
    ])
  );
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // Global overlays state
  const [vaultOpen, setVaultOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [testDriveModal, setTestDriveModal] = useState({ open: false, carId: 'ferrari-296-gtb' });
  const [bookingReceipt, setBookingReceipt] = useState(null);
  const [tradeInOpen, setTradeInOpen] = useState(false);
  const [addCarOpen, setAddCarOpen] = useState(false);
  const [bespokeSpecReceipt, setBespokeSpecReceipt] = useState(null);
  const [conciergeChatOpen, setConciergeChatOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', icon: 'check_circle' });

  const showToast = useCallback((message, icon = 'check_circle') => {
    setToast({ visible: true, message, icon });
  }, []);

  useEffect(() => {
    if (!toast.visible) return undefined;
    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3800);
    return () => clearTimeout(timer);
  }, [toast]);

  // Persist vault and compare lists
  useEffect(() => {
    try {
      localStorage.setItem('velocity_vault', JSON.stringify(vault));
    } catch {
      // Ignore storage errors
    }
  }, [vault]);

  useEffect(() => {
    try {
      localStorage.setItem('velocity_compare', JSON.stringify(compare));
    } catch {
      // Ignore storage errors
    }
  }, [compare]);

  const syncWithBackend = useCallback(async () => {
    try {
      const health = await VelocityAPI.checkHealth();
      if (health && health.status === 'online') {
        setBackendInfo({ online: true, version: health.version || 'v1.0' });
      }
      const carsRes = await VelocityAPI.getCars();
      if (carsRes?.data?.length > 0) {
        setCars(carsRes.data);
      }
      const telRes = await VelocityAPI.getLiveTelemetry();
      if (telRes?.data) {
        setTelemetry(telRes.data);
      }
    } catch {
      setBackendInfo({ online: false, version: 'LOCAL' });
    }
  }, []);

  const refreshConciergeData = useCallback(async () => {
    try {
      const [bookingsRes, inquiriesRes, carsRes] = await Promise.all([
        VelocityAPI.getBookings(),
        VelocityAPI.getInquiries(),
        VelocityAPI.getCars(),
      ]);
      if (bookingsRes?.data) setBookings(bookingsRes.data);
      if (inquiriesRes?.data) setInquiries(inquiriesRes.data);
      if (carsRes?.data) setCars(carsRes.data);
    } catch {
      // Keep local state if backend is not running yet
    }
  }, []);

  useEffect(() => {
    syncWithBackend();
    const interval = setInterval(async () => {
      try {
        const telRes = await VelocityAPI.getLiveTelemetry();
        if (telRes?.data) setTelemetry(telRes.data);
      } catch {
        // Keep cached telemetry
      }
    }, 25000);
    return () => clearInterval(interval);
  }, [syncWithBackend]);

  // Global keyboard shortcuts (Ctrl/Cmd+K & Escape)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        velocitySound.playClick();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setVaultOpen(false);
        setTestDriveModal((prev) => ({ ...prev, open: false }));
        setBookingReceipt(null);
        setTradeInOpen(false);
        setAddCarOpen(false);
        setBespokeSpecReceipt(null);
        setConciergeChatOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const getCarById = useCallback(
    (id) => cars.find((c) => c.id === id) || cars[0],
    [cars]
  );

  const toggleVault = useCallback(
    (carId) => {
      velocitySound.playClick();
      const car = cars.find((c) => c.id === carId);
      setVault((prev) => {
        const exists = prev.includes(carId);
        if (exists) {
          showToast(`${car?.name || 'Vehicle'} removed from your Private Vault.`);
          return prev.filter((id) => id !== carId);
        }
        showToast(`${car?.name || 'Vehicle'} locked into your Private Atelier Vault.`);
        return [...prev, carId];
      });
    },
    [cars, showToast]
  );

  const toggleCompare = useCallback(
    (carId) => {
      velocitySound.playClick();
      const car = cars.find((c) => c.id === carId);
      setCompare((prev) => {
        const exists = prev.includes(carId);
        if (exists) {
          if (prev.length <= 2) {
            showToast('Comparative bench requires at least 2 vehicles.', 'info');
            return prev;
          }
          showToast(`${car?.name || 'Vehicle'} removed from comparison.`);
          return prev.filter((id) => id !== carId);
        }
        if (prev.length >= 4) {
          showToast('Matrix maximum capacity is 4 simultaneous hypercars.', 'warning');
          return prev;
        }
        showToast(`${car?.name || 'Vehicle'} engaged into Comparative Matrix.`);
        return [...prev, carId];
      });
    },
    [cars, showToast]
  );

  const addToCompare = useCallback(
    (carId) => {
      velocitySound.playClick();
      const car = cars.find((c) => c.id === carId);
      setCompare((prev) => {
        if (prev.includes(carId)) return prev;
        if (prev.length >= 4) {
          showToast('Matrix maximum capacity is 4 simultaneous hypercars.', 'warning');
          return prev;
        }
        showToast(`${car?.name || 'Vehicle'} engaged into Comparative Matrix.`);
        return [...prev, carId];
      });
    },
    [cars, showToast]
  );

  const openTestDriveModal = useCallback((carId = 'ferrari-296-gtb') => {
    velocitySound.playClick();
    setTestDriveModal({ open: true, carId });
  }, []);

  const closeTestDriveModal = useCallback(() => {
    velocitySound.playClick();
    setTestDriveModal((prev) => ({ ...prev, open: false }));
  }, []);

  const submitTestDrive = useCallback(
    async ({ carId, clientName, clientPhone, clientEmail, atelier, date, chauffeurService }) => {
      const car = getCarById(carId);
      let refCode =
        'VM-' + atelier.slice(0, 3).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000);

      const newBooking = {
        id: refCode,
        carId,
        carName: `${car.name} (${car.variant})`,
        clientName,
        clientPhone,
        clientEmail,
        atelier,
        date: date || 'Immediate Appointment',
        chauffeurService,
        status: 'Confirmed',
        createdAt: new Date().toISOString(),
      };

      try {
        const res = await VelocityAPI.createBooking({
          carId,
          clientName,
          clientPhone,
          clientEmail,
          atelier,
          date,
          chauffeurService,
        });
        if (res?.cipherCode) {
          refCode = res.cipherCode;
          newBooking.id = refCode;
        }
      } catch {
        // Fallback to local state
      }

      setBookings((prev) => [newBooking, ...prev]);
      setTestDriveModal((prev) => ({ ...prev, open: false }));
      velocitySound.playGoldChime();
      setBookingReceipt({
        refCode,
        carName: `${car.name} (${car.variant})`,
        clientName,
        atelier,
        date: date || 'Immediate Appointment',
      });
      showToast(`Test Drive VIP protocol initiated. Ref: ${refCode}`);
    },
    [getCarById, showToast]
  );

  const submitTradeIn = useCallback(
    async ({ clientName, clientEmail, currentVehicle, mileage, targetCarId, notes }) => {
      let inqId = 'INQ-' + Math.floor(1000 + Math.random() * 9000);
      const newInquiry = {
        id: inqId,
        type: 'Trade-In Appraisal',
        clientName,
        clientEmail,
        currentVehicle,
        mileage,
        targetCarId,
        notes,
        status: 'Pending Atelier Review',
        createdAt: new Date().toISOString(),
      };

      try {
        const res = await VelocityAPI.createInquiry(newInquiry);
        if (res?.inquiryId) {
          inqId = res.inquiryId;
          newInquiry.id = inqId;
        }
      } catch {
        // Fallback to local state
      }

      setInquiries((prev) => [newInquiry, ...prev]);
      setTradeInOpen(false);
      velocitySound.playGoldChime();
      showToast(`Trade-In valuation dossier submitted. Ref: ${inqId}`);
    },
    [showToast]
  );

  const submitNewCar = useCallback(
    async (payload) => {
      const priceINR = Number(payload.priceINR) || 50000000;
      const newCar = {
        id: payload.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(100 + Math.random() * 900),
        name: payload.name,
        variant: payload.variant,
        year: 2025,
        marque: payload.marque,
        marqueHouse: `${payload.marque} Atelier`,
        category: payload.category,
        powertrainType: payload.powertrainType,
        priceINR,
        priceDisplay: '₹ ' + (priceINR / 10000000).toFixed(2) + ' Cr',
        rating: 5.0,
        reviewsCount: 1,
        status: 'Available',
        allocation: 'Bespoke Atelier Mint',
        location: 'Mumbai BKC Atelier Suite',
        chassisVin: 'VM-ATELIER-' + Math.floor(100000 + Math.random() * 900000),
        engine: 'Bespoke High-Output Powertrain',
        displacement: 'Atelier Spec',
        transmission: 'Dual-Clutch Performance',
        drivetrain: 'Performance Telemetry AWD/RWD',
        power: Number(payload.power) || 700,
        powerUnit: 'HP',
        torque: '850 Nm',
        acceleration: Number(payload.acceleration) || 3.0,
        accUnit: 's (0-100)',
        topSpeed: Number(payload.topSpeed) || 340,
        speedUnit: 'km/h',
        dryWeight: 1480,
        weightUnit: 'kg',
        powerToWeight: '540 HP/Tonne',
        downforce: '420 kg @ 250 km/h',
        braking100To0: '29.5 m (Carbon Ceramic)',
        mileage: '120 km (Delivery Mileage)',
        fuelEconomy: '12.5 L/100km',
        co2Emissions: '280 g/km',
        soundProfile: 'v12-na',
        description: payload.description,
        images: {
          exterior: payload.imageUrl,
          cockpit: payload.imageUrl,
          aero: payload.imageUrl,
          profile: payload.imageUrl,
        },
        colors: [
          { name: 'Atelier Obsidian Gold', hex: '#d4af37' },
          { name: 'Nero Carbonio', hex: '#14171d' },
        ],
        features: [
          'Factory Carbon Monocoque',
          'Track-Calibrated Ceramic Braking',
          'Bespoke Atelier Telemetry Suite',
          'Concierge White-Glove Delivery',
        ],
      };

      try {
        const res = await VelocityAPI.createCar({
          ...newCar,
          images: newCar.images,
        });
        if (res?.data) {
          setCars((prev) => [res.data, ...prev]);
        } else {
          setCars((prev) => [newCar, ...prev]);
        }
      } catch {
        setCars((prev) => [newCar, ...prev]);
      }

      setAddCarOpen(false);
      velocitySound.playGoldChime();
      showToast(`New allocation ${payload.name} successfully minted to fleet!`);
    },
    [showToast]
  );

  const deleteAllocation = useCallback(
    async (id) => {
      try {
        await VelocityAPI.deleteCar(id);
      } catch {
        // Fallback to local removal
      }
      setCars((prev) => prev.filter((c) => c.id !== id));
      showToast(`Allocation ${id} decommissioned.`);
    },
    [showToast]
  );

  const updateBookingStatus = useCallback(
    async (id, status) => {
      try {
        await VelocityAPI.updateBookingStatus(id, { status });
      } catch {
        // Fallback to local update
      }
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
      if (status === 'Chauffeur Dispatched') {
        velocitySound.playGoldChime();
        showToast(`Maybach VIP Chauffeur dispatched for reservation ${id}`);
      } else {
        showToast(`Reservation ${id} marked ${status}.`);
      }
    },
    [showToast]
  );

  const cancelBooking = useCallback(
    async (id) => {
      try {
        await VelocityAPI.deleteBooking(id);
      } catch {
        // Fallback
      }
      setBookings((prev) => prev.filter((b) => b.id !== id));
      showToast(`Reservation ${id} cancelled.`);
    },
    [showToast]
  );

  const updateInquiryStatus = useCallback(
    async (id, status) => {
      try {
        await VelocityAPI.updateInquiryStatus(id, { status });
      } catch {
        // Fallback
      }
      setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
      showToast(`Inquiry ${id} updated: ${status}`);
    },
    [showToast]
  );

  const saveBespokeSpec = useCallback(
    async ({ car, colorName, colorHex }) => {
      let specCode = 'VM-SPEC-' + Math.floor(1000 + Math.random() * 9000);
      try {
        const res = await VelocityAPI.saveCustomization({
          carId: car.id,
          carName: car.name,
          colorName,
          colorHex,
        });
        if (res?.specCode) specCode = res.specCode;
      } catch {
        // Fallback
      }

      setBespokeSpecReceipt({
        specCode,
        carId: car.id,
        carName: `${car.name} (${car.variant})`,
        colorName,
        colorHex,
      });
      velocitySound.playGoldChime();
      showToast(`Bespoke specification sheet recorded. Code: ${specCode}`);
    },
    [showToast]
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    showToast('Filter matrix reset to factory curation.');
  }, [showToast]);

  return (
    <AtelierContext.Provider
      value={{
        cars,
        bookings,
        inquiries,
        telemetry,
        backendInfo,
        vault,
        compare,
        filters,
        setFilters,
        resetFilters,
        getCarById,
        toggleVault,
        toggleCompare,
        addToCompare,
        vaultOpen,
        setVaultOpen,
        searchOpen,
        setSearchOpen,
        testDriveModal,
        openTestDriveModal,
        closeTestDriveModal,
        submitTestDrive,
        bookingReceipt,
        setBookingReceipt,
        tradeInOpen,
        setTradeInOpen,
        submitTradeIn,
        addCarOpen,
        setAddCarOpen,
        submitNewCar,
        deleteAllocation,
        updateBookingStatus,
        cancelBooking,
        updateInquiryStatus,
        refreshConciergeData,
        bespokeSpecReceipt,
        setBespokeSpecReceipt,
        saveBespokeSpec,
        conciergeChatOpen,
        setConciergeChatOpen,
        toast,
        showToast,
      }}
    >
      {children}
    </AtelierContext.Provider>
  );
}

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) throw new Error('useAtelier must be used inside AtelierProvider');
  return ctx;
}
