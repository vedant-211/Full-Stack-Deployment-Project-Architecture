import { showToast } from '../utils/helpers.js';

export const renderContact = (container) => {
  document.title = "Contact | Lumière";
  
  container.innerHTML = `
    <div class="page-header fade-in">
      <div class="container">
        <h1>Contact Us</h1>
        <p class="text-muted">We're here to help. Reach out to our premium support team.</p>
      </div>
    </div>
    
    <div class="container fade-in" style="animation-delay: 0.1s; margin-bottom: var(--space-3xl);">
      <div class="contact-layout">
        <div>
          <h2 style="margin-bottom: var(--space-sm);">Get in Touch</h2>
          <p class="text-secondary" style="margin-bottom: var(--space-lg);">Have questions about our products, an order, or need technical support? Fill out the form and our team will get back to you within 24 hours.</p>
          
          <div style="display: flex; gap: var(--space-md); margin-bottom: var(--space-md); align-items: center;">
            <i class="ph-fill ph-envelope-simple" style="font-size: 1.5rem; color: var(--accent-color);"></i>
            <span>support@lumiere.tech</span>
          </div>
          
          <div style="display: flex; gap: var(--space-md); align-items: center;">
            <i class="ph-fill ph-phone" style="font-size: 1.5rem; color: var(--accent-color);"></i>
            <span>+1 (800) 123-4567</span>
          </div>
        </div>
        
        <form class="contact-form" id="contact-form">
          <div class="form-group">
            <label class="form-label">Name</label>
            <input type="text" class="form-input" required placeholder="John Doe">
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" class="form-input" required placeholder="john@example.com">
          </div>
          <div class="form-group">
            <label class="form-label">Message</label>
            <textarea class="form-input" required placeholder="How can we help you?"></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Send Message</button>
        </form>
      </div>
    </div>
  `;

  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Message sent successfully! We will contact you soon.');
      form.reset();
    });
  }
};
