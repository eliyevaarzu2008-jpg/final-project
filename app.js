
const menuOpen = document.querySelector('#menu-open');
const menuClose = document.querySelector('#menu-close');

menuOpen.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});

menuClose.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
});

const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach(button => {
    button.addEventListener("click", () => {

        button.classList.toggle("active");

        const icon = button.querySelector("i");

        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");

        showFavorites();
    });
});

const cartBtn = document.querySelector("#cart-btn");
const cartBox = document.querySelector("#cart-box");
const cartClose = document.querySelector("#cart-close");



cartBtn.addEventListener("click", () => {
    cartBox.style.display = "block";
    favoritesBox.style.display = "none";
});

cartClose.addEventListener("click", () => {
    cartBox.style.display = "none";
});

let cart = [];

const addButtons = document.querySelectorAll(".add-cart");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const total = document.querySelector("#total");

addButtons.forEach(button => {
    button.addEventListener("click", () => {

        let name = button.dataset.name;
        let price = Number(button.dataset.price);

        let product = cart.find(item => item.name === name);

        if (product) {
            product.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        showCart();
    });
});

function showCart() {
    cartItems.innerHTML = "";

    let sum = 0;
    let count = 0;

    cart.forEach((item, index) => {

        cartItems.innerHTML += `
            <div class="cart-item">
                <p>${item.name}</p>
                <p>${item.price.toFixed(2)} AZN</p>

                <button onclick="decrease(${index})">-</button>

                <span>${item.quantity}</span>

                <button onclick="increase(${index})">+</button>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;

        sum += item.price * item.quantity;
        count += item.quantity;
    });

    total.textContent = sum.toFixed(2);
    cartCount.textContent = count;
}
    
function removeItem(index) {
    cart.splice(index, 1);
    showCart();
}

function increase(index) {
    cart[index].quantity++;
    showCart();
}
function decrease(index) {
    cart[index].quantity--;

    if (cart[index].quantity === 0) {
        cart.splice(index, 1);
    }

    showCart();
}

const favoritesOpen = document.querySelector("#favorites-open");
const favoritesBox = document.querySelector("#favorites-box");
const favoritesClose = document.querySelector("#favorites-close");

favoritesOpen.addEventListener("click", () => {
    favoritesBox.style.display = "block";
    cartBox.style.display = "none";
});

favoritesClose.addEventListener("click", () => {
    favoritesBox.style.display = "none";
});

const favoritesItems = document.querySelector("#favorites-items");

function showFavorites() {

    favoritesItems.innerHTML = "";

    favoriteButtons.forEach((button, index) => {

        if (button.classList.contains("active")) {

            let product = button.closest(".menu-item");
            let name = product.querySelector(".name").textContent;
            let price = product.querySelector(".price").textContent;

            favoritesItems.innerHTML += `
                <div class="favorite-item">
                    <p>${name}</p>
                    <p>${price}</p>
                    <button onclick="removeFavorite(${index})">
                        Remove
                    </button>
                </div>
            `;
        }
    });
}
function removeFavorite(index) {
    favoriteButtons[index].click();
}