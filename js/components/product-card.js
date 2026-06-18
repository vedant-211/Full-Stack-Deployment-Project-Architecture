import { formatCurrency } from '../utils/helpers.js';

export const renderProductCard = (product) => {
  return `
    <div class="product-card">
      ${product.featured ? '<span class="product-badge">Featured</span>' : ''}
      <a href="/product/${product.id}" class="product-image-wrapper" data-link>
        <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
      </a>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <a href="/product/${product.id}" data-link class="product-title" title="${product.title}">
          ${product.title}
        </a>
        <div class="product-price">${formatCurrency(product.price)}</div>
        <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
          <i class="ph ph-shopping-cart-simple"></i> Add to Cart
        </button>
      </div>
    </div>
  `;
};
