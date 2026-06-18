export const renderAbout = (container) => {
  document.title = "About Us | Lumière";
  
  container.innerHTML = `
    <div class="page-header fade-in">
      <div class="container">
        <h1>Our Story</h1>
        <p class="text-muted">Designing the future, one gadget at a time.</p>
      </div>
    </div>
    
    <div class="container fade-in" style="animation-delay: 0.1s;">
      <div class="content-block">
        <p>Lumière was founded on a simple principle: technology should not only be powerful, but it should also be beautiful. We believe that the tools we use every day should inspire us and seamlessly integrate into our modern lifestyle.</p>
        <p>Our curated catalog features only the most premium, thoughtfully designed tech gadgets from around the world. We rigorously test every product to ensure it meets our high standards for performance, durability, and aesthetic excellence.</p>
        <p>Whether you're setting up the ultimate home office, upgrading your audio experience, or tracking your fitness goals, Lumière provides the premium gear you need to elevate your digital life.</p>
      </div>
    </div>
  `;
};
