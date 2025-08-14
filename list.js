const PAGE_SIZE_LIST = 6;

function formatPrice(price) {
    return '$' + price.toFixed(2);
}

function starString(rating) {
    const fullStars = Math.round(rating);
    return '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
}

function applyListFilters() {
    const category = document.getElementById('fCategory').value;
    const min = parseFloat(document.getElementById('fMin').value) || 0;
    const max = parseFloat(document.getElementById('fMax').value) || Infinity;
    const query = document.getElementById('fSearch').value.trim().toLowerCase();
    const sort = document.getElementById('fSort').value;

    let filteredProducts = window.PRODUCTS.filter(product =>
        (category === 'all' || product.category === category) &&
        product.price >= min &&
        product.price <= max &&
        product.title.toLowerCase().includes(query)
    );

    switch (sort) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating-desc':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name-asc':
            filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
            break;
    }

    return filteredProducts;
}

function paginate(arr, page, size) {
    return arr.slice((page - 1) * size, page * size);
}

function renderList(page = 1) {
    const data = applyListFilters();
    const total = data.length;
    const pages = Math.max(1, Math.ceil(total / PAGE_SIZE_LIST));

    if (page > pages) page = pages;

    const slice = paginate(data, page, PAGE_SIZE_LIST);
    const ul = document.getElementById('listContainer');
    ul.innerHTML = '';

    slice.forEach(product => {
        const li = document.createElement('li');
        li.className = 'item';

        li.innerHTML = `
            <div class="thumb">
                <img src="${product.img}" alt="${product.title}" />
            </div>
            <div>
                <h4>${product.title}</h4>
                <div class="meta">
                    ${product.category} • <span class="stars">${starString(product.rating)}</span>
                </div>
                <div class="price">${formatPrice(product.price)}</div>
            </div>
            <div class="actions">
                <button class="btn" onclick="location.href='product.html?id=${product.id}'">Details</button>
                <button class="btn primary">Add to cart</button>
            </div>
        `;

        ul.appendChild(li);
    });

    document.getElementById('listSummary').textContent = `${total} results • Page ${page} of ${pages}`;

    const pager = document.getElementById('listPager');
    pager.innerHTML = '';

    for (let i = 1; i <= pages; i++) {
        const button = document.createElement('button');
        button.className = 'page-btn' + (i === page ? ' active' : '');
        button.textContent = i;

        button.addEventListener('click', () => renderList(i));
        pager.appendChild(button);
    }
}

document.getElementById('applyFilters').addEventListener('click', () => renderList(1));

document.getElementById('resetFilters').addEventListener('click', () => {
    document.getElementById('fCategory').value = 'all';
    document.getElementById('fMin').value = '';
    document.getElementById('fMax').value = '';
    document.getElementById('fSearch').value = '';
    document.getElementById('fSort').value = 'relevance';
    renderList(1);
});

renderList(1);
