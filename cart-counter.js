import { readCart } from './cart-storage.js';
export function getCartItemCount(cart) {
    return cart.reduce((total, item) => total + item.quantity, 0);
}
export function initializeCartCounter() {
    const counter = document.querySelector('[data-cart-count]');
    if (counter === null)
        throw new Error('Не найден элемент счетчика корзины.');
    const counterElement = counter;
    function renderCounter() {
        const count = getCartItemCount(readCart());
        counterElement.textContent = String(count);
        counterElement.hidden = count === 0;
        counterElement.setAttribute('aria-label', `Количество товаров в корзине: ${count}`);
    }
    renderCounter();
    window.addEventListener('storage', (event) => {
        if (event.key === null || event.key === 'team-store-cart')
            renderCounter();
    });
    window.addEventListener('team-store:cart-updated', renderCounter);
}
//# sourceMappingURL=cart-counter.js.map