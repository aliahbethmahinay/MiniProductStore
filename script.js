// ABout Time Watch Store - script.js
// Follow the learning objectives: const/let, array of objects, reusable functions,
// createCard(product), renderProducts(), addToCart(product), renderCart(), loops,
// DOM manipulation, template literals, if statements, addEventListener.

// PRODUCTS: single array of objects (8 products)
const products = [
  { name: 'Aurora Chrono', category: 'Men', price: 1800, image: 'images/w1.jpg' },
  { name: 'Luna Heritage', category: 'Women', price: 1450, image: 'images/w2.jpg' },
  { name: 'Atlas Diver', category: 'Men', price: 4200, image: 'images/w3.jpg' },
  { name: 'Mila Classic', category: 'Women', price: 5500, image: 'images/w4.jpg' },
  { name: 'Knight Lux', category: 'Men', price: 1550, image: 'images/w6.jpg' },
  { name: 'Adele Pearl', category: 'Women', price: 3800, image: 'images/w8.jpg' },
  { name: 'Regent Date', category: 'Men', price: 3500, image: 'images/w7.jpg' },
  { name: 'Ivy Shine', category: 'Women', price: 1300, image: 'images/w5.jpg' }
];

// CART: start empty
let cart = [];

// Helper: format price with Philippine Peso symbol
function formatPeso(amount){
  return `₱${amount.toFixed(2)}`;
}

// createCard(product): returns a DOM element for a product card
function createCard(product){
  const card = document.createElement('article');
  card.className = 'card';

  card.innerHTML = `
    <img src="${product.image}" alt="Image of ${product.name}">
    <div class="card-body">
      <h3 class="product-name">${product.name}</h3>
      <div class="meta">${product.category}</div>
      <div class="price-row">
        <div class="price">${formatPeso(product.price)}</div>
        <div class="product-actions">
          <button class="btn ghost buy-btn">Buy</button>
          <button class="btn primary add-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  `;

  const addBtn = card.querySelector('.add-btn');
  addBtn.addEventListener('click', function(){
    addToCart(product);
  });

  const buyBtn = card.querySelector('.buy-btn');
  buyBtn.addEventListener('click', function(){
    buyNow(product);
  });

  return card;
}

function buyNow(product){
  addToCart(product);
  const viewBtn = document.getElementById('view-cart');
  if(viewBtn){
    viewBtn.click();
  }
}

// renderProducts(): render all products dynamically
function renderProducts(){
  const list = document.getElementById('products-list');
  list.innerHTML = '';

  // Use forEach to iterate products and create cards
  products.forEach(function(prod){
    const card = createCard(prod);
    list.appendChild(card);
  });
}

// addToCart(product): push product to cart and update UI
function addToCart(product){
  // allow duplicates — push a shallow copy to the cart
  cart.push(Object.assign({}, product));
  renderCart();
}

// renderCart(): show cart items and total price
function renderCart(){
  const container = document.getElementById('cart-contents');
  const totalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout');
  const countBadge = document.getElementById('cart-count-badge');

  container.innerHTML = '';

  if(cart.length === 0){
    container.innerHTML = '<p>Your cart is empty.</p>';
    totalEl.textContent = formatPeso(0);
    checkoutBtn.disabled = true;
    if(countBadge) countBadge.textContent = '0';
    return;
  }

  // Group cart items by product name to show quantities
  const grouped = {};
  cart.forEach(function(item){
    if(grouped[item.name]){
      grouped[item.name].qty += 1;
    } else {
      grouped[item.name] = { product: item, qty: 1 };
    }
  });

  // Render grouped items using for..in (demonstrates another loop style)
  let total = 0;
  for(const key in grouped){
    if(Object.prototype.hasOwnProperty.call(grouped, key)){
      const entry = grouped[key];
      const item = entry.product;
      const qty = entry.qty;
      total += Number(item.price) * qty;

      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-info">
          <div class="cart-name">${item.name} <span class="qty">×${qty}</span></div>
          <div class="cart-meta">${item.category} • ${formatPeso(item.price)} each</div>
        </div>
        <button class="btn ghost remove-btn" data-name="${item.name}">Remove</button>
      `;
      container.appendChild(el);

      const removeBtn = el.querySelector('.remove-btn');
      if(removeBtn){
        removeBtn.addEventListener('click', function(){
          removeFromCart(item.name);
        });
      }
    }
  }

  totalEl.textContent = formatPeso(total);
  checkoutBtn.disabled = false;
  if(countBadge) countBadge.textContent = String(cart.length);
}

function removeFromCart(productName){
  for(let i = 0; i < cart.length; i++){
    if(cart[i].name === productName){
      cart.splice(i, 1);
      break;
    }
  }
  renderCart();
}

// Toggle cart panel open/closed
function setupCartToggle(){
  const viewBtn = document.getElementById('view-cart');
  const heroBtn = document.getElementById('hero-view-cart');
  const panel = document.getElementById('cart-panel');
  if(!viewBtn || !panel) return;
  // start collapsed
  panel.classList.add('collapsed');
  panel.setAttribute('aria-hidden', 'true');

  function togglePanel(){
    const isOpen = panel.classList.toggle('open');
    panel.classList.toggle('collapsed', !isOpen);
    panel.setAttribute('aria-hidden', String(!isOpen));
    viewBtn.textContent = isOpen ? 'Hide Cart' : 'View Cart';
  }

  viewBtn.addEventListener('click', function(e){
    e.stopPropagation();
    togglePanel();
  });

  if(heroBtn){
    heroBtn.addEventListener('click', function(){
      togglePanel();
    });
  }

  // also allow clicking the bar to open/close
  const bar = panel.querySelector('.cart-panel-bar');
  if(bar){
    bar.addEventListener('click', function(){
      togglePanel();
    });
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', function(){
  renderProducts();
  renderCart();
  setupCartToggle();
});
