export const api = {
  async getProducts() {
    try {
      const response = await fetch('/data/products.json');
      if (!response.ok) throw new Error('Failed to fetch products');
      return await response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },
  
  async getProductById(id) {
    const products = await this.getProducts();
    return products.find(p => p.id === id);
  },
  
  async getFeaturedProducts() {
    const products = await this.getProducts();
    return products.filter(p => p.featured);
  }
};
