/* =====================================================
   KS GADGETS
   Main JavaScript
===================================================== */


/* ================= PRODUCT DATA ================= */

const products = [

    {
        id: 1,
        name: "Remote Control Racing Car",
        category: "Toys",
        price: 1299,
        oldPrice: 1999,
        discount: 35,
        rating: 4.7,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=700&q=80",
        description: "High-speed remote control racing car with powerful motors and stylish design."
    },

    {
        id: 2,
        name: "Wireless Bluetooth Headphones",
        category: "Accessories",
        price: 1499,
        oldPrice: 2499,
        discount: 40,
        rating: 4.6,
        reviews: 342,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
        description: "Comfortable wireless headphones with rich sound and long battery life."
    },

    {
        id: 3,
        name: "Smart Watch Pro",
        category: "Electronics",
        price: 2199,
        oldPrice: 3999,
        discount: 45,
        rating: 4.8,
        reviews: 514,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
        description: "Modern smartwatch with fitness tracking, notifications and health features."
    },

    {
        id: 4,
        name: "Gaming Wireless Controller",
        category: "Gaming",
        price: 1799,
        oldPrice: 2999,
        discount: 40,
        rating: 4.7,
        reviews: 219,
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=700&q=80",
        description: "Ergonomic wireless gaming controller designed for smooth gameplay."
    },

    {
        id: 5,
        name: "Mini Portable Speaker",
        category: "Electronics",
        price: 899,
        oldPrice: 1499,
        discount: 40,
        rating: 4.5,
        reviews: 183,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80",
        description: "Compact Bluetooth speaker with powerful audio and portable design."
    },

    {
        id: 6,
        name: "RGB Gaming Mouse",
        category: "Gaming",
        price: 799,
        oldPrice: 1299,
        discount: 38,
        rating: 4.6,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=80",
        description: "Precision gaming mouse with RGB lighting and responsive controls."
    },

    {
        id: 7,
        name: "Smart LED Desk Lamp",
        category: "Smart Home",
        price: 699,
        oldPrice: 1199,
        discount: 42,
        rating: 4.4,
        reviews: 95,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
        description: "Adjustable LED desk lamp perfect for study, work and gaming setups."
    },

    {
        id: 8,
        name: "Fast Charging Power Bank",
        category: "Accessories",
        price: 1099,
        oldPrice: 1799,
        discount: 39,
        rating: 4.7,
        reviews: 287,
        image: "https://images.unsplash.com/photo-1609592424872-1f0d0b4b1a6d?auto=format&fit=crop&w=700&q=80",
        description: "High-capacity power bank with fast charging support."
    },

    {
        id: 9,
        name: "Wireless Earbuds",
        category: "Accessories",
        price: 1199,
        oldPrice: 1999,
        discount: 40,
        rating: 4.6,
        reviews: 421,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=80",
        description: "Compact true wireless earbuds with clear audio and charging case."
    },

    {
        id: 10,
        name: "Smart Home Security Camera",
        category: "Smart Home",
        price: 1899,
        oldPrice: 2999,
        discount: 37,
        rating: 4.5,
        reviews: 118,
        image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=80",
        description: "Smart security camera for monitoring your home remotely."
    },

    {
        id: 11,
        name: "Mechanical Gaming Keyboard",
        category: "Gaming",
        price: 2299,
        oldPrice: 3499,
        discount: 34,
        rating: 4.8,
        reviews: 196,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
        description: "Mechanical gaming keyboard with tactile switches and RGB lighting."
    },

    {
        id: 12,
        name: "Mini Drone with Camera",
        category: "Toys",
        price: 2499,
        oldPrice: 3999,
        discount: 38,
        rating: 4.4,
        reviews: 87,
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=700&q=80",
        description: "Compact camera drone designed for beginners and fun outdoor flights."
    }

];


/* ================= STATE ================= */

let cart = JSON.parse(localStorage.getItem("ks_cart")) || [];

let wishlist =
    JSON.parse(localStorage.getItem("ks_wishlist")) || [];

let currentProducts = [...products];


/* ================= INITIALIZE ================= */

document.addEventListener("DOMContentLoaded", () => {

    renderProducts(products);

    renderNewProducts();

    updateCounts();

    renderCart();

    renderWishlist();

});


/* ================= RENDER PRODUCTS ================= */

function renderProducts(productList) {

    const grid =
        document.getElementById("productsGrid");

    if (!grid) return;

    if (productList.length === 0) {

        grid.innerHTML = `
            <div style="
                grid-column:1/-1;
                text-align:center;
                padding:50px;
                color:#777;
            ">
                <i class="fa-solid fa-box-open"
                   style="font-size:40px;margin-bottom:15px;">
                </i>

                <h3>No products found</h3>

                <p>Try another search.</p>
            </div>
        `;

        return;
    }

    grid.innerHTML =
        productList.map(createProductCard).join("");

    currentProducts = [...productList];

}


/* ================= NEW PRODUCTS ================= */

function renderNewProducts() {

    const grid =
        document.getElementById("newProductsGrid");

    if (!grid) return;

    grid.innerHTML =
        products
            .slice(4, 8)
            .map(createProductCard)
            .join("");

}


/* ================= PRODUCT CARD ================= */

function createProductCard(product) {

    const isWishlisted =
        wishlist.includes(product.id);

    return `

        <div class="product-card">

            <div class="product-image">

                <span class="discount-label">
                    ${product.discount}% OFF
                </span>

                <button
                    class="wishlist-btn ${isWishlisted ? "active" : ""}"
                    onclick="toggleWishlist(${product.id}, event)"
                >
                    <i class="${isWishlisted
                        ? "fa-solid"
                        : "fa-regular"} fa-heart"></i>
                </button>

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

            </div>


            <div class="product-info">

                <div class="product-category">
                    ${product.category}
                </div>

                <h3
                    class="product-name"
                    title="${product.name}"
                    onclick="showProduct(${product.id})"
                    style="cursor:pointer;"
                >
                    ${product.name}
                </h3>

                <div class="rating">

                    ${stars(product.rating)}

                    <span>
                        (${product.reviews})
                    </span>

                </div>

                <div class="price-row">

                    <span class="price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </span>

                    <span class="old-price">
                        ₹${product.oldPrice.toLocaleString("en-IN")}
                    </span>

                </div>

                <button
                    class="add-cart"
                    onclick="addToCart(${product.id})"
                >
                    <i class="fa-solid fa-cart-plus"></i>
                    Add to Cart
                </button>

            </div>

        </div>

    `;

}


/* ================= STAR RATING ================= */

function stars(rating) {

    let result = "";

    for (let i = 1; i <= 5; i++) {

        if (i <= Math.floor(rating)) {

            result +=
                '<i class="fa-solid fa-star"></i>';

        } else {

            result +=
                '<i class="fa-regular fa-star"></i>';

        }

    }

    return result;

}


/* ================= CART ================= */

function addToCart(id) {

    const product =
        products.find(p => p.id === id);

    if (!product) return;

    const existing =
        cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();

    updateCounts();

    renderCart();

    showToast("Added to cart!");

}


function removeFromCart(id) {

    cart =
        cart.filter(item => item.id !== id);

    saveCart();

    renderCart();

    updateCounts();

}


function changeQuantity(id, change) {

    const item =
        cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(id);

        return;

    }

    saveCart();

    renderCart();

    updateCounts();

}


function renderCart() {

    const container =
        document.getElementById("cartItems");

    const totalElement =
        document.getElementById("cartTotal");

    if (!container) return;

    if (cart.length === 0) {

        container.innerHTML = `

            <div style="
                text-align:center;
                padding:70px 20px;
                color:#888;
            ">

                <i
                    class="fa-solid fa-cart-shopping"
                    style="
                        font-size:45px;
                        margin-bottom:15px;
                    "
                ></i>

                <h3>Your cart is empty</h3>

                <p>
                    Add some amazing gadgets!
                </p>

            </div>

        `;

        totalElement.innerText = "₹0";

        return;

    }


    container.innerHTML =
        cart.map(item => `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="cart-item-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <p>
                        ₹${item.price.toLocaleString("en-IN")}
                    </p>

                    <div class="quantity">

                        <button
                            onclick="changeQuantity(${item.id}, -1)"
                        >
                            -
                        </button>

                        <span>
                            ${item.quantity}
                        </span>

                        <button
                            onclick="changeQuantity(${item.id}, 1)"
                        >
                            +
                        </button>

                        <button
                            class="remove-btn"
                            onclick="removeFromCart(${item.id})"
                        >
                            <i class="fa-solid fa-trash"></i>
                        </button>

                    </div>

                </div>

            </div>

        `).join("");


    const total =
        cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );

    totalElement.innerText =
        "₹" + total.toLocaleString("en-IN");

}


function saveCart() {

    localStorage.setItem(
        "ks_cart",
        JSON.stringify(cart)
    );

}


/* ================= WISHLIST ================= */

function toggleWishlist(id, event) {

    if (event) {
        event.stopPropagation();
    }

    const index =
        wishlist.indexOf(id);

    if (index === -1) {

        wishlist.push(id);

        showToast("Added to wishlist!");

    } else {

        wishlist.splice(index, 1);

        showToast("Removed from wishlist!");

    }

    saveWishlist();

    updateCounts();

    renderWishlist();

    renderProducts(currentProducts);

    renderNewProducts();

}


function saveWishlist() {

    localStorage.setItem(
        "ks_wishlist",
        JSON.stringify(wishlist)
    );

}


function renderWishlist() {

    const container =
        document.getElementById("wishlistItems");

    if (!container) return;


    const items =
        wishlist
            .map(id =>
                products.find(p => p.id === id)
            )
            .filter(Boolean);


    if (items.length === 0) {

        container.innerHTML = `

            <div style="
                text-align:center;
                padding:70px 20px;
                color:#888;
            ">

                <i
                    class="fa-regular fa-heart"
                    style="
                        font-size:45px;
                        margin-bottom:15px;
                    "
                ></i>

                <h3>Your wishlist is empty</h3>

                <p>
                    Save products you love.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML =
        items.map(item => `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="cart-item-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <p>
                        ₹${item.price.toLocaleString("en-IN")}
                    </p>

                    <button
                        class="add-cart"
                        onclick="addToCart(${item.id})"
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

        `).join("");

}


/* ================= COUNTS ================= */

function updateCounts() {

    const cartCount =
        document.getElementById("cartCount");

    const wishlistCount =
        document.getElementById("wishlistCount");


    const cartQuantity =
        cart.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );


    cartCount.innerText =
        cartQuantity;

    wishlistCount.innerText =
        wishlist.length;

}


/* ================= CART PANEL ================= */

function openCart() {

    closeWishlist();

    document
        .getElementById("cartPanel")
        .classList.add("active");

    document
        .getElementById("overlay")
        .classList.add("active");

}


function closeCart() {

    document
        .getElementById("cartPanel")
        .classList.remove("active");

    document
        .getElementById("overlay")
        .classList.remove("active");

}


/* ================= WISHLIST PANEL ================= */

function openWishlist() {

    closeCart();

    document
        .getElementById("wishlistPanel")
        .classList.add("active");

    document
        .getElementById("overlay")
        .classList.add("active");

}


function closeWishlist() {

    document
        .getElementById("wishlistPanel")
        .classList.remove("active");

    document
        .getElementById("overlay")
        .classList.remove("active");

}


function closeAll() {

    closeCart();

    closeWishlist();

}


/* ================= SEARCH ================= */

function searchProducts() {

    const input =
        document
            .getElementById("searchInput")
            .value
            .trim()
            .toLowerCase();


    if (!input) {

        renderProducts(products);

        return;

    }


    const results =
        products.filter(product =>

            product.name
                .toLowerCase()
                .includes(input)

            ||

            product.category
                .toLowerCase()
                .includes(input)

        );


    renderProducts(results);

    document
        .getElementById("best-sellers")
        .scrollIntoView({
            behavior: "smooth"
        });

}


document
    .getElementById("searchInput")
    .addEventListener("keydown", event => {

        if (event.key === "Enter") {

            searchProducts();

        }

    });


/* ================= CATEGORY FILTER ================= */

function filterCategory(category) {

    const results =
        products.filter(
            product =>
                product.category === category
        );


    renderProducts(results);

    document
        .getElementById("best-sellers")
        .scrollIntoView({
            behavior: "smooth"
        });


    showToast(
        `${category} products`
    );

}


/* ================= SORT ================= */

function sortProducts() {

    const value =
        document
            .getElementById("sortProducts")
            .value;


    let sorted =
        [...currentProducts];


    if (value === "low") {

        sorted.sort(
            (a, b) =>
                a.price - b.price
        );

    }


    if (value === "high") {

        sorted.sort(
            (a, b) =>
                b.price - a.price
        );

    }


    if (value === "rating") {

        sorted.sort(
            (a, b) =>
                b.rating - a.rating
        );

    }


    renderProducts(sorted);

}


/* ================= PRODUCT DETAILS ================= */

function showProduct(id) {

    const product =
        products.find(
            p => p.id === id
        );

    if (!product) return;


    const modal =
        document.getElementById("productModal");

    const details =
        document.getElementById("productDetails");


    details.innerHTML = `

        <div class="detail-grid">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="detail-content">

                <div class="product-category">
                    ${product.category}
                </div>

                <h2>
                    ${product.name}
                </h2>

                <div class="rating">
                    ${stars(product.rating)}
                    <span>
                        ${product.rating}
                        (${product.reviews} reviews)
                    </span>
                </div>

                <div class="price-row">

                    <span class="detail-price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </span>

                    <span class="old-price">
                        ₹${product.oldPrice.toLocaleString("en-IN")}
                    </span>

                </div>

                <p class="detail-description">
                    ${product.description}
                </p>

                <button
                    class="add-cart"
                    onclick="addToCart(${product.id}); closeProductModal();"
                >
                    <i class="fa-solid fa-cart-plus"></i>
                    Add to Cart
                </button>

            </div>

        </div>

    `;


    modal.classList.add("active");

}


function closeProductModal() {

    document
        .getElementById("productModal")
        .classList.remove("active");

}


/* ================= CHECKOUT ================= */

function checkout() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty"
        );

        return;

    }


    const total =
        cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );


    alert(
        "Checkout\n\n" +
        "Total Amount: ₹" +
        total.toLocaleString("en-IN") +
        "\n\nThis is a demo checkout."
    );

}


/* ================= COUPON ================= */

function copyCoupon() {

    navigator.clipboard
        .writeText("KSGADGETS10")
        .then(() => {

            showToast(
                "Coupon KSGADGETS10 copied!"
            );

        });

}


/* ================= NEWSLETTER ================= */

function subscribeNewsletter(event) {

    event.preventDefault();

    const email =
        document
            .getElementById("emailInput")
            .value;

    console.log(
        "Newsletter subscriber:",
        email
    );

    showToast(
        "Successfully subscribed!"
    );

    event.target.reset();

}


/* ================= TOAST ================= */

let toastTimer;


function showToast(message) {

    const toast =
        document.getElementById("toast");


    toast.innerText =
        message;


    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

}
