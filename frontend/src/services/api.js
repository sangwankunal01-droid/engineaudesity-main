const API_BASE = import.meta.env.VITE_API_BASE || '/api';

async function apiRequest(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || `HTTP error ${res.status}`);
  }
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Backend API returned non-JSON response');
  }
  return res.json();
}

export const VelocityAPI = {
  checkHealth: () => apiRequest('/health'),
  getStats: () => apiRequest('/stats'),
  getLiveTelemetry: () => apiRequest('/telemetry/live'),

  getCars: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(query ? `/cars?${query}` : '/cars');
  },
  getCarById: (id) => apiRequest(`/cars/${id}`),
  createCar: (carData) =>
    apiRequest('/cars', { method: 'POST', body: JSON.stringify(carData) }),
  updateCar: (id, carData) =>
    apiRequest(`/cars/${id}`, { method: 'PUT', body: JSON.stringify(carData) }),
  deleteCar: (id) => apiRequest(`/cars/${id}`, { method: 'DELETE' }),

  getBookings: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(query ? `/bookings?${query}` : '/bookings');
  },
  createBooking: (bookingData) =>
    apiRequest('/bookings', { method: 'POST', body: JSON.stringify(bookingData) }),
  updateBookingStatus: (id, updates) =>
    apiRequest(`/bookings/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
  deleteBooking: (id) => apiRequest(`/bookings/${id}`, { method: 'DELETE' }),

  getInquiries: () => apiRequest('/inquiries'),
  createInquiry: (inquiryData) =>
    apiRequest('/inquiries', { method: 'POST', body: JSON.stringify(inquiryData) }),
  updateInquiryStatus: (id, updates) =>
    apiRequest(`/inquiries/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),

  saveCustomization: (specData) =>
    apiRequest('/customizations', { method: 'POST', body: JSON.stringify(specData) }),
  getCustomization: (code) => apiRequest(`/customizations/${code}`),

  calculateFinancing: (payload) =>
    apiRequest('/financing/calculate', { method: 'POST', body: JSON.stringify(payload) }),
};
