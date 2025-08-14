// Set current year in element with ID "year"
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Navigation toggle functionality
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
}

// Recommended product list on index
const PRODUCTS_SAMPLE = [
  {
    id: 1,
    title: "iPhone 15",
    price: 929,
    img: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?q=80&w=800&auto=format&fit=crop",
    rating: 4.8
  },
  {
    id: 2,
    title: "Android Phone",
    price: 599,
    img: "https://images.unsplash.com/photo-1510554310709-d9cbf09933a1?q=80&w=800&auto=format&fit=crop",
    rating: 4.5
  },
  {
    id: 3,
    title: "Mirrorless Camera",
    price: 899,
    img: "https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=800&auto=format&fit=crop",
    rating: 4.7
  },
  {
    id: 4,
    title: "Gaming Laptop",
    price: 1299,
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop",
    rating: 4.6
  },
  {
    id: 5,
    title: "Wireless Headphones",
    price: 149,
    img: "https://images.unsplash.com/photo-1518444828152-7f7f81c69c5b?q=80&w=800&auto=format&fit=crop",
    rating: 4.4
  },
  {
    id: 6,
    title: "Smart Watch",
    price: 199,
    img: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=800&auto=format&fit=crop",
    rating: 4.2
  }
];

// Render recommended products
const recommendedContainer = document.getElementById("recommended");

if (recommendedContainer) {
  PRODUCTS_SAMPLE.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <div class="thumb">
        <img src="${product.img}" alt="${product.title}" />
      </div>
      <h4>${product.title}</h4>
      <div class="price">$${product.price}</div>
      <div style="display: flex; gap: 8px">
        <button class="btn" onclick="location.href='product.html?id=${product.id}'">Details</button>
        <button class="btn primary">Add to cart</button>
      </div>
    `;

    recommendedContainer.appendChild(card);
  });
}
