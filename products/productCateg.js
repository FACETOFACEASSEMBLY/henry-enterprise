export let defaultProduct = [{
    id: '23htuodjgoru9830fjk3d03jd394d',
    name: 'Blue T-Shirts',
    image: 'product-images/keagan-henman-xPJYL0l5Ii8-unsplash.jpg',
    stock: 12,
    price: 12000,
    quantity: 1,
    description: 'This premium-quality T-shirt is made from soft cotton, designed for comfort and style. Perfect for casual outings and everyday wear.',
    relatedProductOne: {
        id: '23htuoppo9t04u9830fjk3d03jd394d',
        name: 'White Polo',
        image: 'product-images/anomaly-WWesmHEgXDs-unsplash.jpg',
        price: 19000
    },
    relatedProductTwo: {
        id: '23htudjnbvjd3934830fjk3d03jd394d',
        name: 'Comfort Coats',
        image: 'product-images/micheile-henderson-FpPcoOAk5PI-unsplash.jpg',
        price: 7000
    },
    relatedProductThree: {
        id: '23htukfkfksspe909103jd394d',
        name: 'Green Wears',
        image: 'product-images/keagan-henman-xPJYL0l5Ii8-unsplash.jpg',
        price: 13500
    }
}, {
    id: '23htuoppo9t04u9830fjk3d03jd394d',
    name: 'White Polo',
    image: 'product-images/anomaly-WWesmHEgXDs-unsplash.jpg',
    stock: 8,
    price: 19000,
    quantity: 1,
    description: 'This premium-quality T-shirt is made from soft cotton, designed for comfort and style. Perfect for casual outings and everyday wear.',
    relatedProductOne: {
        id: '23htuoppo9t04u9830fjk3d03jd394d',
        name: 'White Polo',
        image: 'product-images/anomaly-WWesmHEgXDs-unsplash.jpg',
        price: 19000
    },
    relatedProductTwo: {
        id: '23htudjnbvjd3934830fjk3d03jd394d',
        name: 'Comfort Coats',
        image: 'product-images/micheile-henderson-FpPcoOAk5PI-unsplash.jpg',
        price: 7000
    },
    relatedProductThree: {
        id: '23htukfkfksspe909103jd394d',
        name: 'Green Wears',
        image: 'product-images/keagan-henman-xPJYL0l5Ii8-unsplash.jpg',
        price: 13500
    }
}, {
    id: '23htudjnbvjd3934830fjk3d03jd394d',
    name: 'Comfort Coats',
    image: 'product-images/micheile-henderson-FpPcoOAk5PI-unsplash.jpg',
    stock: 3,
    price: 7000,
    quantity: 1, 
    description: 'This premium-quality T-shirt is made from soft cotton, designed for comfort and style. Perfect for casual outings and everyday wear.',
    relatedProductOne: {
        id: '23htuoppo9t04u9830fjk3d03jd394d',
        name: 'White Polo',
        image: 'product-images/anomaly-WWesmHEgXDs-unsplash.jpg',
        price: 19000
    },
    relatedProductTwo: {
        id: '23htudjnbvjd3934830fjk3d03jd394d',
        name: 'Comfort Coats',
        image: 'product-images/micheile-henderson-FpPcoOAk5PI-unsplash.jpg',
        price: 7000
    },
    relatedProductThree: {
        id: '23htukfkfksspe909103jd394d',
        name: 'Green Wears',
        image: 'product-images/keagan-henman-xPJYL0l5Ii8-unsplash.jpg',
        price: 13500
    }
}, {
    id: '23htukfkfksspe909103jd394d',
    name: 'Green Wears',
    image: 'product-images/keagan-henman-xPJYL0l5Ii8-unsplash.jpg',
    stock: 21,
    price: 13500,
    quantity: 1, 
    description: 'This premium-quality T-shirt is made from soft cotton, designed for comfort and style. Perfect for casual outings and everyday wear.',
    relatedProductOne: {
        id: '23htuoppo9t04u9830fjk3d03jd394d',
        name: 'White Polo',
        image: 'product-images/anomaly-WWesmHEgXDs-unsplash.jpg',
        price: 19000
    },
    relatedProductTwo: {
        id: '23htudjnbvjd3934830fjk3d03jd394d',
        name: 'Comfort Coats',
        image: 'product-images/micheile-henderson-FpPcoOAk5PI-unsplash.jpg',
        price: 7000
    },
    relatedProductThree: {
        id: '23htukfkfksspe909103jd394d',
        name: 'Green Wears',
        image: 'product-images/keagan-henman-xPJYL0l5Ii8-unsplash.jpg',
        price: 13500
    }
}]


//this is to load saved products or fall back to default
export let productCateg = JSON.parse(localStorage.getItem('product')) || defaultProduct;

export function saveToStorageForProducts() {
    localStorage.setItem('product', JSON.stringify(productCateg));
}

