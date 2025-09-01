let cart = [];

document.addEventListener("DOMContentLoaded", () => {
  fetch("data/products.json")
    .then(res => res.json())
    .then(data => {
      displayProducts(data);

      // Filter functionality
      document.getElementById("category-filter").addEventListener("change", function () {
        const filtered = this.value === "all" ? data : data.filter(p => p.category === this.value);
        displayProducts(filtered);
      });
    });

  document.getElementById("cart-icon").addEventListener("click", () => {
    document.getElementById("cart").style.display = "block";
  });

  document.getElementById("checkout-btn").addEventListener("click", () => {
    alert("Mock payment successful!");
    cart = [];
    updateCart();
    document.getElementById("cart").style.display = "none";
  });
});

function displayProducts(products) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" width="100%" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

function addToCart(id, name, price) {
  cart.push({ id, name, price });
  updateCart();
}

function updateCart() {
  const cartContainer = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  cartContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    const div = document.createElement("div");
    div.innerHTML = `${item.name} - ₹${item.price}`;
    cartContainer.appendChild(div);
    total += item.price;
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = total;
}
