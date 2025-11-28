import { productCateg, saveToStorageForProducts, defaultProduct } from "../products/productCateg.js";

export let cart = JSON.parse(localStorage.getItem('cartSave'))
||


[];

//THIS IS TO ADD A PRODUCT TO THE CART
export function addToCart(productId, productName, productImage, productStock, productPrice, productQuantity) {
    let matchingItem;

    cart.forEach((cartItem) => {
        if (cartItem.id === productId) {
            matchingItem = cartItem;
        }
    });
    
    if(matchingItem) {
        matchingItem.quantity += 1;
        matchingItem.stock -= 1;
    }   else {
        cart.push({
                id: productId,
                name: productName,
                image: productImage,
                stock: Number(productStock - 1),
                price: Number(productPrice),
                quantity: Number(productQuantity)
            });
    }
    console.log('successfully added');
    console.log(cart);
    
    productCateg.forEach((product) => {
        if(product.id === productId) {
            product.stock -= 1;
        }
        
    });
    saveToStorageForProducts();
    saveToStorage();
}
//THIS IS TO REMOVE A PRODUCT FROM THE CART
export function removeFromCart(productId) {
    
    cart = cart.filter((cartItem) => cartItem.id !== productId);
    const original = defaultProduct.find(item => item.id === productId);
    const product = productCateg.find(item => item.id === productId);

    if (original && product) {
        product.stock = original.stock
    }
    saveToStorage();
    saveToStorageForProducts();
}
//THIS IS TO SAVE AN ITEM RELATING TO THE CART TO THE LOCAL STORAGE
function saveToStorage() {
    localStorage.setItem('cartSave',JSON.stringify(cart));
}

