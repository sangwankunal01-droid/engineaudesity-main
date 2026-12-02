// Velocity Motors Atelier - REST API Client Module

(function () {
  'use strict';

  const API_BASE = window.location.origin.startsWith('http') ? window.location.origin + '/api' : 'http://localhost:3000/api';

  async function apiRequest(endpoint, options = {}) {
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {})
        },
        ...options
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `HTTP error ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.warn(`[VelocityAPI] Request to ${endpoint} failed:`, err.message);
      throw err;
    }
  }

  window.VelocityAPI = {
    // Health & System
    checkHealth: async () => {
      return apiRequest('/health');
    },

    // Global Stats
    getStats: async () => {
      return apiRequest('/stats');
    },

    // Live Telemetry & Circuits
    getLiveTelemetry: async () => {
      return apiRequest('/telemetry/live');
    },

    // Cars & Inventory
    getCars: async (params = {}) => {
      const query = new URLSearchParams(params).toString();
      const endpoint = query ? `/cars?${query}` : '/cars';
      return apiRequest(endpoint);
    },

    getCarById: async (id) => {
      return apiRequest(`/cars/${id}`);
    },

    createCar: async (carData) => {
      return apiRequest('/cars', {
        method: 'POST',
        body: JSON.stringify(carData)
      });
    },

    updateCar: async (id, carData) => {
      return apiRequest(`/cars/${id}`, {
        method: 'PUT',
        body: JSON.stringify(carData)
      });
    },

    deleteCar: async (id) => {
      return apiRequest(`/cars/${id}`, {
        method: 'DELETE'
      });
    },

    // Bookings & VIP Appointments
    getBookings: async (params = {}) => {
      const query = new URLSearchParams(params).toString();
      const endpoint = query ? `/bookings?${query}` : '/bookings';
      return apiRequest(endpoint);
    },

    createBooking: async (bookingData) => {
      return apiRequest('/bookings', {
        method: 'POST',
        body: JSON.stringify(bookingData)
      });
    },

    updateBookingStatus: async (id, updates) => {
      return apiRequest(`/bookings/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(updates)
      });
    },

    deleteBooking: async (id) => {
      return apiRequest(`/bookings/${id}`, {
        method: 'DELETE'
      });
    },

    // Inquiries & Trade-In Appraisals
    getInquiries: async () => {
      return apiRequest('/inquiries');
    },

    createInquiry: async (inquiryData) => {
      return apiRequest('/inquiries', {
        method: 'POST',
        body: JSON.stringify(inquiryData)
      });
    },

    updateInquiry: async (id, updates) => {
      return apiRequest(`/inquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(updates)
      });
    },

    // Bespoke Customizations
    saveCustomization: async (specData) => {
      return apiRequest('/customizations', {
        method: 'POST',
        body: JSON.stringify(specData)
      });
    },

    getCustomization: async (code) => {
      return apiRequest(`/customizations/${code}`);
    },

    // Financing Engine
    calculateFinancing: async (payload) => {
      return apiRequest('/financing/calculate', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    }
  };

  console.log('✓ Velocity Motors Atelier REST API Client initialized.');
})();
