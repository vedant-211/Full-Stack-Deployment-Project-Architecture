export const state = {
  cart: [],
  products: [],
  
  init() {
    try {
      const savedCart = localStorage.getItem('lumiere_cart');
      if (savedCart) {
        this.cart = JSON.parse(savedCart);
      }
    } catch (e) {
      console.error('Failed to parse cart from local storage', e);
      this.cart = [];
    }
  },
  
  saveCart() {
    localStorage.setItem('lumiere_cart', JSON.stringify(this.cart));
    // Dispatch custom event for reactive UI updates
    window.dispatchEvent(new Event('cartUpdated'));
  },
  
  addToCart(product, quantity = 1) {
    const existing = this.cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.cart.push({ ...product, quantity });
    }
    this.saveCart();
  },
  
  removeFromCart(id) {
    this.cart = this.cart.filter(item => item.id !== id);
    this.saveCart();
  },
  
  updateQuantity(id, quantity) {
    const item = this.cart.find(item => item.id === id);
    if (item) {
      item.quantity = parseInt(quantity, 10);
      if (item.quantity <= 0) {
        this.removeFromCart(id);
      } else {
        this.saveCart();
      }
    }
  },
  
  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  },
  
  getCartCount() {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }
};
