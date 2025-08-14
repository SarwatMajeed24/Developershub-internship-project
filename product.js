// Function to convert rating number to star symbols
function starString(rating) {
    const fullStars = Math.round(rating);
    return '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
}

// Function to get a query parameter value from URL
function getParam(name) {
    const url = new URL(window.location.href);
    return url.searchParams.get(name);
}

// Main function to load product details
function loadProduct() {
    const id = parseInt(getParam('id'));
    const product = window.PRODUCTS.find(p => p.id === id);

    if (!product) {
        document.querySelector('main').innerHTML = '<p>Product not found.</p>';
        return;
    }

    // Set product details
    document.getElementById('prodTitle').textContent = product.title;
    document.getElementById('prodCategory').textContent = product.category;
    document.getElementById('prodRating').textContent = starString(product.rating);
    document.getElementById('prodPrice').textContent = '$' + product.price;
    document.getElementById('prodDesc').textContent =
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse facilisis turpis ut sapien feugiat.';
    document.getElementById('mainImg').src = product.img;

    // Generate product thumbnails
    const thumbs = document.getElementById('thumbs');
    for (let i = 0; i < 4; i++) {
        const thumb = document.createElement('img');
        thumb.src = product.img;
        thumb.onclick = () => {
            document.getElementById('mainImg').src = product.img;
        };
        thumbs.appendChild(thumb);
    }

    // Load related products
    const related = window.PRODUCTS.filter(
        p => p.category === product.category && p.id !== product.id
    );

    const container = document.getElementById('relatedContainer');
    related.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${p.img}" alt="${p.title}">
            <h4>${p.title}</h4>
            <p>$${p.price}</p>
            <button class="btn" onclick="location.href='product.html?id=${p.id}'">View</button>
        `;
        container.appendChild(card);
    });

    // Set footer year
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Add to cart button action
    const addCartBtn = document.getElementById('addCartBtn');
    if (addCartBtn) {
        addCartBtn.addEventListener('click', () => {
            alert('Added to cart (demo)');
        });
    }
}

// Run product loading function
loadProduct();
