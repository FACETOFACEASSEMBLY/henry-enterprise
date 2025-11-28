import { addToCart } from "../checkout/cart.js";
import { productCateg } from "./productCateg.js";

function productPageGenerate() {
    const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

const product = productCateg.find(item => item.id === productId);
console.log(product);

document.getElementById('productGenerate-js').innerHTML = `
    <div class="product-container">

    
    <div class="product-image-box">
      <img src="${product.image}" alt="Product Image">
    </div>

    
    <div class="product-details">

      <h1 class="product-name">${product.name}</h1>

      <p class="product-price">${Number(product.price).toLocaleString('en-NG', {
        style: "currency",
        currency: 'NGN'
      })}</p>

      <p class="product-stock">In Stock: ${product.stock}</p>

      <p class="product-description">
        ${product.description}
      </p>

      <button class="add-cart-btn product-add-btn add-button-button"
      data-product-id = "${product.id}"
            data-product-name = "${product.name}"
            data-product-image = "${product.image}"
            data-product-stock = "${product.stock}"
            data-product-price = "${product.price}"
            data-product-quantity = "${product.quantity}"
            ${product.stock <= 0 ? "disabled" : ""}>
            ${product.stock <= 0 ? "Out of Stock" : "Add to Cart"}</button>

    </div>

  </div>


  
  <div class="similar-products-section">
    <h2>You May Also Like</h2>

    <div class="similar-grid">

    <a href="product.html?id=${product.relatedProductOne.id}">
      <div class="similar-card">
        <img src="${product.relatedProductOne.image}" alt="">
        <h3>${product.relatedProductOne.name}</h3>
        <p class="price">${Number(product.relatedProductOne.price).toLocaleString('en-NG', {
            style: 'currency',
            currency: 'NGN'
        })}</p>
      </div>
      </a>

      <a href="product.html?id=${product.relatedProductTwo.id}">
      <div class="similar-card">
        <img src="${product.relatedProductTwo.image}" alt="">
        <h3>${product.relatedProductTwo.name}</h3>
        <p class="price">${Number(product.relatedProductTwo.price).toLocaleString('en-NG', {
            style: 'currency',
            currency: 'NGN'
        })}</p>
      </div>
      </a>

      <a href="product.html?id=${product.relatedProductThree.id}">
      <div class="similar-card">
        <img src="${product.relatedProductThree.image}" alt="">
        <h3>${product.relatedProductThree.name}</h3>
        <p class="price">${Number(product.relatedProductThree.price).toLocaleString('en-NG', {
            style: 'currency',
            currency: 'NGN'
        })}</p>
      </div>
      </a>

    </div>
  </div>
`;
addToProductPage();
}

productPageGenerate();


function addToProductPage() {
    const buttonProduct = document.querySelectorAll('.add-button-button');

buttonProduct.forEach((button) => {
    button.addEventListener('click', () => {
        const productId = button.dataset.productId;
        const productName = button.dataset.productName;
        const productImage = button.dataset.productImage;
        const productPrice = button.dataset.productPrice;
        const productStock = button.dataset.productStock;
        const productQuantity = button.dataset.productQuantity;

        addToCart(productId, productName, productImage, productStock, productPrice, productQuantity);
        productPageGenerate();
    });
});

}



