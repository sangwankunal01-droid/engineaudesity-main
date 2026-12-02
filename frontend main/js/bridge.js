// Velocity Motors Atelier - Inter-page Navigation Bridge
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    // Top banner providing a direct jump to the unified atelier portal
    const banner = document.createElement('div');
    banner.className = 'w-full bg-primary/10 border-b border-primary/30 text-center py-2 px-4 text-xs font-semibold text-primary flex items-center justify-center gap-2 z-50 relative';
    banner.innerHTML = `
      <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
      <span>Viewing Standalone Prototype. Launch the Unified Reactive Atelier Portal:</span>
      <a href="../index.html" class="underline font-bold hover:text-white transition-colors ml-1 uppercase tracking-wider">Open Main Application →</a>
    `;
    document.body.prepend(banner);

    // Map data-path links to unified app routes
    const pathMapping = {
      'home': '../index.html#home',
      'explore-cars': '../index.html#inventory',
      'categories': '../index.html#categories',
      'compare': '../index.html#compare',
      'about': '../index.html#about',
      'contact': '../index.html#contact',
      'wishlist': '../index.html#inventory',
      'book-test-drive': '../index.html#home'
    };

    document.querySelectorAll('[data-path]').forEach(el => {
      const p = el.getAttribute('data-path');
      if (pathMapping[p]) {
        el.setAttribute('href', pathMapping[p]);
      }
    });
  });
})();
