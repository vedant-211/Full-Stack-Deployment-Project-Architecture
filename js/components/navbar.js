import { state } from '../state.js';

export const renderNavbar = () => {
  const container = document.getElementById('navbar-container');
  if (!container) return;

  container.innerHTML = `
    <nav class="navbar">
      <div class="container">
        <a href="/" class="navbar-brand" data-link>
          <i class="ph-fill ph-planet"></i>
          Lumière
        </a>
        
        <div class="navbar-nav" id="mobile-menu">
          <a href="/" class="nav-link" data-link>Home</a>
          <a href="/products" class="nav-link" data-link>Catalog</a>
          <a href="/about" class="nav-link" data-link>About</a>
          <a href="/contact" class="nav-link" data-link>Contact</a>
        </div>
        
        <div class="navbar-actions">
          <button class="btn-icon" aria-label="Search" title="Search">
            <i class="ph ph-magnifying-glass"></i>
          </button>
          
          <button class="btn-icon cart-icon-wrapper" id="cart-toggle-btn" aria-label="Cart" title="Shopping Cart">
            <i class="ph ph-shopping-cart"></i>
            <span class="cart-badge" id="nav-cart-badge">0</span>
          </button>
          
          <button class="btn-icon mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu">
            <i class="ph ph-list"></i>
          </button>
        </div>
      </div>
    </nav>
  `;

  // Update Cart Badge dynamically
  const updateBadge = () => {
    const badge = document.getElementById('nav-cart-badge');
    if (badge) {
      const count = state.getCartCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  };
  
  // Initial update and listen for changes
  updateBadge();
  window.addEventListener('cartUpdated', updateBadge);

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('show');
    });
  }

  // Cart modal toggle
  const cartBtn = document.getElementById('cart-toggle-btn');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      window.dispatchEvent(new Event('toggleCartModal'));
    });
  }
};
