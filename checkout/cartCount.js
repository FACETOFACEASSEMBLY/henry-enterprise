import { cart } from "./cart.js";
import { generateProductHTML } from "../products/products.js";
export function generateCartCountHTML() {
    let cartCountHTML = '';

cart.forEach((cartItem) => {
    const numberOfItemsInCart = cart.length;

    cartCountHTML += `
        <a href="checkout.html" class="cart-link">
    <img src="cart-image.png" alt="Cart" class="cart-icon">

    
    <span class="cart-count">${numberOfItemsInCart}</span>

  </a>
    `;
    
    document.getElementById('js-cart-counting').innerHTML = cartCountHTML;
    
});
}
generateCartCountHTML();
