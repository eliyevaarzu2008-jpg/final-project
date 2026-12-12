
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
        showNotification(name);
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

    if(cart.length === 0){
    discountRate = 0;
    couponInput.value = "";
    couponMessage.textContent = "";
}

let discountAmount = sum * discountRate;

subtotal.textContent = sum.toFixed(2);

discountText.textContent = discountAmount.toFixed(2);

total.textContent = (sum - discountAmount).toFixed(2);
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

function showFavorites(){
    favoritesItems.innerHTML = "";

    favoriteButtons.forEach((button, index) => {
        if(button.classList.contains("active")){

            let product = button.closest(".menu-item");
            let name = product.querySelector(".name").textContent;
            let price = product.querySelector(".price").textContent;
            let image = product.querySelector(".menu-image").src;

            favoritesItems.innerHTML += `
                <div class="favorite-item">
                    <img src="${image}" alt="${name}">

                    <div class="favorite-details">
                        <p>${name}</p>
                        <p>${price}</p>
                        <button onclick="removeFavorite(${index})">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        }
    });
}
function removeFavorite(index) {
    favoriteButtons[index].click();
}

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxClose = document.querySelector("#lightbox-close");
const prevImage = document.querySelector("#prev-image");
const nextImage = document.querySelector("#next-image");

let currentImage = 0;

galleryImages.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentImage = index;
        lightboxImage.src = img.src;
        lightbox.style.display = "flex";
    });
});

lightboxClose.addEventListener("click", () => {
    lightbox.style.display = "none";
});

nextImage.addEventListener("click", () => {
    currentImage++;

    if(currentImage >= galleryImages.length){
        currentImage = 0;
    }

    lightboxImage.src = galleryImages[currentImage].src;
});

prevImage.addEventListener("click", () => {
    currentImage--;

    if(currentImage < 0){
        currentImage = galleryImages.length - 1;
    }

    lightboxImage.src = galleryImages[currentImage].src;
});

document.addEventListener("keydown", (event) => {
    if(event.key === "Escape"){
        lightbox.style.display = "none";
    }
});

lightbox.addEventListener("click", (event) => {
    if(event.target === lightbox){
        lightbox.style.display = "none";
    }
});

const searchInput = document.querySelector("#search-input");
const menuProducts = document.querySelectorAll(".menu-item");
const noResult = document.querySelector("#no-result");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "all";

function filterProducts(){

    let searchText = searchInput.value.toLowerCase().trim();
    let found = false;

    menuProducts.forEach(product => {

        let name = product.querySelector(".name").textContent.toLowerCase();
        let category = product.dataset.category;

        if(name.includes(searchText) &&
           (selectedCategory === "all" || selectedCategory === category)){

            product.style.display = "";
            found = true;

        }else{
            product.style.display = "none";
        }
    });

    if(found){
        noResult.style.display = "none";
    }else{
        noResult.style.display = "block";
    }
}

searchInput.addEventListener("input", filterProducts);

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterProducts();
    });
});

const ingredientsButtons = document.querySelectorAll(".ingredients-btn");

ingredientsButtons.forEach(button => {

    button.addEventListener("click", () => {

        let product = button.closest(".menu-item");
        let ingredients = product.querySelector(".ingredients");

        ingredients.classList.toggle("active");

    });

});

const sortPrice = document.querySelector("#sort-price");
const menuList = document.querySelector(".menu-list");

sortPrice.addEventListener("change", () => {

    let products = Array.from(menuProducts);

    if(sortPrice.value === "low"){

        products.sort((a, b) => {
            return getPrice(a) - getPrice(b);
        });

    }else if(sortPrice.value === "high"){

        products.sort((a, b) => {
            return getPrice(b) - getPrice(a);
        });

    }

    products.forEach(product => {
        menuList.appendChild(product);
    });

});

function getPrice(product){
    return Number(product.querySelector(".add-cart").dataset.price);
}

const clearCart = document.querySelector("#clear-cart");

clearCart.addEventListener("click", () => {

    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    if(confirm("Are you sure you want to clear your cart?")){
        cart = [];
        showCart();
    }

});

const checkoutBtn = document.querySelector("#checkout-btn");
const checkoutBox = document.querySelector("#checkout-box");
const checkoutClose = document.querySelector("#checkout-close");
const checkoutForm = document.querySelector("#checkout-form");
const checkoutTotal = document.querySelector("#checkout-total");

checkoutBtn.addEventListener("click", () => {

    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    checkoutTotal.textContent = total.textContent;

    cartBox.style.display = "none";
    checkoutBox.style.display = "block";

});

checkoutClose.addEventListener("click", () => {

    checkoutBox.style.display = "none";
    cartBox.style.display = "block";

});

checkoutForm.addEventListener("submit", (event) => {

    event.preventDefault();

    let name = document.querySelector("#customer-name").value;

    alert("Thank you, " + name + "! Your demo order is complete.");

    cart = [];
    showCart();

    checkoutForm.reset();
    checkoutBox.style.display = "none";

});

const couponInput = document.querySelector("#coupon-input");
const applyCoupon = document.querySelector("#apply-coupon");
const couponMessage = document.querySelector("#coupon-message");
const subtotal = document.querySelector("#subtotal");
const discountText = document.querySelector("#discount");

let discountRate = 0;

applyCoupon.addEventListener("click", () => {

    let code = couponInput.value.toUpperCase().trim();

    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    if(code === "COFFEE10"){

        discountRate = 0.10;
        couponMessage.textContent = "10% discount applied!";
        couponMessage.style.color = "green";

    }else{

        discountRate = 0;
        couponMessage.textContent = "Invalid coupon code!";
        couponMessage.style.color = "red";

    }

    showCart();

});

const reservationForm = document.querySelector("#reservation-form");
const reservationDate = document.querySelector("#reservation-date");
const reservationMessage = document.querySelector("#reservation-message");

let today = new Date();

let year = today.getFullYear();
let month = String(today.getMonth() + 1).padStart(2, "0");
let day = String(today.getDate()).padStart(2, "0");

reservationDate.min = year + "-" + month + "-" + day;

reservationForm.addEventListener("submit", (event) => {

    event.preventDefault();

    let name = document.querySelector("#reservation-name").value;
    let date = reservationDate.value;
    let time = document.querySelector("#reservation-time").value;
    let guests = document.querySelector("#reservation-guests").value;

    let selectedDate = new Date(date + "T" + time);

    if(selectedDate <= new Date()){

        reservationMessage.textContent = "Please select a future date and time.";
        reservationMessage.style.color = "red";
        return;

    }

    reservationMessage.textContent =
        "Thank you, " + name +
        "! Demo reservation: " + date +
        " at " + time +
        " for " + guests + " guest(s).";

    reservationMessage.style.color = "green";

    reservationForm.reset();

});

const openingStatus = document.querySelector("#opening-status");
const openingMessage = document.querySelector("#opening-message");

function checkOpeningHours(){

    let hour = Number(new Date().toLocaleString("en-GB", {
        timeZone: "Asia/Baku",
        hour: "2-digit",
        hourCycle: "h23"
    }));


    if(hour >= 8 && hour < 21){

        openingStatus.textContent = "● Open Now";
        openingStatus.className = "open-status";

        openingMessage.textContent = "We are waiting for you!";

    }else{

        openingStatus.textContent = "● Closed Now";
        openingStatus.className = "closed-status";

        openingMessage.textContent = "See you at 08:00!";

    }

}

checkOpeningHours();

setInterval(checkOpeningHours, 60000);

const notification = document.querySelector("#notification");

let notificationTimer;

function showNotification(name){
    notification.textContent = name + " added to cart!";
    notification.style.display = "block";

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(() => {
        notification.style.display = "none";
    }, 2000);
}

const navLinks = document.querySelectorAll(".first-menu .link");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        document.body.classList.remove("show-mobile-menu");
    });
});