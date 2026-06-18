import { api } from '../services/api.js';
import { renderProductCard } from '../components/product-card.js';
import { createLoadingSkeleton } from '../utils/helpers.js';

export const renderHome = async (container) => {
  container.innerHTML = `
    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <span class="hero-subtitle fade-in">New Arrival</span>
          <h1 class="hero-title fade-in" style="animation-delay: 0.1s;">Elevate Your Digital Experience</h1>
          <p class="hero-description fade-in" style="animation-delay: 0.2s;">
            Discover our curated collection of premium tech gadgets. Designed for professionals who demand both performance and aesthetic excellence.
          </p>
          <div class="hero-actions fade-in" style="animation-delay: 0.3s;">
            <a href="/products" class="btn btn-primary" data-link>Shop Collection</a>
            <a href="/about" class="btn btn-outline" data-link>Our Story</a>
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200&q=80" alt="Premium Tech Setup" class="hero-image fade-in" style="animation-delay: 0.4s;">
      </div>
    </section>

    <section class="featured-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Featured Products</h2>
          <a href="/products" class="btn btn-outline" data-link>View All <i class="ph ph-arrow-right"></i></a>
        </div>
        <div class="product-grid" id="featured-grid">
          ${createLoadingSkeleton(4)}
        </div>
      </div>
    </section>
  `;

  try {
    const featuredProducts = await api.getFeaturedProducts();
    const grid = document.getElementById('featured-grid');
    if (grid) {
      grid.innerHTML = featuredProducts.map(product => renderProductCard(product)).join('');
    }
  } catch (error) {
    console.error('Error rendering home page:', error);
  }
};
