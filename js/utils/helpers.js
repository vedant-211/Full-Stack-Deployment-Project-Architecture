// Currency Formatter
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

// Toast Notification System
export const showToast = (message, type = 'success') => {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.setAttribute('role', 'alert');
  
  const icon = type === 'success' ? '<i class="ph ph-check-circle"></i>' : '<i class="ph ph-warning-circle"></i>';
  toast.innerHTML = `${icon} <span>${message}</span>`;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
};

// UI Skeleton Loader generator for products
export const createLoadingSkeleton = (count = 4) => {
  return Array(count).fill(0).map(() => `
    <div class="product-card skeleton" style="border-color: transparent;">
      <div class="product-image-wrapper" style="background: var(--border-color); animation: pulse 1.5s infinite alternate;"></div>
      <div class="product-info">
        <div style="height: 15px; width: 40%; background: var(--border-color); margin-bottom: 10px; border-radius: 4px; animation: pulse 1.5s infinite alternate;"></div>
        <div style="height: 20px; width: 80%; background: var(--border-color); margin-bottom: 15px; border-radius: 4px; animation: pulse 1.5s infinite alternate;"></div>
        <div style="height: 25px; width: 30%; background: var(--border-color); margin-top: auto; border-radius: 4px; animation: pulse 1.5s infinite alternate;"></div>
      </div>
    </div>
  `).join('');
};

// Add keyframes for skeleton pulsing dynamically
if (!document.getElementById('skeleton-styles')) {
  const style = document.createElement('style');
  style.id = 'skeleton-styles';
  style.innerHTML = `
    @keyframes pulse {
      0% { opacity: 0.6; }
      100% { opacity: 1; }
    }
  `;
  document.head.appendChild(style);
}
