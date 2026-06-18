import { api } from '../services/api.js';
import { state } from '../state.js';
import { formatCurrency, showToast } from '../utils/helpers.js';

export const renderProductDetail = async (container, id) => {
  container.innerHTML = `
    <div class="container" style="min-height: 50vh; display: flex; align-items: center; justify-content: center;">
      <div class="spinner" style="width: 40px; height: 40px; border: 3px solid var(--border-color); border-top-color: var(--accent-color); border-radius: 50%; animation: spin 1s linear infinite;"></div>
    </div>
  `;

  try {
    const product = await api.getProductById(id);
    
    if (!product) {
      container.innerHTML = `
        <div class="container text-center" style="padding: var(--space-3xl) 0;">
          <h2>Product Not Found</h2>
          <p>We couldn't find the product you're looking for.</p>
          <a href="/products" class="btn btn-primary mt-4" data-link style="margin-top: var(--space-xl);">Back to Catalog</a>
        </div>
      `;
      return;
    }

    // Update document title for SEO
    document.title = `${product.title} | Lumière`;

    const featuresHtml = product.features ? product.features.map(f => `<li>${f}</li>`).join('') : '';

    container.innerHTML = `
      <div class="container">
        <div class="product-detail-layout fade-in">
          <div class="product-gallery">
            <img src="${product.image}" alt="${product.title}" class="main-image">
          </div>
          
          <div class="product-info-panel">
            <span class="product-category" style="margin-bottom: var(--space-sm); display: inline-block;">${product.category}</span>
            <h1 style="font-family: var(--font-heading);">${product.title}</h1>
            
            <div class="rating">
              <i class="ph-fill ph-star"></i>
              <i class="ph-fill ph-star"></i>
              <i class="ph-fill ph-star"></i>
              <i class="ph-fill ph-star"></i>
              <i class="ph-fill ph-star-half"></i>
              <span>${product.rating} (${product.reviews} reviews)</span>
            </div>
            
            <div class="price-tag">${formatCurrency(product.price)}</div>
            
            <p class="description">${product.description}</p>
            
            ${featuresHtml ? `
              <h3 style="margin-bottom: var(--space-sm);">Key Features</h3>
              <ul class="features-list">
                ${featuresHtml}
              </ul>
            ` : ''}
            
            <div class="add-to-cart-section">
              <div class="quantity-selector">
                <button class="qty-btn minus" id="qty-minus">-</button>
                <input type="number" id="qty-input" class="qty-input" value="1" min="1" max="10">
                <button class="qty-btn plus" id="qty-plus">+</button>
              </div>
              <button class="btn btn-primary" id="add-to-cart-btn">
                <i class="ph ph-shopping-cart-simple"></i> Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Add spin animation dynamically if missing
    if (!document.getElementById('spin-style')) {
      const style = document.createElement('style');
      style.id = 'spin-style';
      style.innerHTML = `@keyframes spin { to { transform: rotate(360deg); } }`;
      document.head.appendChild(style);
    }

    // Attach Listeners
    const qtyInput = document.getElementById('qty-input');
    document.getElementById('qty-minus').addEventListener('click', () => {
      if (qtyInput.value > 1) qtyInput.value--;
    });
    document.getElementById('qty-plus').addEventListener('click', () => {
      if (qtyInput.value < 10) qtyInput.value++;
    });

    document.getElementById('add-to-cart-btn').addEventListener('click', () => {
      const quantity = parseInt(qtyInput.value, 10);
      state.addToCart(product, quantity);
      showToast(`${quantity} ${product.title} added to cart`);
      window.dispatchEvent(new Event('toggleCartModal'));
    });

  } catch (error) {
    console.error(error);
  }
};
