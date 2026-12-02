// Velocity Motors Atelier - Main Application Controller & Reactive Engine

(function () {
  'use strict';

  // State
  const state = {
    currentRoute: 'home',
    activeCarId: 'ferrari-296-gtb',
    vault: JSON.parse(localStorage.getItem('velocity_vault') || '["ferrari-296-gtb", "porsche-911-gt3-rs"]'),
    compare: JSON.parse(localStorage.getItem('velocity_compare') || '["ferrari-296-gtb", "porsche-911-gt3-rs", "aston-martin-dbs-770"]'),
    filters: {
      search: '',
      marques: [],
      category: 'all',
      maxPriceCr: 12.0,
      minPriceCr: 0.75,
      powertrain: 'all',
      sort: 'featured',
      layout: 'grid',
      page: 1,
      pageSize: 6
    },
    deltasHighlighted: false,
    activeDossierView: 'exterior',
    activeDossierColor: 'Rosso Corsa Racing Stripe'
  };

  function saveState() {
    localStorage.setItem('velocity_vault', JSON.stringify(state.vault));
    localStorage.setItem('velocity_compare', JSON.stringify(state.compare));
    updateBadges();
  }

  function getCar(id) {
    return VELOCITY_CARS.find(c => c.id === id) || VELOCITY_CARS[0];
  }

  function formatINR(val) {
    if (val >= 10000000) {
      return '₹ ' + (val / 10000000).toFixed(2) + ' Cr';
    } else if (val >= 100000) {
      return '₹ ' + (val / 100000).toFixed(2) + ' Lakh';
    }
    return '₹ ' + Math.round(val).toLocaleString('en-IN');
  }

  // Toast Notification
  function showToast(message, icon = 'check_circle') {
    const toast = document.getElementById('global-toast');
    if (!toast) return;
    const msgEl = document.getElementById('toast-message');
    const iconEl = document.getElementById('toast-icon');
    if (msgEl) msgEl.textContent = message;
    if (iconEl) iconEl.textContent = icon;

    toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    if (window.toastTimeout) clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
    }, 3800);
  }

  // Update Header Badges
  function updateBadges() {
    const vaultBadge = document.getElementById('header-vault-badge');
    if (vaultBadge) {
      vaultBadge.textContent = state.vault.length;
      vaultBadge.style.display = state.vault.length ? 'flex' : 'none';
    }
    const compareBadge = document.getElementById('header-compare-badge');
    if (compareBadge) {
      compareBadge.textContent = `${state.compare.length} Selected`;
    }
  }

  // Router
  function handleRoute() {
    const hash = window.location.hash.slice(1) || 'home';
    const [path, queryString] = hash.split('?');
    const params = new URLSearchParams(queryString || '');

    if (params.get('car')) {
      state.activeCarId = params.get('car');
    }

    state.currentRoute = path;
    renderCurrentRoute();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigate(route, params = {}) {
    if (window.velocitySound) window.velocitySound.playClick();
    let hash = '#' + route;
    const query = new URLSearchParams(params).toString();
    if (query) hash += '?' + query;
    window.location.hash = hash;
  }

  function renderCurrentRoute() {
    // Hide all view sections
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));

    // Highlight current nav links
    document.querySelectorAll('nav a[data-path]').forEach(link => {
      const p = link.getAttribute('data-path');
      if (p === state.currentRoute) {
        link.className = 'py-space-sm transition-colors text-primary font-bold shadow-[inset_0_-2px_0_0_#f2ca50]';
      } else {
        link.className = 'text-on-surface-variant hover:text-on-surface font-title-md text-title-md py-space-sm transition-colors';
      }
    });

    const targetSection = document.getElementById(`view-${state.currentRoute}`);
    if (targetSection) {
      targetSection.classList.remove('hidden');
    } else {
      // Default fallback to home
      document.getElementById('view-home').classList.remove('hidden');
    }

    // Route-specific renderers
    if (state.currentRoute === 'home') {
      renderHomeShowroom();
      initHomeCalculator();
    } else if (state.currentRoute === 'inventory') {
      renderInventory();
    } else if (state.currentRoute === 'dossier') {
      renderDossier(state.activeCarId);
    } else if (state.currentRoute === 'compare') {
      renderComparisonMatrix();
    } else if (state.currentRoute === 'categories') {
      renderCategoriesView();
    } else if (state.currentRoute === 'concierge') {
      renderConciergeDesk();
    }
  }

  // ================= HOME VIEW =================
  function renderHomeShowroom() {
    const container = document.getElementById('home-showroom-grid');
    if (!container) return;

    // Show first 6 featured cars
    const featured = VELOCITY_CARS.slice(0, 6);
    container.innerHTML = featured.map(car => {
      const isSaved = state.vault.includes(car.id);
      const isCompared = state.compare.includes(car.id);

      return `
        <div class="group relative flex flex-col bg-surface-container rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/5 hover:border-primary/40">
          <div class="relative w-full aspect-[16/10] bg-surface-container-lowest overflow-hidden cursor-pointer" onclick="VelocityApp.openDossier('${car.id}')">
            <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                 src="${car.images.exterior}" 
                 alt="${car.name}">
            <div class="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-black/20 pointer-events-none"></div>
            <div class="absolute top-3 left-3 flex gap-2">
              <span class="px-2.5 py-1 rounded-DEFAULT bg-surface-container-lowest/80 backdrop-blur-md text-primary font-label-sm text-label-sm uppercase tracking-wider">${car.year} Model</span>
              <span class="px-2.5 py-1 rounded-DEFAULT bg-surface-container-lowest/80 backdrop-blur-md text-on-surface font-label-sm text-label-sm flex items-center gap-1">
                <span class="material-symbols-outlined text-xs text-primary" style="font-variation-settings: 'FILL' 1;">star</span> ${car.rating}
              </span>
            </div>
            <button class="vault-toggle-btn absolute top-3 right-3 p-2 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-on-surface hover:text-primary transition-colors" 
                    title="${isSaved ? 'Remove from Vault' : 'Save to Vault'}"
                    onclick="event.stopPropagation(); VelocityApp.toggleVault('${car.id}')">
              <span class="material-symbols-outlined text-base ${isSaved ? 'text-primary' : ''}" style="${isSaved ? "font-variation-settings: 'FILL' 1;" : ''}">favorite</span>
            </button>
          </div>
          <div class="p-space-lg flex flex-col flex-1">
            <div class="flex justify-between items-start mb-space-sm">
              <div>
                <span class="font-label-sm text-label-sm text-outline uppercase tracking-wider">${car.marqueHouse}</span>
                <h3 class="font-headline-sm text-headline-sm text-on-surface leading-tight mt-0.5 cursor-pointer hover:text-primary transition-colors" onclick="VelocityApp.openDossier('${car.id}')">${car.name}</h3>
                <span class="text-xs text-on-surface-variant font-mono">${car.variant}</span>
              </div>
              <span class="font-title-lg text-title-lg text-primary font-bold whitespace-nowrap ml-2">${car.priceDisplay}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 py-space-sm my-space-sm bg-surface-container-lowest/50 rounded-DEFAULT p-space-sm">
              <div class="flex flex-col text-center">
                <span class="font-label-sm text-label-sm text-outline">Output</span>
                <span class="font-title-md text-title-md text-on-surface font-bold">${car.power} HP</span>
              </div>
              <div class="flex flex-col text-center">
                <span class="font-label-sm text-label-sm text-outline">0-100 KM/H</span>
                <span class="font-title-md text-title-md text-on-surface font-bold">${car.acceleration}s</span>
              </div>
              <div class="flex flex-col text-center">
                <span class="font-label-sm text-label-sm text-outline">V-Max</span>
                <span class="font-title-md text-title-md text-on-surface font-bold">${car.topSpeed} km/h</span>
              </div>
            </div>
            <div class="mt-auto pt-space-sm flex items-center justify-between gap-space-sm">
              <label class="flex items-center gap-2 cursor-pointer text-outline hover:text-on-surface select-none" onclick="event.stopPropagation()">
                <input type="checkbox" class="w-4 h-4 accent-primary rounded cursor-pointer" 
                       ${isCompared ? 'checked' : ''} 
                       onchange="VelocityApp.toggleCompare('${car.id}')">
                <span class="font-label-sm text-label-sm uppercase tracking-wider">Compare</span>
              </label>
              <div class="flex items-center gap-2">
                <button class="px-space-md py-2 rounded-DEFAULT bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface font-label-md text-label-md uppercase tracking-wider transition-colors shadow-sm"
                        onclick="VelocityApp.openDossier('${car.id}')">
                  Atelier Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Home Financing Calculator
  function initHomeCalculator() {
    const principalEl = document.getElementById('emi-principal');
    const downPctEl = document.getElementById('down-pct');
    const emiDisplay = document.getElementById('monthly-emi');
    const interestDisplay = document.getElementById('total-interest');
    const outlayDisplay = document.getElementById('total-outlay');
    const ratioBar = document.getElementById('emi-ratio-bar');

    if (!principalEl || !downPctEl) return;

    let tenure = 48; // months

    function update() {
      const priceCr = parseFloat(principalEl.value);
      const price = priceCr * 10000000;
      const downPct = parseFloat(downPctEl.value);
      const downPayment = price * (downPct / 100);
      const loanAmount = price - downPayment;
      const annualRate = 8.5; // 8.5% p.a.
      const monthlyRate = (annualRate / 12) / 100;

      // EMI Formula: P * r * (1+r)^n / ((1+r)^n - 1)
      const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);
      const totalRepay = emi * tenure;
      const totalInterest = totalRepay - loanAmount;

      document.getElementById('principal-display').textContent = '₹ ' + priceCr.toFixed(2) + ' Cr';
      document.getElementById('down-display').textContent = downPct + '% (' + formatINR(downPayment) + ')';

      if (emiDisplay) emiDisplay.textContent = formatINR(Math.round(emi)) + ' / mo';
      if (interestDisplay) interestDisplay.textContent = formatINR(Math.round(totalInterest));
      if (outlayDisplay) outlayDisplay.textContent = formatINR(Math.round(totalRepay + downPayment));

      if (ratioBar) {
        const principalPct = Math.round((loanAmount / totalRepay) * 100);
        ratioBar.style.width = principalPct + '%';
      }
    }

    principalEl.oninput = update;
    downPctEl.oninput = update;

    document.querySelectorAll('.tenure-btn').forEach(btn => {
      btn.onclick = function () {
        document.querySelectorAll('.tenure-btn').forEach(b => {
          b.classList.remove('bg-primary', 'text-on-primary', 'font-bold');
          b.classList.add('bg-surface-container-high', 'text-on-surface');
        });
        this.classList.add('bg-primary', 'text-on-primary', 'font-bold');
        this.classList.remove('bg-surface-container-high', 'text-on-surface');
        tenure = parseInt(this.getAttribute('data-tenure') || '48');
        update();
      };
    });

    update();
  }

  // ================= INVENTORY VIEW =================
  function renderInventory() {
    const listContainer = document.getElementById('inventory-list');
    const countDisplay = document.getElementById('inventory-count-display');
    const rangeReadout = document.getElementById('price-readout');
    const slider = document.getElementById('price-slider');

    if (slider && rangeReadout) {
      slider.value = state.filters.maxPriceCr * 100;
      rangeReadout.textContent = `₹ 75L - ₹ ${state.filters.maxPriceCr.toFixed(2)} Cr`;
    }

    // Filter Cars
    let filtered = VELOCITY_CARS.filter(car => {
      // Search
      if (state.filters.search) {
        const q = state.filters.search.toLowerCase();
        const matchName = car.name.toLowerCase().includes(q);
        const matchMarque = car.marque.toLowerCase().includes(q);
        const matchEngine = car.engine.toLowerCase().includes(q);
        const matchCategory = car.category.toLowerCase().includes(q);
        if (!matchName && !matchMarque && !matchEngine && !matchCategory) return false;
      }
      // Marques
      if (state.filters.marques.length > 0) {
        if (!state.filters.marques.includes(car.marque)) return false;
      }
      // Category / Silhouette
      if (state.filters.category !== 'all') {
        if (car.category !== state.filters.category) return false;
      }
      // Powertrain
      if (state.filters.powertrain !== 'all') {
        if (car.powertrainType !== state.filters.powertrain) return false;
      }
      // Price
      const carCr = car.priceINR / 10000000;
      if (carCr > state.filters.maxPriceCr) return false;

      return true;
    });

    // Sort
    if (state.filters.sort === 'price-asc') {
      filtered.sort((a, b) => a.priceINR - b.priceINR);
    } else if (state.filters.sort === 'price-desc') {
      filtered.sort((a, b) => b.priceINR - a.priceINR);
    } else if (state.filters.sort === 'power-desc') {
      filtered.sort((a, b) => b.power - a.power);
    } else if (state.filters.sort === 'acc-asc') {
      filtered.sort((a, b) => a.acceleration - b.acceleration);
    } else if (state.filters.sort === 'year-desc') {
      filtered.sort((a, b) => b.year - a.year);
    }

    if (countDisplay) {
      countDisplay.textContent = `Viewing ${filtered.length} of ${VELOCITY_CARS.length} Curated Allocations`;
    }

    if (!listContainer) return;

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div class="col-span-full p-space-xl text-center bg-surface-container rounded-xl border border-white/5 my-space-lg">
          <span class="material-symbols-outlined text-5xl text-outline mb-2">search_off</span>
          <h3 class="font-headline-sm text-headline-sm text-on-surface">No Atelier Vehicles Match These Specifications</h3>
          <p class="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto mt-2">Adjust your price bracket or marque filters to view available collector allocations.</p>
          <button class="mt-space-md px-space-lg py-2 rounded-DEFAULT bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider" onclick="VelocityApp.resetFilters()">Reset Filter Matrix</button>
        </div>
      `;
      return;
    }

    if (state.filters.layout === 'list') {
      listContainer.className = 'flex flex-col gap-space-md';
      listContainer.innerHTML = filtered.map(car => renderInventoryListItem(car)).join('');
    } else {
      listContainer.className = 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-lg';
      listContainer.innerHTML = filtered.map(car => renderInventoryCardItem(car)).join('');
    }
  }

  function renderInventoryCardItem(car) {
    const isSaved = state.vault.includes(car.id);
    const isCompared = state.compare.includes(car.id);

    return `
      <article class="group relative flex flex-col bg-surface-container-low rounded-DEFAULT border border-white/5 hover:border-primary/40 transition-all duration-300 shadow-md">
        <div class="relative w-full aspect-[16/10] bg-surface-container-lowest overflow-hidden cursor-pointer" onclick="VelocityApp.openDossier('${car.id}')">
          <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
               src="${car.images.exterior}" 
               alt="${car.name}">
          <div class="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-black/30 pointer-events-none"></div>
          <div class="absolute top-3 left-3 flex items-center gap-1.5">
            <span class="px-2 py-0.5 rounded-DEFAULT bg-surface-container-lowest/90 text-primary font-label-sm text-label-sm uppercase tracking-wider font-bold">Allocated</span>
            <span class="px-2 py-0.5 rounded-DEFAULT bg-surface-container-high/90 text-on-surface font-label-sm text-label-sm">${car.location.split(' ')[0]}</span>
          </div>
          <button class="absolute top-3 right-3 p-1.5 rounded-full bg-surface-container-lowest/80 text-on-surface hover:text-primary transition-colors"
                  onclick="event.stopPropagation(); VelocityApp.toggleVault('${car.id}')"
                  title="${isSaved ? 'Remove from Vault' : 'Save to Vault'}">
            <span class="material-symbols-outlined text-lg ${isSaved ? 'text-primary' : ''}" style="${isSaved ? "font-variation-settings: 'FILL' 1;" : ''}">favorite</span>
          </button>
        </div>
        <div class="p-space-md flex flex-col flex-1">
          <div class="flex items-start justify-between gap-2 mb-2">
            <div>
              <span class="font-label-sm text-label-sm text-outline uppercase tracking-wider">${car.marqueHouse}</span>
              <h2 class="font-title-lg text-title-lg text-on-surface font-bold hover:text-primary transition-colors cursor-pointer" onclick="VelocityApp.openDossier('${car.id}')">${car.name}</h2>
              <p class="text-xs text-on-surface-variant font-mono truncate max-w-[220px]">${car.variant}</p>
            </div>
            <span class="font-title-lg text-title-lg text-primary font-bold whitespace-nowrap">${car.priceDisplay}</span>
          </div>
          <div class="grid grid-cols-3 gap-1 py-space-xs my-space-xs bg-surface-container-lowest/60 rounded-DEFAULT p-2 text-center">
            <div>
              <span class="block font-label-sm text-label-sm text-outline">BHP</span>
              <span class="font-title-md text-title-md text-on-surface font-bold">${car.power}</span>
            </div>
            <div>
              <span class="block font-label-sm text-label-sm text-outline">0-100</span>
              <span class="font-title-md text-title-md text-on-surface font-bold">${car.acceleration}s</span>
            </div>
            <div>
              <span class="block font-label-sm text-label-sm text-outline">V-Max</span>
              <span class="font-title-md text-title-md text-on-surface font-bold">${car.topSpeed}</span>
            </div>
          </div>
          <div class="mt-auto pt-space-xs flex items-center justify-between gap-2">
            <label class="flex items-center gap-1.5 text-outline hover:text-on-surface cursor-pointer text-xs uppercase" onclick="event.stopPropagation()">
              <input type="checkbox" class="accent-primary rounded cursor-pointer" 
                     ${isCompared ? 'checked' : ''} 
                     onchange="VelocityApp.toggleCompare('${car.id}')">
              <span>Compare</span>
            </label>
            <div class="flex items-center gap-2">
              <button class="px-space-md py-1.5 rounded-DEFAULT bg-primary text-on-primary font-label-sm text-label-sm uppercase font-bold hover:bg-primary-fixed transition-colors"
                      onclick="VelocityApp.openDossier('${car.id}')">
                Dossier
              </button>
              <button class="px-space-md py-1.5 rounded-DEFAULT bg-surface-container-high text-on-surface hover:text-primary font-label-sm text-label-sm uppercase transition-colors"
                      onclick="VelocityApp.openTestDriveModal('${car.id}')">
                Test Drive
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderInventoryListItem(car) {
    const isSaved = state.vault.includes(car.id);
    const isCompared = state.compare.includes(car.id);

    return `
      <article class="p-space-md bg-surface-container-low rounded-DEFAULT border border-white/5 hover:border-primary/40 flex flex-col md:flex-row items-center gap-space-md shadow-md">
        <div class="w-full md:w-56 h-36 shrink-0 relative rounded-DEFAULT overflow-hidden cursor-pointer" onclick="VelocityApp.openDossier('${car.id}')">
          <img class="w-full h-full object-cover" src="${car.images.exterior}" alt="${car.name}">
          <button class="absolute top-2 right-2 p-1.5 rounded-full bg-surface-container-lowest/80 text-on-surface hover:text-primary"
                  onclick="event.stopPropagation(); VelocityApp.toggleVault('${car.id}')">
            <span class="material-symbols-outlined text-base ${isSaved ? 'text-primary' : ''}" style="${isSaved ? "font-variation-settings: 'FILL' 1;" : ''}">favorite</span>
          </button>
        </div>
        <div class="flex-1 flex flex-col justify-between w-full">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span class="font-label-sm text-label-sm text-outline uppercase">${car.marqueHouse} • ${car.category.toUpperCase()}</span>
              <h2 class="font-headline-sm text-headline-sm text-on-surface font-bold hover:text-primary cursor-pointer" onclick="VelocityApp.openDossier('${car.id}')">${car.name}</h2>
              <p class="font-body-sm text-body-sm text-on-surface-variant">${car.variant} • ${car.mileage}</p>
            </div>
            <div class="text-right sm:text-right">
              <span class="font-headline-sm text-headline-sm text-primary font-bold">${car.priceDisplay}</span>
              <span class="block font-label-sm text-label-sm text-outline">Ex-Showroom Bonded</span>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-4 mt-space-sm pt-space-xs border-t border-white/5">
            <span class="font-label-sm text-label-sm text-on-surface-variant font-mono"><b>${car.power}</b> HP</span>
            <span class="font-label-sm text-label-sm text-on-surface-variant font-mono"><b>${car.acceleration}s</b> (0-100)</span>
            <span class="font-label-sm text-label-sm text-on-surface-variant font-mono"><b>${car.topSpeed}</b> km/h</span>
            <span class="font-label-sm text-label-sm text-on-surface-variant font-mono"><b>${car.transmission}</b></span>
            <div class="ml-auto flex items-center gap-2">
              <label class="flex items-center gap-1.5 text-outline text-xs uppercase cursor-pointer mr-2">
                <input type="checkbox" class="accent-primary" ${isCompared ? 'checked' : ''} onchange="VelocityApp.toggleCompare('${car.id}')">
                <span>Compare</span>
              </label>
              <button class="px-space-md py-1.5 rounded-DEFAULT bg-primary text-on-primary font-label-sm text-label-sm uppercase font-bold hover:bg-primary-fixed"
                      onclick="VelocityApp.openDossier('${car.id}')">Dossier</button>
              <button class="px-space-md py-1.5 rounded-DEFAULT bg-surface-container-high text-on-surface font-label-sm text-label-sm uppercase hover:text-primary"
                      onclick="VelocityApp.openTestDriveModal('${car.id}')">Test Drive</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  // ================= DOSSIER VIEW =================
  function renderDossier(carId) {
    const car = getCar(carId);
    state.activeCarId = car.id;

    // Header & Meta
    document.getElementById('dossier-car-name').textContent = car.name;
    document.getElementById('dossier-car-variant').textContent = car.variant;
    document.getElementById('dossier-allocation').textContent = car.allocation;
    document.getElementById('dossier-location').textContent = car.location;
    document.getElementById('dossier-vin').textContent = car.chassisVin;
    document.getElementById('dossier-price').textContent = car.priceDisplay;
    document.getElementById('dossier-desc').textContent = car.description;

    // Telemetry Badges
    document.getElementById('dossier-power').textContent = `${car.power} HP`;
    document.getElementById('dossier-acc').textContent = `${car.acceleration}s`;
    document.getElementById('dossier-vmax').textContent = `${car.topSpeed} km/h`;
    document.getElementById('dossier-weight').textContent = `${car.dryWeight} kg`;

    // Detailed Specs Matrix
    document.getElementById('spec-engine').textContent = car.engine;
    document.getElementById('spec-displacement').textContent = car.displacement;
    document.getElementById('spec-transmission').textContent = car.transmission;
    document.getElementById('spec-drivetrain').textContent = car.drivetrain;
    document.getElementById('spec-power').textContent = `${car.power} ${car.powerUnit}`;
    document.getElementById('spec-torque').textContent = car.torque;
    document.getElementById('spec-acc').textContent = `${car.acceleration} ${car.accUnit}`;
    document.getElementById('spec-top-speed').textContent = `${car.topSpeed} ${car.speedUnit}`;
    document.getElementById('spec-weight').textContent = `${car.dryWeight} ${car.weightUnit}`;
    document.getElementById('spec-p2w').textContent = car.powerToWeight;
    document.getElementById('spec-downforce').textContent = car.downforce;
    document.getElementById('spec-brakes').textContent = car.braking100To0;
    document.getElementById('spec-mileage').textContent = car.mileage;
    document.getElementById('spec-fuel').textContent = car.fuelEconomy;

    // Features List
    const featEl = document.getElementById('dossier-features-list');
    if (featEl) {
      featEl.innerHTML = car.features.map(f => `
        <li class="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
          <span class="material-symbols-outlined text-primary text-base">check_circle</span>
          <span>${f}</span>
        </li>
      `).join('');
    }

    // Vault Button State
    const inVault = state.vault.includes(car.id);
    const vaultBtn = document.getElementById('dossier-vault-btn');
    if (vaultBtn) {
      vaultBtn.innerHTML = `
        <span class="material-symbols-outlined text-primary text-xl" style="${inVault ? "font-variation-settings: 'FILL' 1;" : ''}">favorite</span>
        <span class="font-label-sm text-label-sm uppercase tracking-widest text-primary">${inVault ? 'In Vault' : 'Add to Vault'}</span>
      `;
    }

    // Swatches
    const swatchCluster = document.getElementById('swatch-cluster');
    if (swatchCluster) {
      swatchCluster.innerHTML = car.colors.map((c, idx) => `
        <button class="w-8 h-8 rounded-full border border-white/20 transition-all ${idx === 0 ? 'ring-2 ring-primary scale-110' : ''}" 
                style="background-color: ${c.hex};" 
                title="${c.name}" 
                onclick="VelocityApp.setDossierColor('${c.name}', this)"></button>
      `).join('');
      document.getElementById('active-color-name').textContent = car.colors[0].name;
    }

    // Image Viewport
    switchDossierView('exterior');

    // Thumbnails
    const thumbStrip = document.getElementById('dossier-thumbnails');
    if (thumbStrip) {
      const thumbs = [
        { label: 'Exterior Studio', src: car.images.exterior, view: 'exterior' },
        { label: 'Cockpit View', src: car.images.cockpit || car.images.exterior, view: 'cockpit' },
        { label: 'Aero Dynamics', src: car.images.aero || car.images.exterior, view: 'aero' },
        { label: 'Profile Spec', src: car.images.profile || car.images.exterior, view: 'exterior' }
      ];
      thumbStrip.innerHTML = thumbs.map((t, idx) => `
        <button class="w-20 h-14 rounded-DEFAULT overflow-hidden border border-white/10 hover:border-primary transition-all ${idx === 0 ? 'ring-2 ring-primary' : 'opacity-70'}"
                onclick="VelocityApp.switchDossierView('${t.view}', '${t.src}', this)">
          <img class="w-full h-full object-cover" src="${t.src}" alt="${t.label}">
        </button>
      `).join('');
    }

    // Finance Calculator for this car
    initDossierCalculator(car.priceINR);

    // Audio Engine profile sync
    const soundProfileBadge = document.getElementById('sound-profile-badge');
    if (soundProfileBadge) {
      soundProfileBadge.textContent = car.engine.split(' ')[0] + ' ' + (car.powertrainType === 'hybrid' ? 'Hybrid' : car.powertrainType.toUpperCase());
    }
  }

  function switchDossierView(mode, customSrc, clickedEl) {
    const car = getCar(state.activeCarId);
    state.activeDossierView = mode;
    const imgEl = document.getElementById('dossier-main-img');
    if (!imgEl) return;

    if (customSrc) {
      imgEl.src = customSrc;
    } else {
      if (mode === 'exterior') imgEl.src = car.images.exterior;
      else if (mode === 'cockpit') imgEl.src = car.images.cockpit || car.images.exterior;
      else if (mode === 'aero') imgEl.src = car.images.aero || car.images.exterior;
    }

    // Update active tab buttons
    ['btn-view-ext', 'btn-view-int', 'btn-view-aero'].forEach(btnId => {
      const b = document.getElementById(btnId);
      if (b) {
        b.classList.remove('bg-primary', 'text-on-primary');
        b.classList.add('text-on-surface-variant');
      }
    });

    if (mode === 'exterior') {
      const b = document.getElementById('btn-view-ext');
      if (b) { b.classList.add('bg-primary', 'text-on-primary'); b.classList.remove('text-on-surface-variant'); }
    } else if (mode === 'cockpit') {
      const b = document.getElementById('btn-view-int');
      if (b) { b.classList.add('bg-primary', 'text-on-primary'); b.classList.remove('text-on-surface-variant'); }
    } else {
      const b = document.getElementById('btn-view-aero');
      if (b) { b.classList.add('bg-primary', 'text-on-primary'); b.classList.remove('text-on-surface-variant'); }
    }

    if (clickedEl && clickedEl.parentElement) {
      clickedEl.parentElement.querySelectorAll('button').forEach(b => {
        b.classList.remove('ring-2', 'ring-primary', 'opacity-100');
        b.classList.add('opacity-70');
      });
      clickedEl.classList.add('ring-2', 'ring-primary', 'opacity-100');
      clickedEl.classList.remove('opacity-70');
    }
  }

  function initDossierCalculator(vehiclePrice) {
    const sliderDP = document.getElementById('dossier-slider-dp');
    const sliderTenure = document.getElementById('dossier-slider-tenure');
    const sliderRate = document.getElementById('dossier-slider-rate');

    if (!sliderDP || !sliderTenure || !sliderRate) return;

    sliderDP.max = vehiclePrice * 0.8;
    sliderDP.min = vehiclePrice * 0.15;
    sliderDP.value = vehiclePrice * 0.35;

    function update() {
      const dp = parseFloat(sliderDP.value);
      const months = parseInt(sliderTenure.value);
      const annualRate = parseFloat(sliderRate.value);

      const principal = vehiclePrice - dp;
      const monthlyRate = (annualRate / 12) / 100;
      const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      const totalOutlay = emi * months;
      const totalInterest = totalOutlay - principal;
      const dpPercent = Math.round((dp / vehiclePrice) * 100);

      document.getElementById('dossier-dp-display').textContent = `${formatINR(dp)} (${dpPercent}%)`;
      document.getElementById('dossier-tenure-display').textContent = `${months} Months (${Math.round(months / 12)} Yrs)`;
      document.getElementById('dossier-rate-display').textContent = `${annualRate.toFixed(2)}% P.A.`;

      document.getElementById('dossier-emi-output').textContent = formatINR(Math.round(emi)) + ' / mo';
      document.getElementById('dossier-stat-principal').textContent = formatINR(principal);
      document.getElementById('dossier-stat-interest').textContent = formatINR(Math.round(totalInterest));
      document.getElementById('dossier-stat-total').textContent = formatINR(Math.round(totalOutlay + dp));
    }

    sliderDP.oninput = update;
    sliderTenure.oninput = update;
    sliderRate.oninput = update;
    update();
  }

  // ================= COMPARISON MATRIX VIEW =================
  function renderComparisonMatrix() {
    const matrixContainer = document.getElementById('comparison-bench-grid');
    if (!matrixContainer) return;

    // Ensure we have at least 2 cars
    if (state.compare.length < 2) {
      if (state.compare.length === 0) state.compare = ['ferrari-296-gtb', 'porsche-911-gt3-rs'];
      else state.compare.push(state.compare[0] === 'ferrari-296-gtb' ? 'porsche-911-gt3-rs' : 'ferrari-296-gtb');
      saveState();
    }

    const cars = state.compare.map(id => getCar(id));

    // Summary Telemetry
    const totalHP = cars.reduce((sum, c) => sum + c.power, 0);
    const avgAcc = (cars.reduce((sum, c) => sum + c.acceleration, 0) / cars.length).toFixed(2);
    document.getElementById('compare-summary-count').textContent = `${cars.length} Supercars Selected`;
    document.getElementById('compare-summary-hp').textContent = `${totalHP.toLocaleString('en-IN')} HP Combined`;
    document.getElementById('compare-summary-acc').textContent = `${avgAcc}s (0-100 km/h Avg)`;

    // Candidate add slots
    renderComparisonCandidates();

    // Leading specs for Delta highlighting
    const maxHP = Math.max(...cars.map(c => c.power));
    const minAcc = Math.min(...cars.map(c => c.acceleration));
    const maxSpeed = Math.max(...cars.map(c => c.topSpeed));
    const minWeight = Math.min(...cars.map(c => c.dryWeight));

    // Render Table
    let html = `
      <div class="min-w-[1020px] flex flex-col">
        <!-- Sticky Header with Cars -->
        <div class="sticky top-20 z-30 bg-surface/95 backdrop-blur-xl pt-2 pb-4 border-b border-white/10">
          <div class="grid grid-cols-12 gap-space-md items-stretch">
            <div class="col-span-3 rounded-DEFAULT bg-surface-container-low p-space-md flex flex-col justify-between">
              <div>
                <span class="font-label-sm text-label-sm uppercase text-primary tracking-widest">Comparative Matrix</span>
                <h3 class="font-headline-sm text-headline-sm text-on-surface">Atelier Spec Deck</h3>
                <p class="font-body-sm text-body-sm text-outline mt-1">Direct engineering telemetry verified via Velocity Technical Lab.</p>
              </div>
              <div class="pt-2 flex items-center justify-between">
                <span class="font-label-sm text-label-sm text-secondary uppercase">All Prices Ex-Showroom</span>
                <span class="font-label-sm text-label-sm px-2 py-0.5 rounded-DEFAULT bg-surface-container text-primary">INR Standard</span>
              </div>
            </div>
            ${cars.map(car => `
              <div class="col-span-3 rounded-DEFAULT bg-surface-container p-space-md flex flex-col justify-between relative group hover:bg-surface-container-high transition-all shadow-md border border-white/5">
                <button class="absolute top-2 right-2 p-1 rounded-full bg-surface-container-lowest/80 text-outline hover:text-error transition-colors"
                        title="Remove from Matrix"
                        onclick="VelocityApp.removeFromCompare('${car.id}')">
                  <span class="material-symbols-outlined text-base">close</span>
                </button>
                <div>
                  <div class="flex items-center gap-1 text-primary mb-1">
                    <span class="material-symbols-outlined text-xs" style="font-variation-settings: 'FILL' 1;">verified</span>
                    <span class="font-label-sm text-label-sm uppercase tracking-wider">${car.marqueHouse.split(' ')[0]} Verified</span>
                  </div>
                  <h4 class="font-title-lg text-title-lg text-on-surface font-bold hover:text-primary cursor-pointer" onclick="VelocityApp.openDossier('${car.id}')">${car.name}</h4>
                  <p class="font-headline-sm text-headline-sm text-primary font-bold my-1">${car.priceDisplay}</p>
                  <div class="relative w-full h-28 my-2 overflow-hidden rounded-DEFAULT bg-surface-container-lowest cursor-pointer" onclick="VelocityApp.openDossier('${car.id}')">
                    <img class="w-full h-full object-cover group-hover:scale-105 transition-transform" src="${car.images.exterior}" alt="${car.name}">
                  </div>
                </div>
                <div class="flex items-center gap-2 pt-2">
                  <button class="flex-1 py-1.5 rounded-DEFAULT bg-primary text-on-primary font-label-sm text-label-sm uppercase font-bold hover:bg-primary-fixed" onclick="VelocityApp.openDossier('${car.id}')">Dossier</button>
                  <button class="py-1.5 px-3 rounded-DEFAULT bg-surface-container-high text-on-surface font-label-sm text-label-sm uppercase hover:text-primary" onclick="VelocityApp.openTestDriveModal('${car.id}')">Test Drive</button>
                </div>
              </div>
            `).join('')}
            ${cars.length < 3 ? `
              <div class="col-span-3 rounded-DEFAULT border-2 border-dashed border-white/10 p-space-md flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors cursor-pointer"
                   onclick="document.getElementById('comparison-candidate-drawer').scrollIntoView({ behavior: 'smooth' })">
                <span class="material-symbols-outlined text-4xl text-outline mb-2">add_circle</span>
                <span class="font-title-md text-title-md text-on-surface">Add Third Vehicle</span>
                <span class="font-label-sm text-label-sm text-outline mt-1 uppercase">Choose from Curated Inventory</span>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Telemetry Rows -->
        <div class="flex flex-col mt-4">
          <!-- Section 1: Powertrain & Dynamics -->
          <div class="py-2 px-space-md bg-surface-container-lowest uppercase tracking-widest font-label-md text-label-md text-primary font-bold">
            1. Powertrain & Dynamic Output
          </div>
          ${renderMatrixRow('Engine Architecture', cars, c => c.engine)}
          ${renderMatrixRow('Displacement / Battery', cars, c => c.displacement)}
          ${renderMatrixRow('Horsepower (BHP)', cars, c => `${c.power} HP`, c => state.deltasHighlighted && c.power === maxHP)}
          ${renderMatrixRow('Peak Torque', cars, c => c.torque)}
          ${renderMatrixRow('0-100 km/h (Sprint)', cars, c => `${c.acceleration}s`, c => state.deltasHighlighted && c.acceleration === minAcc)}
          ${renderMatrixRow('Top Speed (V-Max)', cars, c => `${c.topSpeed} km/h`, c => state.deltasHighlighted && c.topSpeed === maxSpeed)}

          <!-- Section 2: Chassis & Aerodynamics -->
          <div class="py-2 px-space-md bg-surface-container-lowest uppercase tracking-widest font-label-md text-label-md text-primary font-bold mt-4">
            2. Chassis & Aerodynamic Load
          </div>
          ${renderMatrixRow('Transmission', cars, c => c.transmission)}
          ${renderMatrixRow('Drivetrain Telemetry', cars, c => c.drivetrain)}
          ${renderMatrixRow('Dry Kerb Weight', cars, c => `${c.dryWeight} kg`, c => state.deltasHighlighted && c.dryWeight === minWeight)}
          ${renderMatrixRow('Power-to-Weight', cars, c => c.powerToWeight)}
          ${renderMatrixRow('Aero Downforce Load', cars, c => c.downforce)}
          ${renderMatrixRow('Braking (100 - 0 km/h)', cars, c => c.braking100To0)}

          <!-- Section 3: Curation & Allocation -->
          <div class="py-2 px-space-md bg-surface-container-lowest uppercase tracking-widest font-label-md text-label-md text-primary font-bold mt-4">
            3. Atelier Provenance & Allocation
          </div>
          ${renderMatrixRow('Allocation Batch', cars, c => c.allocation)}
          ${renderMatrixRow('Chassis VIN', cars, c => c.chassisVin)}
          ${renderMatrixRow('Bonded Suite Location', cars, c => c.location)}
          ${renderMatrixRow('Odometer Mileage', cars, c => c.mileage)}
        </div>
      </div>
    `;

    matrixContainer.innerHTML = html;
  }

  function renderMatrixRow(label, cars, getter, isHighlight) {
    return `
      <div class="grid grid-cols-12 gap-space-md py-3 px-space-md border-b border-white/5 items-center hover:bg-surface-container/40 transition-colors">
        <div class="col-span-3 font-body-sm text-body-sm text-outline font-medium uppercase tracking-wider">${label}</div>
        ${cars.map(c => {
          const val = getter(c);
          const active = isHighlight && isHighlight(c);
          return `
            <div class="col-span-3 font-title-md text-title-md ${active ? 'text-primary font-bold bg-primary/10 p-1.5 rounded-DEFAULT border border-primary/30 flex items-center justify-between' : 'text-on-surface'}">
              <span>${val}</span>
              ${active ? '<span class="material-symbols-outlined text-sm text-primary">military_tech</span>' : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderComparisonCandidates() {
    const candidateContainer = document.getElementById('comparison-candidates-list');
    if (!candidateContainer) return;

    // Cars not yet in comparison
    const candidates = VELOCITY_CARS.filter(c => !state.compare.includes(c.id));
    if (candidates.length === 0) {
      candidateContainer.innerHTML = `<p class="col-span-full text-center text-outline font-body-sm">All available atelier models are already integrated into the active bench.</p>`;
      return;
    }

    candidateContainer.innerHTML = candidates.map(car => `
      <div class="candidate-card rounded-DEFAULT bg-surface-container p-space-md flex flex-col justify-between hover:bg-surface-container-high transition-all group shadow-sm border border-white/5">
        <div>
          <div class="flex items-center justify-between mb-1">
            <span class="font-label-sm text-label-sm text-secondary uppercase">${car.marqueHouse}</span>
            <span class="font-label-sm text-label-sm px-1.5 py-0.5 rounded-DEFAULT bg-surface-container-highest text-secondary uppercase">${car.power} HP</span>
          </div>
          <h4 class="font-title-lg text-title-lg text-on-surface font-bold">${car.name}</h4>
          <p class="font-headline-sm text-headline-sm text-primary font-bold my-1">${car.priceDisplay}</p>
          <div class="relative w-full h-28 my-2 overflow-hidden rounded-DEFAULT bg-surface-container-lowest">
            <img class="w-full h-full object-cover group-hover:scale-105 transition-transform" src="${car.images.exterior}" alt="${car.name}">
          </div>
          <div class="grid grid-cols-3 gap-1 text-center font-label-sm text-label-sm text-outline my-2">
            <div class="bg-surface-container-low p-1 rounded-DEFAULT"><span class="block text-on-surface font-bold">${car.acceleration}s</span> 0-100</div>
            <div class="bg-surface-container-low p-1 rounded-DEFAULT"><span class="block text-on-surface font-bold">${car.topSpeed}</span> V-Max</div>
            <div class="bg-surface-container-low p-1 rounded-DEFAULT"><span class="block text-on-surface font-bold">${car.dryWeight}kg</span> Dry Wt</div>
          </div>
        </div>
        <button class="mt-2 w-full py-2 rounded-DEFAULT bg-surface-container-highest group-hover:bg-primary text-on-surface group-hover:text-on-primary font-label-sm text-label-sm uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-1"
                onclick="VelocityApp.addToCompare('${car.id}')">
          <span class="material-symbols-outlined text-sm">add</span>
          <span>Engage into Matrix</span>
        </button>
      </div>
    `).join('');
  }

  // ================= CATEGORIES VIEW =================
  function renderCategoriesView() {
    const cats = [
      {
        id: 'supercar',
        title: 'Hypercars & Track Weapons',
        tagline: 'Carbon Monocoques • Nürburgring Telemetry • Active Aero',
        count: VELOCITY_CARS.filter(c => c.category === 'supercar').length,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfT_LtdTwzhv6M_6--26_WpzKldY7wrxxUVNdGvntZ8Hueba0N5VOlBJeD2UB3_MFa9cdN5InchtSqqH1hIYajwL6Tl7-n8RbcIo7nIGm9iSymPzHZzBiPTq2qjYyGCjpU6FsJ3VN54VyMeXzmu5yVqRebmMP4qLlEU0j-hVMkZjcgy24VJnHycQGyG9QCs-x29ZdkusY4BS8m5BrqzPdSZlGoV1ovHDE1PrVseHQ',
        marques: 'Ferrari • Porsche • Lamborghini • McLaren • Maserati'
      },
      {
        id: 'sedan',
        title: 'Grand Tourers & Saloons',
        tagline: 'V12 Twin-Turbo • Mulliner Quilting • Transcontinental Grace',
        count: VELOCITY_CARS.filter(c => c.category === 'sedan').length,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBr4pGZej6lahDUf2_t4WfPtAXLs4Z6dtBMXXT8gAK6UT82B4rR-JVJFkYEOui2dv_3_2zF82buT0l2jhfpkUUbpTqkzCQrM0vLppq-sDbZlOiU-oBSOB1PvUZ4NGBmJHi5ENOn2F6FLSi7NQ3tAEpeP4A6AYVxWs_RJwVUPzlw3i6qPoR-XaZGcQoVNnC8mdt-NJVnwQb9bSo8YDraRs6xu2f-aLbqkPvsOEQmQLk',
        marques: 'Aston Martin • Bentley • Rolls-Royce'
      },
      {
        id: 'suv',
        title: 'Ultra-Luxury Performance SUVs',
        tagline: 'High-Velocity Ground Clearance • Wet-Clutch All-Terrain Dominance',
        count: VELOCITY_CARS.filter(c => c.category === 'suv').length,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTb4Yi1IAqOXRhVAwyFUamq3K094SuGQ416BwHELgVNmFqFi_DhjoZ6iu82SehbGe-7MI3idMuXUeLUAB29wjxT-JUS0iFO5gLE2P6VNMCWQ78LtbpwuKQbsuB8SQTypPidcdZL-_qCoTMTMlXZPyif7qIVlKXaW5-S6tjh0fUNLyIRiTbrK6ttLnkFUJKOcWB16gnfgx7EplapYNfs0FTPDf_5AKZ3Jw3q2ZOrjo',
        marques: 'Aston Martin DBX707 • Lamborghini Urus • Bentley Bentayga'
      },
      {
        id: 'ev',
        title: 'Electrified & Future Architecture',
        tagline: 'Whisper Aerodynamics • Starlight Fiber Optics • Instant Torque',
        count: VELOCITY_CARS.filter(c => c.category === 'ev').length,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0EeHrvNiciDRT1lfKDQpLghN0LGESIHGQp6ZEWRssntFvA1xfo0NOv2Ll_Q_eN8Wm233cev9ObnMP7KtmxNvYlke-oQgsFmtfYpT30f4ileJjp59vAipm-rQI2RGhAUCpKNbLYY2_1ra3-2hku30775RcN3DyehwGbN6CPcqGbqj3hzKGsu_kjCjX59815qgbLB3yC7pS5gjRGEGKNKXnybAt1DbXwxK471WqY6s',
        marques: 'Rolls-Royce Spectre • Rimac • Porsche Taycan'
      }
    ];

    const container = document.getElementById('categories-grid');
    if (!container) return;

    container.innerHTML = cats.map(cat => `
      <div class="group relative rounded-xl overflow-hidden bg-surface-container cursor-pointer border border-white/5 hover:border-primary transition-all duration-500 shadow-xl"
           onclick="VelocityApp.filterByCategory('${cat.id}')">
        <div class="relative w-full h-72 overflow-hidden">
          <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="${cat.image}" alt="${cat.title}">
          <div class="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/60 to-transparent"></div>
          <div class="absolute top-4 left-4">
            <span class="px-space-sm py-1 rounded-DEFAULT bg-primary text-on-primary font-label-sm text-label-sm uppercase font-bold tracking-widest">${cat.count} Curated Allocations</span>
          </div>
        </div>
        <div class="p-space-lg relative -mt-16 z-10">
          <h3 class="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">${cat.title}</h3>
          <p class="font-body-md text-body-md text-on-surface-variant mt-1">${cat.tagline}</p>
          <div class="flex items-center justify-between pt-space-md mt-space-md border-t border-white/5">
            <span class="font-label-sm text-label-sm text-outline uppercase">${cat.marques}</span>
            <span class="inline-flex items-center gap-1 font-label-md text-label-md uppercase text-primary tracking-widest group-hover:translate-x-1 transition-transform">
              Explore Collection <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </span>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ================= VAULT (WISHLIST) DRAWER =================
  function openVaultDrawer() {
    if (window.velocitySound) window.velocitySound.playClick();
    const drawer = document.getElementById('vault-drawer');
    const backdrop = document.getElementById('vault-backdrop');
    if (!drawer || !backdrop) return;

    renderVaultItems();
    backdrop.classList.remove('hidden');
    setTimeout(() => {
      backdrop.classList.remove('opacity-0');
      drawer.classList.remove('translate-x-full');
    }, 10);
  }

  function closeVaultDrawer() {
    if (window.velocitySound) window.velocitySound.playClick();
    const drawer = document.getElementById('vault-drawer');
    const backdrop = document.getElementById('vault-backdrop');
    if (!drawer || !backdrop) return;

    drawer.classList.add('translate-x-full');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
      backdrop.classList.add('hidden');
    }, 300);
  }

  function renderVaultItems() {
    const list = document.getElementById('vault-items-list');
    const countEl = document.getElementById('vault-drawer-count');
    if (!list) return;

    if (countEl) countEl.textContent = `${state.vault.length} Vehicles`;

    if (state.vault.length === 0) {
      list.innerHTML = `
        <div class="p-space-xl text-center text-outline">
          <span class="material-symbols-outlined text-5xl mb-2 text-outline/50">favorite_border</span>
          <p class="font-title-md text-title-md text-on-surface">Your Atelier Vault is Empty</p>
          <p class="font-body-sm text-body-sm mt-1">Tap the heart icon on any hypercar in the collection to reserve it in your private portfolio.</p>
          <button class="mt-space-md px-space-md py-2 rounded-DEFAULT bg-primary text-on-primary font-label-sm text-label-sm uppercase" onclick="VelocityApp.closeVaultDrawer(); VelocityApp.navigate('inventory')">Browse Collection</button>
        </div>
      `;
      return;
    }

    const savedCars = state.vault.map(id => getCar(id));
    list.innerHTML = savedCars.map(car => `
      <div class="p-space-sm bg-surface-container rounded-DEFAULT border border-white/5 flex gap-space-sm items-center relative group">
        <img class="w-24 h-16 object-cover rounded-DEFAULT" src="${car.images.exterior}" alt="${car.name}">
        <div class="flex-1 min-w-0">
          <h4 class="font-title-md text-title-md text-on-surface font-bold truncate cursor-pointer hover:text-primary" 
              onclick="VelocityApp.closeVaultDrawer(); VelocityApp.openDossier('${car.id}')">${car.name}</h4>
          <p class="font-label-md text-label-md text-primary font-bold">${car.priceDisplay}</p>
          <span class="font-label-sm text-label-sm text-outline">${car.power} HP • ${car.acceleration}s</span>
        </div>
        <div class="flex flex-col gap-1 shrink-0">
          <button class="p-1 text-outline hover:text-primary transition-colors" title="View Dossier" 
                  onclick="VelocityApp.closeVaultDrawer(); VelocityApp.openDossier('${car.id}')">
            <span class="material-symbols-outlined text-base">visibility</span>
          </button>
          <button class="p-1 text-outline hover:text-error transition-colors" title="Remove from Vault" 
                  onclick="VelocityApp.toggleVault('${car.id}')">
            <span class="material-symbols-outlined text-base">delete</span>
          </button>
        </div>
      </div>
    `).join('');
  }

  // ================= TEST DRIVE MODAL =================
  function openTestDriveModal(carId) {
    if (window.velocitySound) window.velocitySound.playClick();
    const modal = document.getElementById('test-drive-modal');
    if (!modal) return;

    const selectEl = document.getElementById('modal-car-select');
    if (selectEl) {
      selectEl.innerHTML = VELOCITY_CARS.map(c => `
        <option value="${c.id}" ${c.id === carId ? 'selected' : ''}>${c.name} (${c.priceDisplay})</option>
      `).join('');
    }

    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.classList.remove('opacity-0');
      modal.querySelector('.modal-card').classList.remove('scale-95');
      modal.querySelector('.modal-card').classList.add('scale-100');
    }, 10);
  }

  function closeTestDriveModal() {
    if (window.velocitySound) window.velocitySound.playClick();
    const modal = document.getElementById('test-drive-modal');
    if (!modal) return;

    modal.querySelector('.modal-card').classList.add('scale-95');
    modal.classList.add('opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 250);
  }

  async function handleTestDriveSubmit(e) {
    e.preventDefault();
    const carId = document.getElementById('modal-car-select').value;
    const car = getCar(carId);
    const clientName = document.getElementById('modal-client-name').value;
    const clientAtelier = document.getElementById('modal-atelier-select').value;
    const clientPhone = document.getElementById('modal-client-phone') ? document.getElementById('modal-client-phone').value : '+91 98200 XXXXX';
    const clientEmail = document.getElementById('modal-client-email') ? document.getElementById('modal-client-email').value : 'collector@atelier.sovereign';
    const chauffeur = document.getElementById('modal-chauffeur') ? document.getElementById('modal-chauffeur').checked : true;
    const date = document.getElementById('modal-date').value || 'Immediate Appointment';

    let refCode = 'VM-' + clientAtelier.slice(0, 3).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000);

    // Call REST API backend
    try {
      if (window.VelocityAPI) {
        const res = await VelocityAPI.createBooking({
          carId,
          clientName,
          clientPhone,
          clientEmail,
          atelier: clientAtelier,
          date,
          chauffeurService: chauffeur
        });
        if (res && res.cipherCode) {
          refCode = res.cipherCode;
        }
      }
    } catch (err) {
      console.warn('[Booking] Saved locally, API fallback:', err);
    }

    closeTestDriveModal();

    if (window.velocitySound) window.velocitySound.playGoldChime();

    // Show Confirmation Modal
    const confirmModal = document.getElementById('booking-confirm-modal');
    if (confirmModal) {
      document.getElementById('confirm-ref-code').textContent = refCode;
      document.getElementById('confirm-car-name').textContent = car.name + ' (' + car.variant + ')';
      document.getElementById('confirm-client-name').textContent = clientName;
      document.getElementById('confirm-atelier').textContent = clientAtelier;
      document.getElementById('confirm-date').textContent = date;

      confirmModal.classList.remove('hidden');
      setTimeout(() => {
        confirmModal.classList.remove('opacity-0');
      }, 10);
    }

    showToast(`Test Drive VIP protocol initiated. Ref: ${refCode}`);
  }

  // ================= GLOBAL SEARCH PALETTE =================
  function openSearchModal() {
    if (window.velocitySound) window.velocitySound.playClick();
    const modal = document.getElementById('search-palette-modal');
    if (!modal) return;

    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.classList.remove('opacity-0');
      const input = document.getElementById('palette-input');
      if (input) {
        input.value = '';
        input.focus();
        handleSearchPaletteInput('');
      }
    }, 10);
  }

  function closeSearchModal() {
    const modal = document.getElementById('search-palette-modal');
    if (!modal) return;
    modal.classList.add('opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 200);
  }

  function handleSearchPaletteInput(query) {
    const resultsContainer = document.getElementById('palette-results');
    if (!resultsContainer) return;

    const q = query.trim().toLowerCase();
    const matches = VELOCITY_CARS.filter(car => {
      if (!q) return true;
      return car.name.toLowerCase().includes(q) ||
             car.marque.toLowerCase().includes(q) ||
             car.engine.toLowerCase().includes(q) ||
             car.category.toLowerCase().includes(q);
    });

    if (matches.length === 0) {
      resultsContainer.innerHTML = `
        <div class="p-space-lg text-center text-outline">
          <p>No telemetry records found for "${query}".</p>
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = matches.map(car => `
      <div class="p-space-sm rounded-DEFAULT bg-surface-container hover:bg-surface-container-high transition-colors flex items-center justify-between cursor-pointer border border-transparent hover:border-primary/30"
           onclick="VelocityApp.closeSearchModal(); VelocityApp.openDossier('${car.id}')">
        <div class="flex items-center gap-space-sm">
          <img class="w-16 h-10 object-cover rounded-DEFAULT" src="${car.images.exterior}" alt="${car.name}">
          <div>
            <h4 class="font-title-md text-title-md text-on-surface font-bold">${car.name}</h4>
            <span class="font-label-sm text-label-sm text-outline">${car.marqueHouse} • ${car.power} HP</span>
          </div>
        </div>
        <div class="text-right">
          <span class="font-title-md text-title-md text-primary font-bold">${car.priceDisplay}</span>
          <span class="block font-label-sm text-label-sm text-outline uppercase">${car.category}</span>
        </div>
      </div>
    `).join('');
  }

  // ================= SOUND SIMULATOR =================
  let engineSoundRunning = false;
  function toggleEngineSound() {
    const btn = document.getElementById('btn-engine-ignite');
    const car = getCar(state.activeCarId);

    if (!engineSoundRunning) {
      window.velocitySound.startEngine(car.soundProfile || 'v6-hybrid');
      engineSoundRunning = true;
      if (btn) {
        btn.innerHTML = `<span class="material-symbols-outlined text-primary animate-pulse">stop_circle</span> Stop Engine`;
        btn.classList.add('border-primary');
      }
      showToast(`${car.name} ${car.engine.split(' ')[0]} engine ignited. Idle at 850 RPM.`);
    } else {
      window.velocitySound.stopEngine();
      engineSoundRunning = false;
      if (btn) {
        btn.innerHTML = `<span class="material-symbols-outlined text-primary">play_circle</span> Start Ignition`;
        btn.classList.remove('border-primary');
      }
    }
  }

  function revEngineThrottle() {
    const car = getCar(state.activeCarId);
    window.velocitySound.revThrottle(8400);
    const rpmGauge = document.getElementById('gauge-rpm-needle');
    if (rpmGauge) {
      rpmGauge.style.transform = 'rotate(110deg)';
      setTimeout(() => {
        rpmGauge.style.transform = 'rotate(-45deg)';
      }, 700);
    }
    showToast(`Exhaust throttle blip to 8,400 RPM with overrun crackles!`, 'speed');
  }

  // ================= CONCIERGE & ALLOCATION COMMAND DESK =================
  let activeConciergeTab = 'bookings';

  function switchConciergeTab(tab) {
    if (window.velocitySound) window.velocitySound.playClick();
    activeConciergeTab = tab;
    ['bookings', 'inquiries', 'fleet'].forEach(t => {
      const btn = document.getElementById(`tab-btn-${t}`);
      const content = document.getElementById(`concierge-content-${t}`);
      if (btn && content) {
        if (t === tab) {
          btn.className = 'px-space-md py-2 rounded-DEFAULT text-xs uppercase font-bold tracking-wider bg-primary text-on-primary transition-all';
          content.classList.remove('hidden');
        } else {
          btn.className = 'px-space-md py-2 rounded-DEFAULT text-xs uppercase font-bold tracking-wider bg-surface-container text-on-surface-variant hover:text-on-surface transition-all';
          content.classList.add('hidden');
        }
      }
    });
  }

  async function renderConciergeDesk() {
    refreshConciergeData();
  }

  async function refreshConciergeData() {
    try {
      if (window.VelocityAPI) {
        const stats = await VelocityAPI.getStats();
        if (stats) {
          const valEl = document.getElementById('concierge-stat-valuation');
          if (valEl) valEl.textContent = '₹ ' + stats.totalValuationCr + ' Cr';
          const allocEl = document.getElementById('concierge-stat-allocations');
          if (allocEl) allocEl.textContent = stats.totalAllocations + ' Cars';
          const bookEl = document.getElementById('concierge-stat-bookings');
          if (bookEl) bookEl.textContent = stats.activeReservations + ' Sessions';
          const inqEl = document.getElementById('concierge-stat-inquiries');
          if (inqEl) inqEl.textContent = stats.pendingInquiriesCount + ' Inquiries';
        }

        const bookingsRes = await VelocityAPI.getBookings();
        renderBookingsTable(bookingsRes.data || []);

        const inqRes = await VelocityAPI.getInquiries();
        renderInquiriesTable(inqRes.data || []);

        renderFleetTable(VELOCITY_CARS);
      }
    } catch (err) {
      console.warn('[Concierge] Error fetching data:', err);
    }
  }

  function renderBookingsTable(bookings) {
    const tbody = document.getElementById('concierge-bookings-tbody');
    if (!tbody) return;
    if (!bookings.length) {
      tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-outline">No VIP reservations on file.</td></tr>`;
      return;
    }

    tbody.innerHTML = bookings.map(b => {
      let statusColor = 'bg-primary/20 text-primary border-primary/30';
      if (b.status === 'Chauffeur Dispatched') statusColor = 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      if (b.status === 'Completed') statusColor = 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      if (b.status === 'Cancelled') statusColor = 'bg-red-500/20 text-red-400 border-red-500/30';

      return `
        <tr class="hover:bg-surface-container-high/40 transition-colors">
          <td class="py-3 px-4 font-mono font-bold text-primary">${b.id}</td>
          <td class="py-3 px-4">
            <div class="font-bold text-on-surface">${b.clientName}</div>
            <div class="text-[10px] text-outline font-mono">${b.clientPhone || b.clientEmail}</div>
          </td>
          <td class="py-3 px-4 text-on-surface">${b.carName}</td>
          <td class="py-3 px-4 text-outline">${b.atelier}</td>
          <td class="py-3 px-4 font-mono text-outline">${b.date}</td>
          <td class="py-3 px-4">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${statusColor}">
              ${b.status}
            </span>
          </td>
          <td class="py-3 px-4 text-right space-x-1">
            ${b.status !== 'Chauffeur Dispatched' && b.status !== 'Completed' ? `
              <button onclick="VelocityApp.dispatchChauffeur('${b.id}')" class="px-2 py-1 rounded bg-surface-container-high hover:bg-primary hover:text-on-primary text-[10px] uppercase font-bold text-primary border border-primary/30 transition-colors">
                Dispatch Maybach
              </button>
            ` : ''}
            ${b.status !== 'Completed' ? `
              <button onclick="VelocityApp.completeBooking('${b.id}')" class="px-2 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500 hover:text-black text-[10px] uppercase font-bold text-emerald-400 border border-emerald-500/30 transition-colors">
                Complete
              </button>
            ` : ''}
            <button onclick="VelocityApp.cancelBooking('${b.id}')" class="px-1.5 py-1 rounded hover:bg-red-500/20 text-outline hover:text-red-400 text-xs" title="Cancel">
              <span class="material-symbols-outlined text-sm">delete</span>
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderInquiriesTable(inquiries) {
    const tbody = document.getElementById('concierge-inquiries-tbody');
    if (!tbody) return;
    if (!inquiries.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-outline">No client inquiries on file.</td></tr>`;
      return;
    }

    tbody.innerHTML = inquiries.map(i => `
      <tr class="hover:bg-surface-container-high/40 transition-colors">
        <td class="py-3 px-4 font-mono font-bold text-secondary">${i.id}</td>
        <td class="py-3 px-4">
          <div class="font-bold text-on-surface">${i.clientName}</div>
          <div class="text-[10px] text-outline font-mono">${i.clientEmail}</div>
        </td>
        <td class="py-3 px-4 font-mono text-primary">${i.currentVehicle || 'None'} <span class="text-outline text-[10px]">(${i.mileage})</span></td>
        <td class="py-3 px-4 text-on-surface">${i.targetCarId}</td>
        <td class="py-3 px-4">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-surface-container-high border border-white/10 text-on-surface">
            ${i.status}
          </span>
        </td>
        <td class="py-3 px-4 text-right space-x-1">
          <button onclick="VelocityApp.updateInquiryStatus('${i.id}', 'Valuation Approved by Chief Valuer')" class="px-2 py-1 rounded bg-primary text-on-primary text-[10px] uppercase font-bold hover:bg-primary-fixed transition-colors">
            Approve Valuation
          </button>
        </td>
      </tr>
    `).join('');
  }

  function renderFleetTable(cars) {
    const tbody = document.getElementById('concierge-fleet-tbody');
    if (!tbody) return;
    tbody.innerHTML = cars.map(c => `
      <tr class="hover:bg-surface-container-high/40 transition-colors">
        <td class="py-2 px-4">
          <img src="${c.images ? c.images.exterior : ''}" class="w-12 h-8 object-cover rounded border border-white/10" alt="${c.name}"/>
        </td>
        <td class="py-2 px-4">
          <div class="font-bold text-on-surface">${c.name}</div>
          <div class="text-[10px] text-outline font-mono">${c.variant}</div>
        </td>
        <td class="py-2 px-4 text-outline">${c.marque}</td>
        <td class="py-2 px-4 font-mono text-primary">${c.power} HP • ${c.acceleration}s</td>
        <td class="py-2 px-4 font-bold text-primary font-mono">${c.priceDisplay}</td>
        <td class="py-2 px-4">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            ${c.status || 'Available'}
          </span>
        </td>
        <td class="py-2 px-4 text-right space-x-1">
          <button onclick="VelocityApp.openDossier('${c.id}')" class="px-2 py-1 rounded bg-surface-container-high text-on-surface text-[10px] uppercase font-bold hover:text-primary transition-colors">
            Dossier
          </button>
          <button onclick="VelocityApp.deleteAllocation('${c.id}')" class="p-1 rounded text-outline hover:text-red-400 transition-colors" title="Remove Allocation">
            <span class="material-symbols-outlined text-sm">delete</span>
          </button>
        </td>
      </tr>
    `).join('');
  }

  async function dispatchChauffeur(id) {
    try {
      if (window.VelocityAPI) {
        await VelocityAPI.updateBookingStatus(id, { status: 'Chauffeur Dispatched' });
        if (window.velocitySound) window.velocitySound.playGoldChime();
        showToast(`Maybach VIP Chauffeur dispatched for reservation ${id}`);
        refreshConciergeData();
      }
    } catch (e) {
      showToast('Could not dispatch chauffeur: ' + e.message, 'error');
    }
  }

  async function completeBooking(id) {
    try {
      if (window.VelocityAPI) {
        await VelocityAPI.updateBookingStatus(id, { status: 'Completed' });
        showToast(`Reservation ${id} marked completed.`);
        refreshConciergeData();
      }
    } catch (e) {
      showToast('Error completing reservation: ' + e.message, 'error');
    }
  }

  async function cancelBooking(id) {
    try {
      if (window.VelocityAPI) {
        await VelocityAPI.deleteBooking(id);
        showToast(`Reservation ${id} cancelled.`);
        refreshConciergeData();
      }
    } catch (e) {
      showToast('Error: ' + e.message, 'error');
    }
  }

  async function updateInquiryStatus(id, status) {
    try {
      if (window.VelocityAPI) {
        await VelocityAPI.updateInquiryStatus(id, { status });
        showToast(`Inquiry ${id} updated: ${status}`);
        refreshConciergeData();
      }
    } catch (e) {
      showToast('Error: ' + e.message, 'error');
    }
  }

  async function deleteAllocation(id) {
    try {
      if (window.VelocityAPI) {
        await VelocityAPI.deleteCar(id);
        const idx = VELOCITY_CARS.findIndex(c => c.id === id);
        if (idx >= 0) VELOCITY_CARS.splice(idx, 1);
        showToast(`Allocation ${id} decommissioned.`);
        refreshConciergeData();
        renderCurrentRoute();
      }
    } catch (e) {
      showToast('Error removing allocation: ' + e.message, 'error');
    }
  }

  // ================= TRADE-IN MODAL =================
  function openTradeInModal() {
    if (window.velocitySound) window.velocitySound.playClick();
    const modal = document.getElementById('trade-in-modal');
    if (!modal) return;
    const select = document.getElementById('tradein-target-car');
    if (select) {
      select.innerHTML = VELOCITY_CARS.map(c => `<option value="${c.id}">${c.name} (${c.priceDisplay})</option>`).join('');
    }
    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.classList.remove('opacity-0');
      modal.querySelector('.modal-card').classList.remove('scale-95');
      modal.querySelector('.modal-card').classList.add('scale-100');
    }, 10);
  }

  function closeTradeInModal() {
    const modal = document.getElementById('trade-in-modal');
    if (!modal) return;
    modal.querySelector('.modal-card').classList.add('scale-95');
    modal.classList.add('opacity-0');
    setTimeout(() => modal.classList.add('hidden'), 250);
  }

  async function handleTradeInSubmit(e) {
    e.preventDefault();
    const clientName = document.getElementById('tradein-name').value;
    const clientEmail = document.getElementById('tradein-email').value;
    const currentVehicle = document.getElementById('tradein-vehicle').value;
    const mileage = document.getElementById('tradein-mileage').value;
    const targetCarId = document.getElementById('tradein-target-car').value;
    const notes = document.getElementById('tradein-notes').value;

    let inqId = 'INQ-' + Math.floor(1000 + Math.random() * 9000);

    try {
      if (window.VelocityAPI) {
        const res = await VelocityAPI.createInquiry({
          type: 'Trade-In Appraisal',
          clientName,
          clientEmail,
          currentVehicle,
          mileage,
          targetCarId,
          notes
        });
        if (res && res.inquiryId) inqId = res.inquiryId;
      }
    } catch (err) {
      console.warn('[TradeIn] Saved locally:', err);
    }

    closeTradeInModal();
    if (window.velocitySound) window.velocitySound.playGoldChime();
    showToast(`Trade-In valuation dossier submitted. Ref: ${inqId}`);
  }

  // ================= ADD CAR MODAL =================
  function openAddCarModal() {
    if (window.velocitySound) window.velocitySound.playClick();
    const modal = document.getElementById('add-car-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.classList.remove('opacity-0');
      modal.querySelector('.modal-card').classList.remove('scale-95');
      modal.querySelector('.modal-card').classList.add('scale-100');
    }, 10);
  }

  function closeAddCarModal() {
    const modal = document.getElementById('add-car-modal');
    if (!modal) return;
    modal.querySelector('.modal-card').classList.add('scale-95');
    modal.classList.add('opacity-0');
    setTimeout(() => modal.classList.add('hidden'), 250);
  }

  async function handleAddCarSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('addcar-name').value;
    const marque = document.getElementById('addcar-marque').value;
    const variant = document.getElementById('addcar-variant').value;
    const priceINR = Number(document.getElementById('addcar-price').value) || 50000000;
    const power = Number(document.getElementById('addcar-power').value) || 700;
    const acceleration = Number(document.getElementById('addcar-accel').value) || 3.0;
    const topSpeed = Number(document.getElementById('addcar-speed').value) || 340;
    const category = document.getElementById('addcar-category').value;
    const powertrainType = document.getElementById('addcar-powertrain').value;
    const exterior = document.getElementById('addcar-image').value;
    const description = document.getElementById('addcar-desc').value;

    const newCarPayload = {
      name,
      marque,
      variant,
      priceINR,
      power,
      acceleration,
      topSpeed,
      category,
      powertrainType,
      description,
      images: {
        exterior,
        cockpit: exterior,
        aero: exterior
      }
    };

    try {
      if (window.VelocityAPI) {
        const res = await VelocityAPI.createCar(newCarPayload);
        if (res && res.data) {
          VELOCITY_CARS.unshift(res.data);
        }
      } else {
        VELOCITY_CARS.unshift({
          ...newCarPayload,
          id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          priceDisplay: '₹ ' + (priceINR / 10000000).toFixed(2) + ' Cr'
        });
      }
    } catch (err) {
      console.warn('[AddCar] API Error:', err);
    }

    closeAddCarModal();
    if (window.velocitySound) window.velocitySound.playGoldChime();
    showToast(`New allocation ${name} successfully minted to fleet!`);
    renderCurrentRoute();
  }

  // ================= BESPOKE SPEC SHEET =================
  async function saveBespokeSpec() {
    const car = getCar(state.activeCarId);
    const colorName = state.activeDossierColor || 'Rosso Corsa Racing Stripe';
    const colorHex = '#c4151c';

    let specCode = 'VM-SPEC-' + Math.floor(1000 + Math.random() * 9000);

    try {
      if (window.VelocityAPI) {
        const res = await VelocityAPI.saveCustomization({
          carId: car.id,
          carName: car.name,
          colorName,
          colorHex
        });
        if (res && res.specCode) specCode = res.specCode;
      }
    } catch (err) {
      console.warn('[BespokeSpec] Saved locally:', err);
    }

    const modal = document.getElementById('bespoke-spec-modal');
    if (modal) {
      document.getElementById('spec-modal-code').textContent = specCode;
      document.getElementById('spec-modal-car').textContent = car.name + ' (' + car.variant + ')';
      document.getElementById('spec-modal-color').textContent = colorName;
      modal.classList.remove('hidden');
      setTimeout(() => modal.classList.remove('opacity-0'), 10);
    }

    if (window.velocitySound) window.velocitySound.playGoldChime();
    showToast(`Bespoke specification sheet recorded. Code: ${specCode}`);
  }

  function copySpecLink() {
    const code = document.getElementById('spec-modal-code').textContent;
    const url = window.location.origin + window.location.pathname + '#dossier?car=' + state.activeCarId + '&spec=' + code;
    navigator.clipboard.writeText(url).then(() => {
      showToast('Bespoke Specification URL copied to clipboard!');
    }).catch(() => {
      showToast('Spec Code: ' + code);
    });
  }

  // ================= AI ATELIER CONCIERGE CHAT =================
  let conciergeChatOpen = false;

  function toggleConciergeChat() {
    if (window.velocitySound) window.velocitySound.playClick();
    conciergeChatOpen = !conciergeChatOpen;
    const panel = document.getElementById('concierge-chat-panel');
    if (!panel) return;
    if (conciergeChatOpen) {
      panel.classList.remove('hidden');
      setTimeout(() => panel.classList.remove('scale-95', 'opacity-0'), 10);
      const input = document.getElementById('concierge-chat-input');
      if (input) input.focus();
    } else {
      panel.classList.add('scale-95', 'opacity-0');
      setTimeout(() => panel.classList.add('hidden'), 250);
    }
  }

  function handleConciergeChatSubmit(e) {
    e.preventDefault();
    const input = document.getElementById('concierge-chat-input');
    if (!input || !input.value.trim()) return;
    const msg = input.value.trim();
    input.value = '';
    sendConciergeChatMessage(msg);
  }

  function sendConciergeSuggestion(text) {
    sendConciergeChatMessage(text);
  }

  function sendConciergeChatMessage(msg) {
    const messagesEl = document.getElementById('concierge-chat-messages');
    if (!messagesEl) return;

    // Append client message
    const clientBubble = document.createElement('div');
    clientBubble.className = 'p-space-sm rounded-DEFAULT bg-primary/10 text-on-surface border border-primary/20 self-end ml-8 text-right';
    clientBubble.innerHTML = `<p class="font-bold text-primary text-[10px] mb-0.5">Sovereign Patron</p><p>${escapeHTML(msg)}</p>`;
    messagesEl.appendChild(clientBubble);

    // AI Concierge Response Logic
    const q = msg.toLowerCase();
    let reply = '';

    if (q.includes('fast') || q.includes('sprint') || q.includes('accel') || q.includes('0-100')) {
      reply = `The quickest allocation in the atelier is the <strong>Lamborghini Revuelto V12 HPEV</strong>, rocketing from 0-100 km/h in an astonishing <strong>2.5s</strong> with 1,015 HP, followed closely by the <strong>McLaren 750S</strong> (2.8s) and <strong>Ferrari 296 GTB</strong> (2.9s).`;
    } else if (q.includes('ferrari') && q.includes('porsche')) {
      reply = `Comparing titan engineering: The <strong>Ferrari 296 GTB Assetto Fiorano</strong> combines a 120° V6 Twin-Turbo + E-Motor (830 HP, 0-100 in 2.9s, ₹ 5.40 Cr). In contrast, the <strong>Porsche 911 GT3 RS Weissach</strong> is a pure naturally aspirated 4.0L flat-six (525 HP, 0-100 in 3.2s, ₹ 4.85 Cr) equipped with active DRS aero generating 860 kg of downforce.`;
    } else if (q.includes('book') || q.includes('drive') || q.includes('test')) {
      reply = `You can schedule a private white-glove test drive session at our <strong>Mumbai BKC</strong>, <strong>Delhi Aerocity</strong>, <strong>Bengaluru Lavelle</strong>, or <strong>Dubai DIFC</strong> suites. Each session includes complimentary Mercedes-Maybach chauffeur dispatch to your residence or private aviation hangar.`;
    } else if (q.includes('finance') || q.includes('emi') || q.includes('tax') || q.includes('rate')) {
      reply = `Atelier capital facilities are structured through our sovereign finance consortium at a privileged <strong>8.75% prime interest rate</strong> with flexible 24 to 60 month tenures. Statutory luxury road tax is calculated at 12% alongside comprehensive closed-circuit insurance.`;
    } else if (q.includes('trade') || q.includes('sell') || q.includes('exchange')) {
      reply = `Our Chief Atelier Valuer provides discreet, transparent appraisals for existing hypercars against any new allocation in our fleet. Use the <em>Trade-In Intake</em> protocol to submit your provenance documentation.`;
    } else {
      reply = `Our atelier holds 10 verified allocations spanning Ferrari, Porsche, Lamborghini, McLaren, Aston Martin, Rolls-Royce, and Bentley. Each vehicle is housed in bonded climate-controlled suites with certified delivery mileage. How may I assist your portfolio today?`;
    }

    setTimeout(() => {
      const aiBubble = document.createElement('div');
      aiBubble.className = 'p-space-sm rounded-DEFAULT bg-surface-container text-on-surface border border-white/5 mr-8 leading-relaxed';
      aiBubble.innerHTML = `<p class="font-bold text-primary text-[10px] mb-0.5">Velocity Concierge AI</p><p>${reply}</p>`;
      messagesEl.appendChild(aiBubble);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }, 300);

    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function escapeHTML(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ================= BACKEND REST CONNECTION & TELEMETRY =================
  async function initBackendConnection() {
    try {
      if (window.VelocityAPI) {
        const health = await VelocityAPI.checkHealth();
        if (health && health.status === 'online') {
          const badge = document.getElementById('backend-status-badge');
          if (badge) {
            badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span><span>ATELIER REST ENGINE: ONLINE (${health.version})</span>`;
          }
        }

        // Sync cars from database
        const carsData = await VelocityAPI.getCars();
        if (carsData && carsData.data && carsData.data.length > 0) {
          window.VELOCITY_CARS = carsData.data;
          renderCurrentRoute();
        }

        // Sync live telemetry
        syncTelemetryTicker();
        setInterval(syncTelemetryTicker, 25000);
      }
    } catch (err) {
      console.warn('[Backend] Offline or local fallback:', err);
    }
  }

  async function syncTelemetryTicker() {
    try {
      if (window.VelocityAPI) {
        const tel = await VelocityAPI.getLiveTelemetry();
        if (tel && tel.data) {
          const circuitsEl = document.getElementById('ticker-circuits');
          if (circuitsEl && tel.data.circuits) {
            circuitsEl.innerHTML = tel.data.circuits.map(c => `<span>🏁 ${c.name}: ${c.tempC}°C ${c.condition}</span>`).join('<span class="text-white/20">•</span>');
          }
          const forexEl = document.getElementById('ticker-forex');
          if (forexEl && tel.data.forexRates) {
            forexEl.innerHTML = `<span>💱 EUR/INR ₹${tel.data.forexRates.EUR_INR}</span><span class="text-white/20">•</span><span>USD/INR ₹${tel.data.forexRates.USD_INR}</span><span class="text-white/20">•</span><span>GBP/INR ₹${tel.data.forexRates.GBP_INR}</span>`;
          }
        }
      }
    } catch (err) {
      // Keep static ticker
    }
  }

  // ================= PUBLIC API =================
  window.VelocityApp = {
    init: function () {
      window.addEventListener('hashchange', handleRoute);
      handleRoute();
      updateBadges();

      // Keyboard shortcuts
      window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
          e.preventDefault();
          openSearchModal();
        }
        if (e.key === 'Escape') {
          closeSearchModal();
          closeVaultDrawer();
          closeTestDriveModal();
          closeTradeInModal();
          closeAddCarModal();
          const specModal = document.getElementById('bespoke-spec-modal');
          if (specModal) specModal.classList.add('hidden');
          const panel = document.getElementById('concierge-chat-panel');
          if (panel && !panel.classList.contains('hidden')) toggleConciergeChat();
        }
      });

      // Connect to REST API backend & live telemetry stream
      initBackendConnection();
    },

    navigate: navigate,

    openDossier: function (carId) {
      navigate('dossier', { car: carId });
    },

    toggleVault: function (carId) {
      if (window.velocitySound) window.velocitySound.playClick();
      const car = getCar(carId);
      const index = state.vault.indexOf(carId);
      if (index >= 0) {
        state.vault.splice(index, 1);
        showToast(`${car.name} removed from your Private Vault.`);
      } else {
        state.vault.push(carId);
        showToast(`${car.name} locked into your Private Atelier Vault.`);
      }
      saveState();
      renderCurrentRoute();
      renderVaultItems();
    },

    toggleCompare: function (carId) {
      if (window.velocitySound) window.velocitySound.playClick();
      const car = getCar(carId);
      const index = state.compare.indexOf(carId);
      if (index >= 0) {
        if (state.compare.length <= 2) {
          showToast(`Comparative bench requires at least 2 vehicles.`);
          return;
        }
        state.compare.splice(index, 1);
        showToast(`${car.name} removed from comparison.`);
      } else {
        if (state.compare.length >= 4) {
          showToast(`Matrix maximum capacity is 4 simultaneous hypercars.`);
          return;
        }
        state.compare.push(carId);
        showToast(`${car.name} engaged into Comparative Matrix.`);
      }
      saveState();
      renderCurrentRoute();
    },

    addToCompare: function (carId) {
      this.toggleCompare(carId);
    },

    removeFromCompare: function (carId) {
      this.toggleCompare(carId);
    },

    toggleDifferences: function () {
      if (window.velocitySound) window.velocitySound.playClick();
      state.deltasHighlighted = !state.deltasHighlighted;
      const btn = document.getElementById('highlightDifferencesBtn');
      if (btn) {
        if (state.deltasHighlighted) {
          btn.classList.add('bg-primary', 'text-on-primary');
          showToast('Leading telemetry differentials illuminated.');
        } else {
          btn.classList.remove('bg-primary', 'text-on-primary');
          showToast('Standard matrix alignment restored.');
        }
      }
      renderComparisonMatrix();
    },

    savePortfolio: function () {
      if (window.velocitySound) window.velocitySound.playGoldChime();
      const btnText = document.getElementById('saveComparisonText');
      if (btnText) btnText.textContent = 'Dossier Saved';
      showToast('Telemetry matrix locked to your Atelier Collector Profile.');
    },

    filterByCategory: function (catId) {
      state.filters.category = catId;
      navigate('inventory');
    },

    setFilterMarque: function (marque, checked) {
      if (checked) {
        if (!state.filters.marques.includes(marque)) state.filters.marques.push(marque);
      } else {
        state.filters.marques = state.filters.marques.filter(m => m !== marque);
      }
      renderInventory();
    },

    setFilterCategory: function (cat) {
      state.filters.category = cat;
      renderInventory();
    },

    setFilterPowertrain: function (p) {
      state.filters.powertrain = p;
      renderInventory();
    },

    setFilterPrice: function (valCr) {
      state.filters.maxPriceCr = parseFloat(valCr);
      const readout = document.getElementById('price-readout');
      if (readout) readout.textContent = `₹ 75L - ₹ ${state.filters.maxPriceCr.toFixed(2)} Cr`;
      renderInventory();
    },

    setSort: function (sortVal) {
      state.filters.sort = sortVal;
      renderInventory();
    },

    setLayout: function (layout) {
      state.filters.layout = layout;
      renderInventory();
    },

    resetFilters: function () {
      state.filters = {
        search: '',
        marques: [],
        category: 'all',
        maxPriceCr: 12.0,
        minPriceCr: 0.75,
        powertrain: 'all',
        sort: 'featured',
        layout: 'grid',
        page: 1,
        pageSize: 6
      };
      const searchInput = document.getElementById('inventory-search-input');
      if (searchInput) searchInput.value = '';
      const checkboxes = document.querySelectorAll('.marque-checkbox');
      checkboxes.forEach(cb => cb.checked = false);
      renderInventory();
      showToast('Filter matrix reset to factory curation.');
    },

    openVaultDrawer: openVaultDrawer,
    closeVaultDrawer: closeVaultDrawer,

    openTestDriveModal: openTestDriveModal,
    closeTestDriveModal: closeTestDriveModal,
    handleTestDriveSubmit: handleTestDriveSubmit,

    openSearchModal: openSearchModal,
    closeSearchModal: closeSearchModal,
    handleSearchPaletteInput: handleSearchPaletteInput,

    switchDossierView: switchDossierView,

    setDossierColor: function (colorName, btn) {
      document.getElementById('active-color-name').textContent = colorName;
      if (btn && btn.parentElement) {
        btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('ring-2', 'ring-primary', 'scale-110'));
        btn.classList.add('ring-2', 'ring-primary', 'scale-110');
      }
      showToast(`Selected Atelier Livery: ${colorName}`);
    },

    toggleEngineSound: toggleEngineSound,
    revEngineThrottle: revEngineThrottle,

    // Concierge & Allocations Command Desk
    switchConciergeTab: switchConciergeTab,
    refreshConciergeData: refreshConciergeData,
    dispatchChauffeur: dispatchChauffeur,
    completeBooking: completeBooking,
    cancelBooking: cancelBooking,
    updateInquiryStatus: updateInquiryStatus,
    deleteAllocation: deleteAllocation,

    // Trade-In & Appraisals
    openTradeInModal: openTradeInModal,
    closeTradeInModal: closeTradeInModal,
    handleTradeInSubmit: handleTradeInSubmit,

    // Fleet Expansion
    openAddCarModal: openAddCarModal,
    closeAddCarModal: closeAddCarModal,
    handleAddCarSubmit: handleAddCarSubmit,

    // Bespoke Spec Customizer
    saveBespokeSpec: saveBespokeSpec,
    copySpecLink: copySpecLink,

    // AI Concierge Chat
    toggleConciergeChat: toggleConciergeChat,
    handleConciergeChatSubmit: handleConciergeChatSubmit,
    sendConciergeSuggestion: sendConciergeSuggestion
  };

  // Launch when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.VelocityApp.init);
  } else {
    window.VelocityApp.init();
  }
})();
