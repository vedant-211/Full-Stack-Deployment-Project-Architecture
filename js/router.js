import { renderHome } from './pages/home.js';
import { renderProducts } from './pages/products.js';
import { renderProductDetail } from './pages/product-detail.js';
import { renderAbout } from './pages/about.js';
import { renderContact } from './pages/contact.js';

export const router = async () => {
  const path = window.location.pathname;
  const appContainer = document.getElementById('app-content');
  
  if (!appContainer) return;

  // Reset scroll
  window.scrollTo(0, 0);

  // Parse path
  if (path === '/' || path === '/index.html') {
    document.title = "Home | Lumière";
    await renderHome(appContainer);
  } else if (path === '/products') {
    document.title = "Catalog | Lumière";
    await renderProducts(appContainer);
  } else if (path.startsWith('/product/')) {
    const id = path.split('/')[2];
    await renderProductDetail(appContainer, id);
  } else if (path === '/about') {
    renderAbout(appContainer);
  } else if (path === '/contact') {
    renderContact(appContainer);
  } else {
    // 404 Not Found
    document.title = "Page Not Found | Lumière";
    appContainer.innerHTML = `
      <div class="container text-center fade-in" style="padding: var(--space-3xl) 0;">
        <h1 style="font-size: 6rem; color: var(--text-muted); margin-bottom: 0;">404</h1>
        <h2>Page Not Found</h2>
        <p class="text-secondary" style="margin-bottom: var(--space-xl);">The page you are looking for doesn't exist or has been moved.</p>
        <a href="/" class="btn btn-primary" data-link>Return to Home</a>
      </div>
    `;
  }

  // Update active links in navbar
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    
    if (href === path) {
      link.classList.add('active');
    } else if (path.startsWith('/product') && href === '/products') {
      link.classList.add('active'); // Keep catalog active when viewing a product
    }
  });
};

export const navigateTo = (url) => {
  window.history.pushState(null, null, url);
  router();
};
