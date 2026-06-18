import { api } from '../services/api.js';
import { renderProductCard } from '../components/product-card.js';
import { createLoadingSkeleton } from '../utils/helpers.js';

export const renderProducts = async (container) => {
  // Extract query parameters for category filtering
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category') || 'all';

  container.innerHTML = `
    <div class="container">
      <div class="catalog-layout">
        
        <!-- Sidebar -->
        <aside class="sidebar-filters">
          <div class="filter-group">
            <h3 class="filter-title">Categories</h3>
            <ul class="category-list">
              <li><a class="${initialCategory === 'all' ? 'active' : ''}" data-category="all">All Products</a></li>
              <li><a class="${initialCategory === 'audio' ? 'active' : ''}" data-category="audio">Audio</a></li>
              <li><a class="${initialCategory === 'wearables' ? 'active' : ''}" data-category="wearables">Wearables</a></li>
              <li><a class="${initialCategory === 'laptops' ? 'active' : ''}" data-category="laptops">Laptops</a></li>
              <li><a class="${initialCategory === 'accessories' ? 'active' : ''}" data-category="accessories">Accessories</a></li>
            </ul>
          </div>
          
          <div class="filter-group">
            <h3 class="filter-title">Sort By</h3>
            <select class="form-select" id="sort-select" style="width: 100%;">
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </aside>

        <!-- Main Content -->
        <main class="catalog-main">
          <div class="catalog-header">
            <h1 style="margin: 0; font-size: 2rem;">Our Catalog</h1>
            <div class="search-bar input-group">
              <i class="ph ph-magnifying-glass input-icon"></i>
              <input type="text" class="form-input" id="search-input" placeholder="Search products...">
            </div>
          </div>
          
          <div class="product-grid" id="catalog-grid">
            ${createLoadingSkeleton(6)}
          </div>
        </main>
        
      </div>
    </div>
  `;

  let allProducts = [];
  let currentCategory = initialCategory;
  let currentSort = 'featured';
  let currentSearch = '';

  const renderGrid = () => {
    let filtered = allProducts;
    
    // Apply Category Filter
    if (currentCategory !== 'all') {
      filtered = filtered.filter(p => p.category === currentCategory);
    }
    
    // Apply Search Filter
    if (currentSearch) {
      filtered = filtered.filter(p => p.title.toLowerCase().includes(currentSearch.toLowerCase()) || p.description.toLowerCase().includes(currentSearch.toLowerCase()));
    }
    
    // Apply Sort
    filtered = [...filtered].sort((a, b) => {
      if (currentSort === 'price-low') return a.price - b.price;
      if (currentSort === 'price-high') return b.price - a.price;
      if (currentSort === 'rating') return b.rating - a.rating;
      return 0; // featured is default order in JSON
    });

    const grid = document.getElementById('catalog-grid');
    if (grid) {
      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="no-products fade-in">
            <i class="ph ph-package"></i>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters.</p>
          </div>
        `;
      } else {
        grid.innerHTML = filtered.map(product => renderProductCard(product)).join('');
      }
    }
  };

  try {
    allProducts = await api.getProducts();
    renderGrid();
  } catch (error) {
    console.error(error);
  }

  // Attach Listeners
  document.querySelectorAll('.category-list a').forEach(link => {
    link.addEventListener('click', (e) => {
      document.querySelectorAll('.category-list a').forEach(l => l.classList.remove('active'));
      e.target.classList.add('active');
      currentCategory = e.target.dataset.category;
      
      // Update URL silently
      const newUrl = currentCategory === 'all' ? '/products' : `/products?category=${currentCategory}`;
      window.history.pushState({}, '', newUrl);
      
      renderGrid();
    });
  });

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderGrid();
    });
  }

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      renderGrid();
    });
  }
};
