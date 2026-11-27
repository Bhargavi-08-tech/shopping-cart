
const products = [
    { id: 1, name: "Shoes", price: 1200 },
    { id: 2, name: "Watch", price: 800 },
    { id: 3, name: "Bag", price: 600 }
];

let cart = [];

function addToCart(id) {
    let item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        let product = products.find(p => p.id === id);
        cart.push({ ...product, quantity: 1 });
    }

    displayCart();
}

function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div>
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <button onclick="changeQty(${item.id}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQty(${item.id}, 1)">+</button>
                <button onclick="removeItem(${item.id})">
                    Remove
                </button>
            </div>
            <hr>
        `;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("cart-count").innerText = count;
}

function changeQty(id, amount) {
    let item = cart.find(p => p.id === id);

    if (item) {
        item.quantity += amount;

        if (item.quantity <= 0) {
            removeItem(id);
            return;
        }
    }

    displayCart();
}

function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    displayCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping! Total: ₹" +
        document.getElementById("total").innerText);

    cart = [];
    displayCart();
}
