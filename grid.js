const PAGE_SIZE_GRID = 8;

function formatPrice(p) {
  return "$" + p.toFixed(2);
}

function starString(r) {
  const f = Math.round(r);
  return "★".repeat(f) + "☆".repeat(5 - f);
}

function applyGridFilters() {
  const cat = document.getElementById("gCategory").value;
  const min = parseFloat(document.getElementById("gMin").value) || 0;
  const max = parseFloat(document.getElementById("gMax").value) || Infinity;
  const q = document.getElementById("gSearch").value.trim().toLowerCase();
  const sort = document.getElementById("gSort").value;

  let arr = window.PRODUCTS.filter(
    (p) =>
      (cat === "all" || p.category === cat) &&
      p.price >= min &&
      p.price <= max &&
      p.title.toLowerCase().includes(q)
  );

  switch (sort) {
    case "price-asc":
      arr.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      arr.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      arr.sort((a, b) => b.rating - a.rating);
      break;
    case "name-asc":
      arr.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }

  return arr;
}

function paginate(arr, page, size) {
  return arr.slice((page - 1) * size, page * size);
}

function renderGrid(page = 1) {
  const data = applyGridFilters();
  const total = data.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE_GRID));

  if (page > pages) page = pages;

  const slice = paginate(data, page, PAGE_SIZE_GRID);
  const grid = document.getElementById("gridContainer");

  grid.innerHTML = "";

  slice.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="thumb">
        <img src="${p.img}" alt="${p.title}" />
      </div>
      <h4>${p.title}</h4>
      <div class="stars">${starString(p.rating)}</div>
      <div class="price">${formatPrice(p.price)}</div>
      <div style="display:flex; gap:8px">
        <button class="btn" onclick="location.href='product.html?id=${p.id}'">Details</button>
        <button class="btn primary">Add to cart</button>
      </div>
    `;
    grid.appendChild(card);
  });

  document.getElementById(
    "gridSummary"
  ).textContent = `${total} results • Page ${page} of ${pages}`;

  const pager = document.getElementById("gridPager");
  pager.innerHTML = "";

  for (let i = 1; i <= pages; i++) {
    const b = document.createElement("button");
    b.className = "page-btn" + (i === page ? " active" : "");
    b.textContent = i;
    b.addEventListener("click", () => renderGrid(i));
    pager.appendChild(b);
  }
}

document.getElementById("gApply").addEventListener("click", () => renderGrid(1));

document.getElementById("gReset").addEventListener("click", () => {
  document.getElementById("gCategory").value = "all";
  document.getElementById("gMin").value = "";
  document.getElementById("gMax").value = "";
  document.getElementById("gSearch").value = "";
  document.getElementById("gSort").value = "relevance";
  renderGrid(1);
});

renderGrid(1);
