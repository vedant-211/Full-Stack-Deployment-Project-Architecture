import { state } from '../state.js';
import { formatCurrency, showToast } from '../utils/helpers.js';

export const renderCartModal = () => {
  const container = document.getElementById('cart-modal-container');
  if (!container) return;

  const updateCartUI = () => {
    const items = state.cart;
    const cartItemsHtml = items.length === 0 
      ? `<div class="empty-cart-msg">
           <i class="ph ph-shopping-bag"></i>
           <p>Your cart is empty</p>
         </div>`
      : items.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" class="cart-item-img">
          <div class="cart-item-details">
            <span class="cart-item-title">${item.title}</span>
            <div class="cart-item-price">${formatCurrency(item.price)}</div>
            <div class="cart-item-actions">
              <div class="quantity-control">
                <button class="quantity-btn minus" data-id="${item.id}">-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn plus" data-id="${item.id}">+</button>
              </div>
              <button class="remove-btn" data-id="${item.id}">
                <i class="ph ph-trash"></i> Remove
              </button>
            </div>
          </div>
        </div>
      `).join('');

    container.innerHTML = `
      <div class="modal-overlay" id="cart-overlay">
        <div class="cart-sidebar" id="cart-sidebar" onclick="event.stopPropagation()">
          <div class="cart-header">
            <h2>Your Cart (${state.getCartCount()})</h2>
            <button class="btn-icon" id="close-cart-btn" aria-label="Close Cart">
              <i class="ph ph-x"></i>
            </button>
          </div>
          <div class="cart-items">
            ${cartItemsHtml}
          </div>
          ${items.length > 0 ? `
            <div class="cart-footer">
              <div class="cart-total">
                <span>Total:</span>
                <span>${formatCurrency(state.getCartTotal())}</span>
              </div>
              <button class="btn btn-primary" style="width: 100%;">Checkout</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    attachCartListeners();
  };

  const attachCartListeners = () => {
    // Close button
    const closeBtn = document.getElementById('close-cart-btn');
    const overlay = document.getElementById('cart-overlay');
    
    if (closeBtn) closeBtn.addEventListener('click', closeCart);
    if (overlay) overlay.addEventListener('click', closeCart);

    // Quantity buttons
    document.querySelectorAll('.quantity-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        const item = state.cart.find(i => i.id === id);
        if (!item) return;
        
        const newQty = e.target.classList.contains('plus') ? item.quantity + 1 : item.quantity - 1;
        state.updateQuantity(id, newQty);
      });
    });

    // Remove buttons
    document.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        state.removeFromCart(id);
        showToast('Item removed from cart');
      });
    });
  };

  const openCart = () => {
    updateCartUI();
    const overlay = document.getElementById('cart-overlay');
    if (overlay) {
      setTimeout(() => overlay.classList.add('open'), 10);
    }
  };

  const closeCart = () => {
    const overlay = document.getElementById('cart-overlay');
    if (overlay) {
      overlay.classList.remove('open');
      setTimeout(() => {
        container.innerHTML = '';
      }, 300);
    }
  };

  // Listen to open events and cart updates
  window.addEventListener('toggleCartModal', openCart);
  window.addEventListener('cartUpdated', () => {
    const overlay = document.getElementById('cart-overlay');
    if (overlay && overlay.classList.contains('open')) {
      updateCartUI();
      // Ensure it stays open by adding class immediately
      document.getElementById('cart-overlay').classList.add('open');
    }
  });
};
