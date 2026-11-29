export function searchProducts(products, query) {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery)
        return [...products];
    return products.filter((product) => product.name.toLowerCase().includes(normalizedQuery));
}
export function filterByCategory(products, category) {
    if (!category || category === 'all')
        return [...products];
    return products.filter((product) => product.category === category);
}
export function sortProductsByPrice(products, direction = 'asc') {
    const multiplier = direction === 'desc' ? -1 : 1;
    return [...products].sort((first, second) => (first.price - second.price) * multiplier);
}
//# sourceMappingURL=catalog.js.map