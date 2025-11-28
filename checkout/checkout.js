 import { addToCart, cart, removeFromCart } from "./cart.js";
 import { generatePriceHTML } from "./pricing.js";
 export function generateCheckoutHTML() {
  let cartGenerateHTML = '';

 cart.forEach((item) => {
    const id = item.id;
    const name = item.name;
    const price = item.price;
    const quantity = item.quantity;
    const image = item.image;
    const stock = item.stock;

    cartGenerateHTML += `
        <div class="summary-item js-container-item">
          <p>${name}</p>
          <span>${Number(price).toLocaleString('en-NG',{
                style: 'currency',
                currency: 'NGN'
            })}</span>
            <div class="cart-controls">
        
        <span class="qty-display">${quantity}</span>
        <button class="qty-btn increase add-to-button-checkout-js"
        data-product-id = "${id}"
            data-product-name = "${name}"
            data-product-image = "${image}"
            data-product-stock = "${stock}"
            data-product-price = "${price}"
            data-product-quantity = "${quantity}">+</button>

        <button class="remove-btn remove-button-js"
        data-product-id = "${id}">Remove</button>
      </div>
        </div>
    `;

    document.getElementById('cart-js').innerHTML = cartGenerateHTML;

    attacchCheckoutListeners();
    attachDeleteListeners();
    generatePriceHTML();
 });
 }
 generateCheckoutHTML();
 //this is to add a product to pre-existing product, hence increasing the quantity
 function attacchCheckoutListeners() {
  const addProductQuantity = document.querySelectorAll('.add-to-button-checkout-js');

 addProductQuantity.forEach((button) => {
    button.addEventListener('click',() => {
        const productId = button.dataset.productId;
        const productName = button.dataset.productName;
        const productImage = button.dataset.productImage;
        const productPrice = button.dataset.productPrice;
        const productStock = button.dataset.productStock;
        const productQuantity = button.dataset.productQuantity;

        addToCart(productId, productName, productImage, productStock, productPrice, productQuantity);
        generateCheckoutHTML();
        
    });
 });
 }
 //this is to remove a product from the checkout page
 function attachDeleteListeners() {
    const removeButton = document.querySelectorAll('.remove-button-js');

 removeButton.forEach((button) => {
    button.addEventListener('click', () => {
        const productId = button.dataset.productId;
        removeFromCart(productId);
        const container = document.querySelector('.js-container-item');
        container.remove();
        generateCheckoutHTML();
        generatePriceHTML();
    });
 });
 }
 
 