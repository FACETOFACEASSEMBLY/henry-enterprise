import { cart } from "./cart.js";


export function generatePriceHTML() {
let subTotal;
let transactionFees;
let pricingHTML = '';
let amount;

if(cart.length === 0) {
        console.log('active');
        pricingHTML = `
            <p>Total</p>
    <span>₦0.00</span>
  </div>
        `
        console.log(pricingHTML);
        document.getElementById('js-pricing-summary').innerHTML = pricingHTML;
        
    } 

cart.forEach((cartItem) => {
    
    
    subTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    transactionFees = 100;
    subTotal = transactionFees + subTotal;
    
    
        pricingHTML =  `
        <p>Total</p>
    <span>${Number(subTotal).toLocaleString('en-NG', {
        style: 'currency',
        currency: 'NGN'
    })}</span>
  </div>
  
    `;

    document.getElementById('js-pricing-summary').innerHTML = pricingHTML;
    
    amount = Number(subTotal);
    function payWithPaystack() {
        const email = document.getElementById('email').value;
        const name = document.getElementById('name').value;
        const number = document.getElementById('number').value;
        const deliveryAddress = document.getElementById('delivery').value;

        if (!email || !name || !number || !deliveryAddress) {
            alert('Please completely fill up the Billing Details');
            return;
        }

        new PaystackPop().newTransaction({
            key: 'pk_live_f815dbee167ebaa4ebfcec8159fc879f62f62be7',
            email,
            amount: amount * 100,

            channels: ['card', 'ussd', 'qr', 'mobile_money'],

            metadata: {
                custom_fields: [{
                    display_name: 'Name of customer',
                    variable_name: 'Full Name',
                    value: name
                }, {
                    display_name: 'Email of Customer',
                    variable_name: 'User Email',
                    value: email
                }, {
                    display_name: 'Phone Number',
                    variable_name: 'User Phone Number',
                    value: number
                }, {
                    display_name: 'Delivery Address',
                    variable_name: 'Delivery Address',
                    value: deliveryAddress
                }, {
                    display_name: 'Cart Items',
                    variable_name: 'cart',
                    value: JSON.stringify(cart.map(i => i.name).join (', '))
                }]
            },
            onSuccess: (transaction) => {
                console.log('transaction was succesfull', transaction);
                alert('Your Transaction was complete');
            },
            onCancel: () => console.log('the transaction was cancelled'),
            onError: (err) => console.log('there was an error with this transaction', err), 
        })
    }
    const payButton = document.getElementById('payButton');
    payButton.addEventListener('click', () => {
    payWithPaystack();
});
});
}


generatePriceHTML();