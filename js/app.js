import { state } from './state.js';
import { router, navigateTo } from './router.js';
import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { renderCartModal } from './components/cart-modal.js';
import { showToast } from './utils/helpers.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Global State
  state.init();

  // 2. Render Shell Components
  renderNavbar();
  renderFooter();
  renderCartModal();

  // 3. Initial Route Load
  router();

  // 4. Handle browser back/forward buttons
  window.addEventListener('popstate', router);

  // 5. Intercept local links for SPA routing
  document.body.addEventListener('click', e => {
    // Find closest anchor tag with data-link attribute
    const link = e.target.closest('a[data-link]');
    
    if (link) {
      e.preventDefault();
      
      // Close mobile menu if open
      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileMenu && mobileMenu.classList.contains('show')) {
        mobileMenu.classList.remove('show');
      }

      navigateTo(link.href);
    }
  });

  // 6. Global Cart Events (Add to Cart logic delegation for product cards)
  document.body.addEventListener('click', e => {
    const addToCartBtn = e.target.closest('.add-to-cart-btn');
    // If it's the product detail add to cart button, it's handled in product-detail.js directly
    // This is for the product cards in the grid
    if (addToCartBtn && !addToCartBtn.id) {
      const id = addToCartBtn.dataset.id;
      
      import('./services/api.js').then(({ api }) => {
        api.getProductById(id).then(product => {
          if (product) {
            state.addToCart(product, 1);
            showToast(`${product.title} added to cart`);
            // Trigger cart modal open
            window.dispatchEvent(new Event('toggleCartModal'));
          }
        });
      });
    }
  });
});
