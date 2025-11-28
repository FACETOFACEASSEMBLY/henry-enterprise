import { addToCart } from "../checkout/cart.js";
import { productCateg } from "./productCateg.js";
import { generateCartCountHTML } from "../checkout/cartCount.js";

export function generateProductHTML() {
    let productCategHTML = '';

productCateg.forEach((item) => {
    const id = item.id;
    const name = item.name;
    const image = item.image;
    const stock = item.stock;
    const price = item.price;
    const quantity = item.quantity;
     

    productCategHTML += `
        <div class="product-card" data-animate>
            <a href="product.html?id=${id}">
            <img src="${image}" alt="">
            <h3>${name}</h3>
            <p class="price">${Number(price).toLocaleString('en-NG',{
                style: 'currency',
                currency: 'NGN'
            })}</p>
            <p class="stock">In stock: ${stock}</p>
            </a> 
            <button  class="add-cart-btn add-to-button-js"
            data-product-id = "${id}"
            data-product-name = "${name}"
            data-product-image = "${image}"
            data-product-stock = "${stock}"
            data-product-price = "${price}"
            data-product-quantity = "${quantity}"
            ${stock <= 0 ? "disabled" : ""}>
            ${stock <= 0 ? "Out of Stock" : "Add to Cart"}</button>
        </div>
    `;
      
    document.getElementById('product-js').innerHTML = productCategHTML;
}
);
    addToCartFunc();
}
generateProductHTML();
function addToCartFunc() {
    const addButton = document.querySelectorAll('.add-to-button-js');

addButton.forEach((button) => {
    button.addEventListener('click', () => {
        const productId = button.dataset.productId;
        const productName = button.dataset.productName;
        const productImage = button.dataset.productImage;
        const productPrice = button.dataset.productPrice;
        const productStock = button.dataset.productStock;
        const productQuantity = button.dataset.productQuantity;
        
        addToCart(productId, productName, productImage, productStock, productPrice, productQuantity);
        generateCartCountHTML();
        generateProductHTML();
    });
});
}




