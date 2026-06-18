export const renderFooter = () => {
  const container = document.getElementById('footer-container');
  if (!container) return;

  container.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <h2><i class="ph-fill ph-planet"></i> Lumière</h2>
            <p>Elevating your digital lifestyle with premium, curated technology gadgets and accessories.</p>
          </div>
          
          <div class="footer-links">
            <h3>Shop</h3>
            <ul>
              <li><a href="/products" data-link>All Products</a></li>
              <li><a href="/products?category=audio" data-link>Audio</a></li>
              <li><a href="/products?category=wearables" data-link>Wearables</a></li>
              <li><a href="/products?category=laptops" data-link>Laptops</a></li>
            </ul>
          </div>
          
          <div class="footer-links">
            <h3>Company</h3>
            <ul>
              <li><a href="/about" data-link>About Us</a></li>
              <li><a href="/contact" data-link>Contact</a></li>
              <li><a href="#" data-link>Careers</a></li>
              <li><a href="#" data-link>Press</a></li>
            </ul>
          </div>
          
          <div class="footer-links">
            <h3>Support</h3>
            <ul>
              <li><a href="#" data-link>Help Center</a></li>
              <li><a href="#" data-link>Shipping Policy</a></li>
              <li><a href="#" data-link>Returns & Refunds</a></li>
              <li><a href="#" data-link>Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} Lumière Premium Tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `;
};
