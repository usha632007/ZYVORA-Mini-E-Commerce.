
// ============================================
// ZYVORA - PREMIUM MINI E-COMMERCE STORE
// ELEVATE YOUR EVERYDAY
// ============================================


// 1. PRODUCT DATA - 20 PRODUCTS

const products = [
    { id: 1, name: "Wireless Headphones", category: "Electronics", price: 2499, description: "Experience crystal clear sound with premium wireless headphones.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600" },
    { id: 2, name: "Smart Watch", category: "Electronics", price: 3299, description: "Stay connected and track your daily activities with style.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
    { id: 3, name: "Classic Sneakers", category: "Fashion", price: 1899, description: "Comfortable and stylish sneakers for everyday adventures.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
    { id: 4, name: "Premium Backpack", category: "Lifestyle", price: 1499, description: "A spacious and elegant backpack for work, travel and college.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" },
    { id: 5, name: "Minimal Wrist Watch", category: "Accessories", price: 2199, description: "A timeless design that adds elegance to every outfit.", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600" },
    { id: 6, name: "Travel Sunglasses", category: "Fashion", price: 899, description: "Modern sunglasses designed for your everyday style.", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600" },
    { id: 7, name: "Bluetooth Speaker", category: "Electronics", price: 1799, description: "Enjoy powerful sound wherever your journey takes you.", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600" },
    { id: 8, name: "Everyday Handbag", category: "Lifestyle", price: 1299, description: "A beautiful everyday handbag with a premium finish.", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
    { id: 9, name: "Premium Laptop", category: "Electronics", price: 45999, description: "Powerful performance for work, study and entertainment.", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" },
    { id: 10, name: "Gaming Mouse", category: "Electronics", price: 1299, description: "Precision control and comfort for every gaming session.", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600" },
    { id: 11, name: "Mechanical Keyboard", category: "Electronics", price: 2499, description: "A stylish keyboard for a better typing experience.", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600" },
    { id: 12, name: "Wireless Earbuds", category: "Electronics", price: 1999, description: "Enjoy your favourite music with wireless freedom.", image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600" },
    { id: 13, name: "Classic Denim Jacket", category: "Fashion", price: 1799, description: "A timeless denim jacket for a confident look.", image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600" },
    { id: 14, name: "Casual Sneakers", category: "Fashion", price: 2199, description: "Everyday comfort with a modern sneaker design.", image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600" },
    { id: 15, name: "Leather Wallet", category: "Accessories", price: 799, description: "A compact and elegant wallet for everyday use.", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600" },
    { id: 16, name: "Elegant Necklace", category: "Accessories", price: 1199, description: "A beautiful accessory for your special moments.", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600" },
    { id: 17, name: "Travel Duffel Bag", category: "Lifestyle", price: 1899, description: "Carry your essentials in style on every journey.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" },
    { id: 18, name: "Modern Table Lamp", category: "Lifestyle", price: 999, description: "Add a warm and modern touch to your space.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600" },
    { id: 19, name: "Premium Perfume", category: "Lifestyle", price: 1499, description: "A refreshing fragrance for everyday elegance.", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600" },
    { id: 20, name: "Sport Sneakers", category: "Fashion", price: 2599, description: "Lightweight sneakers designed for active days.", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600" }
];


// 2. STORAGE

const CART_STORAGE_KEY = "zyvora_cart";
const ORDERS_STORAGE_KEY = "zyvora_orders";

function readStorage(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error("Storage read error:", error);
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Storage save error:", error);
        showToast("Unable to save data in this browser.");
    }
}

let cart = readStorage(CART_STORAGE_KEY, []);
let orders = readStorage(ORDERS_STORAGE_KEY, []);


// 3. HTML ELEMENTS

const productGrid = document.getElementById("productGrid");
const emptyMessage = document.getElementById("emptyMessage");

const cartToggle = document.getElementById("cartToggle");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const drawerCount = document.getElementById("drawerCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");

const checkoutBtn = document.getElementById("checkoutBtn");
const clearCart = document.getElementById("clearCart");

const productModal = document.getElementById("productModal");
const productDetails = document.getElementById("productDetails");
const closeProductModal = document.getElementById("closeProductModal");

const checkoutModal = document.getElementById("checkoutModal");
const closeCheckoutModal = document.getElementById("closeCheckoutModal");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");

const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const customerAddress = document.getElementById("customerAddress");

const ordersToggle = document.getElementById("ordersToggle");
const ordersModal = document.getElementById("ordersModal");
const closeOrdersModal = document.getElementById("closeOrdersModal");
const ordersList = document.getElementById("ordersList");

const successModal = document.getElementById("successModal");
const closeSuccessModal = document.getElementById("closeSuccessModal");
const successOrderId = document.getElementById("successOrderId");
const successOrderTotal = document.getElementById("successOrderTotal");
const viewMyOrders = document.getElementById("viewMyOrders");

const toast = document.getElementById("toast");

const searchToggle = document.getElementById("searchToggle");
const searchSection = document.getElementById("searchSection");
const searchInput = document.getElementById("searchInput");


// 4. SETTINGS

let activeCategory = "All";
let searchText = "";
let toastTimer;


// 5. HELPER FUNCTIONS

function formatPrice(price) {
    return "₹" + Number(price).toLocaleString("en-IN");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function getCartTotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

function getCartQuantity() {
    return cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
}

function saveCart() {
    saveStorage(CART_STORAGE_KEY, cart);
}


// 6. DISPLAY PRODUCTS

function renderProducts() {
    if (!productGrid) return;

    const filteredProducts = products.filter(product => {
        const matchesCategory =
            activeCategory === "All" ||
            product.category.toLowerCase() === activeCategory.toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    if (filteredProducts.length === 0) {
        if (emptyMessage) {
            emptyMessage.style.display = "block";
            emptyMessage.textContent = "No products found. Try another search!";
        }
        return;
    }

    if (emptyMessage) {
        emptyMessage.style.display = "none";
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image" data-product="${product.id}">
                <img src="${product.image}"
                     alt="${escapeHTML(product.name)}"
                     loading="lazy"
                     onerror="this.src='https://placehold.co/600x450/17152b/ffffff?text=ZYVORA'">
                <span class="product-badge">${escapeHTML(product.category)}</span>
            </div>

            <div class="product-info">
                <span class="product-category">${escapeHTML(product.category)}</span>
                <h3 class="product-name" data-product="${product.id}">
                    ${escapeHTML(product.name)}
                </h3>
                <p class="product-description">
                    ${escapeHTML(product.description)}
                </p>

                <div class="product-bottom">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-btn" data-add="${product.id}">
                        + Add to Cart
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });
}


// 7. ADD TO CART

function addToCart(productId) {
    const product = products.find(
        item => item.id === Number(productId)
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === product.id
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showToast(product.name + " added to cart!");
}


// 8. UPDATE CART

function updateCart() {
    if (!cartItems) return;

    cartItems.innerHTML = "";

    cart = cart.filter(item =>
        products.some(product => product.id === item.id) &&
        Number(item.quantity) > 0
    );

    const totalQuantity = getCartQuantity();
    const totalPrice = getCartTotal();

    if (cartCount) cartCount.textContent = totalQuantity;
    if (drawerCount) drawerCount.textContent = totalQuantity;
    if (cartSubtotal) cartSubtotal.textContent = formatPrice(totalPrice);
    if (cartTotal) cartTotal.textContent = formatPrice(totalPrice);

    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <p>Your cart is empty!</p>
                <span>Discover something you love.</span>
            </div>
        `;

        saveCart();
        return;
    }

    cart.forEach(item => {
        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${item.image}"
                 alt="${escapeHTML(item.name)}"
                 onerror="this.src='https://placehold.co/100x100/17152b/ffffff?text=ZYVORA'">

            <div>
                <h4>${escapeHTML(item.name)}</h4>
                <p>${formatPrice(item.price)}</p>

                <div class="quantity">
                    <button data-minus="${item.id}" aria-label="Decrease quantity">−</button>
                    <span>${item.quantity}</span>
                    <button data-plus="${item.id}" aria-label="Increase quantity">+</button>
                </div>
            </div>

            <button class="remove-item" data-remove="${item.id}" aria-label="Remove item">
                ✕
            </button>
        `;

        cartItems.appendChild(cartItem);
    });

    saveCart();
}


// 9. CART BUTTON ACTIONS

if (cartItems) {
    cartItems.addEventListener("click", event => {
        const plusButton = event.target.closest("[data-plus]");
        const minusButton = event.target.closest("[data-minus]");
        const removeButton = event.target.closest("[data-remove]");

        if (plusButton) {
            const id = Number(plusButton.dataset.plus);
            const item = cart.find(product => product.id === id);

            if (item) item.quantity++;
            updateCart();
        }

        if (minusButton) {
            const id = Number(minusButton.dataset.minus);
            const item = cart.find(product => product.id === id);

            if (item) {
                item.quantity--;

                if (item.quantity <= 0) {
                    cart = cart.filter(product => product.id !== id);
                }
            }

            updateCart();
        }

        if (removeButton) {
            const id = Number(removeButton.dataset.remove);

            cart = cart.filter(product => product.id !== id);

            updateCart();
            showToast("Product removed from cart!");
        }
    });
}


// 10. OPEN AND CLOSE CART

function openCartDrawer() {
    if (cartDrawer) cartDrawer.classList.add("open");
    if (overlay) overlay.classList.add("show");
}

function closeCartDrawer() {
    if (cartDrawer) cartDrawer.classList.remove("open");
    if (overlay) overlay.classList.remove("show");
}

if (cartToggle) {
    cartToggle.addEventListener("click", openCartDrawer);
}

if (closeCart) {
    closeCart.addEventListener("click", closeCartDrawer);
}

if (overlay) {
    overlay.addEventListener("click", closeCartDrawer);
}


// 11. CLEAR CART

if (clearCart) {
    clearCart.addEventListener("click", () => {
        if (cart.length === 0) {
            showToast("Your cart is already empty!");
            return;
        }

        cart = [];
        updateCart();
        showToast("Cart cleared successfully!");
    });
}


// 12. PRODUCT DETAILS MODAL

function openProductDetails(productId) {
    const product = products.find(
        item => item.id === Number(productId)
    );

    if (!product || !productModal || !productDetails) return;

    productDetails.innerHTML = `
        <div class="product-detail-layout">
            <img src="${product.image}"
                 alt="${escapeHTML(product.name)}"
                 onerror="this.src='https://placehold.co/600x450/17152b/ffffff?text=ZYVORA'">

            <div>
                <span class="product-category">${escapeHTML(product.category)}</span>
                <h2>${escapeHTML(product.name)}</h2>
                <p>${escapeHTML(product.description)}</p>
                <strong class="detail-price">${formatPrice(product.price)}</strong>

                <button class="add-btn" data-add="${product.id}">
                    + Add to Cart
                </button>
            </div>
        </div>
    `;

    productModal.classList.add("show");
}

if (productGrid) {
    productGrid.addEventListener("click", event => {
        const addButton = event.target.closest("[data-add]");
        const productElement = event.target.closest("[data-product]");

        if (addButton) {
            event.stopPropagation();
            addToCart(addButton.dataset.add);
            return;
        }

        if (productElement) {
            openProductDetails(productElement.dataset.product);
        }
    });
}

if (productDetails) {
    productDetails.addEventListener("click", event => {
        const addButton = event.target.closest("[data-add]");

        if (addButton) {
            addToCart(addButton.dataset.add);
            productModal.classList.remove("show");
        }
    });
}

if (closeProductModal) {
    closeProductModal.addEventListener("click", () => {
        productModal.classList.remove("show");
    });
}


// 13. CHECKOUT PREVIEW

function renderCheckout() {
    if (!checkoutItems || !checkoutTotal) return;

    checkoutItems.innerHTML = "";

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "checkout-row";

        row.innerHTML = `
            <span>${escapeHTML(item.name)} × ${item.quantity}</span>
            <strong>${formatPrice(item.price * item.quantity)}</strong>
        `;

        checkoutItems.appendChild(row);
    });

    checkoutTotal.textContent = formatPrice(getCartTotal());
}

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            showToast("Please add products to your cart first!");
            return;
        }

        closeCartDrawer();
        renderCheckout();

        if (checkoutModal) {
            checkoutModal.classList.add("show");
        }
    });
}

if (closeCheckoutModal) {
    closeCheckoutModal.addEventListener("click", () => {
        checkoutModal.classList.remove("show");
    });
}


// 14. GENERATE ORDER ID

function generateOrderId() {
    const randomPart = Math.floor(100000 + Math.random() * 900000);
    return "ZYV-" + randomPart;
}


// 15. PLACE ORDER

if (checkoutForm) {
    checkoutForm.addEventListener("submit", event => {
        event.preventDefault();

        if (cart.length === 0) {
            showToast("Your cart is empty!");
            return;
        }

        const name = customerName.value.trim();
        const phone = customerPhone.value.trim();
        const address = customerAddress.value.trim();

        if (!name || !phone || !address) {
            showToast("Please fill in all customer details.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            showToast("Enter a valid 10-digit phone number.");
            customerPhone.focus();
            return;
        }

        const orderTotal = getCartTotal();
        const orderId = generateOrderId();

        const newOrder = {
            orderId: orderId,
            customer: {
                name: name,
                phone: phone,
                address: address
            },
            items: cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),
            total: orderTotal,
            date: new Date().toLocaleString("en-IN"),
            status: "Order Placed"
        };

        orders.unshift(newOrder);
        saveStorage(ORDERS_STORAGE_KEY, orders);

        cart = [];
        updateCart();

        checkoutForm.reset();

        checkoutModal.classList.remove("show");

        if (successOrderId) {
            successOrderId.textContent = orderId;
        }

        if (successOrderTotal) {
            successOrderTotal.textContent = formatPrice(orderTotal);
        }

        if (successModal) {
            successModal.classList.add("show");
        }

        showToast("Your order was placed successfully!");
    });
}


// 16. MY ORDERS + DELETE ORDER

function renderOrders() {
    if (!ordersList) return;

    ordersList.innerHTML = "";

    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="empty-orders">
                <h3>No orders yet!</h3>
                <p>Your placed orders will appear here.</p>
            </div>
        `;
        return;
    }

    orders.forEach(order => {
        const orderCard = document.createElement("div");
        orderCard.className = "order-card";

        const itemList = order.items.map(item =>
            `${escapeHTML(item.name)} × ${item.quantity}`
        ).join(", ");

        orderCard.innerHTML = `
            <h3>Order ${escapeHTML(order.orderId)}</h3>

            <p><strong>Date:</strong> ${escapeHTML(order.date)}</p>
            <p><strong>Name:</strong> ${escapeHTML(order.customer.name)}</p>
            <p><strong>Phone:</strong> ${escapeHTML(order.customer.phone)}</p>
            <p><strong>Address:</strong> ${escapeHTML(order.customer.address)}</p>
            <p><strong>Products:</strong> ${itemList}</p>
            <p><strong>Total:</strong> ${formatPrice(order.total)}</p>

            <span class="order-status">
                ${escapeHTML(order.status)}
            </span>

            <button class="delete-order-btn"
                    data-delete-order="${escapeHTML(order.orderId)}">
                Delete Order
            </button>
        `;

        ordersList.appendChild(orderCard);
    });
}


// DELETE ORDER ACTION

if (ordersList) {
    ordersList.addEventListener("click", event => {
        const deleteButton = event.target.closest("[data-delete-order]");

        if (!deleteButton) return;

        const orderId = deleteButton.dataset.deleteOrder;

        const confirmDelete = confirm(
            "Are you sure you want to delete this order?"
        );

        if (!confirmDelete) return;

        orders = orders.filter(order => order.orderId !== orderId);

        saveStorage(ORDERS_STORAGE_KEY, orders);

        renderOrders();

        showToast("Order deleted successfully!");
    });
}


// OPEN MY ORDERS

function openOrders() {
    renderOrders();

    if (ordersModal) {
        ordersModal.classList.add("show");
    }
}

if (ordersToggle) {
    ordersToggle.addEventListener("click", openOrders);
}

if (closeOrdersModal) {
    closeOrdersModal.addEventListener("click", () => {
        ordersModal.classList.remove("show");
    });
}


// 17. ORDER SUCCESS BUTTONS

if (closeSuccessModal) {
    closeSuccessModal.addEventListener("click", () => {
        successModal.classList.remove("show");
    });
}

if (viewMyOrders) {
    viewMyOrders.addEventListener("click", () => {
        successModal.classList.remove("show");
        openOrders();
    });
}


// 18. SEARCH

if (searchToggle && searchSection) {
    searchToggle.addEventListener("click", () => {
        searchSection.classList.toggle("show");

        if (searchSection.classList.contains("show") && searchInput) {
            searchInput.focus();
        }
    });
}

if (searchInput) {
    searchInput.addEventListener("input", () => {
        searchText = searchInput.value.trim().toLowerCase();
        renderProducts();
    });
}


// 19. CATEGORY FILTERS

function selectCategory(category) {
    activeCategory = category || "All";

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter.toLowerCase() === activeCategory.toLowerCase()
        );
    });

    renderProducts();

    const productsSection = document.getElementById("products");

    if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
    }
}

document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
        selectCategory(card.dataset.category || "All");
    });
});

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        selectCategory(button.dataset.filter || "All");
    });
});


// 20. ESCAPE KEY SUPPORT

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCartDrawer();

        [
            productModal,
            checkoutModal,
            ordersModal,
            successModal
        ].forEach(modal => {
            if (modal) modal.classList.remove("show");
        });
    }
});


// 21. INITIALIZE STORE

renderProducts();
updateCart();

console.log("ZYVORA Store loaded successfully!");
console.log("Total Products:", products.length);
