export const ProductCard = (product) => {
    return `
        <div class="product-card">
            <div class="product-img-wrapper">
                <img class="product-img" src="${product.image}" alt="${product.title}">
            </div>
            <h3 class="product-title" title="${product.title}">${product.title}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">$${product.price}</span>
                <button class="product-btn">Сатып алуу</button>
            </div>
        </div>
    `;
};