// Sample product data
const products = [
  { id: 1, title: "Soft Wool Throw Blanket", price: 49.99, image: "https://images.unsplash.com/photo-1602524810533-0a7a3a3a7a3a?auto=format&fit=crop&w=400&q=80" },
  { id: 2, title: "Ceramic Coffee Mug", price: 15.5, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80" },
  { id: 3, title: "Handwoven Basket", price: 32.0, image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" },
  { id: 4, title: "Scented Soy Candle", price: 22.75, image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80" },
  { id: 5, title: "Rustic Wooden Tray", price: 40.0, image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=400&q=80" },
  { id: 6, title: "Linen Cushion Cover", price: 18.99, image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80" },
];

const productsGrid = document.getElementById('products-grid');

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-image">
      <img src="${product.image}" alt="${product.title}" loading="lazy" />
    </div>
    <div class="product-info">
      <h3 class="product-title">${product.title}</h3>
      <div class="product-price">${formatPrice(product.price)}</div>
      <button class="btn-add-cart">Add to Cart</button>
    </div>
  `;
  card.querySelector('.btn-add-cart').addEventListener('click', () => {
    alert(`Added "${product.title}" to your cart.`);
  });
  return card;
}

products.forEach(product => {
  productsGrid.appendChild(createProductCard(product));
});
// لما يضغط المستخدم على زر Shop Now
document.getElementById("shopBtn").addEventListener("click", function() {
  alert("Thanks for visiting CozyNest! 🎉");
});
