
// ======================================
// CONFIGURACIÓN DE RE-VISTE
// ======================================

const WHATSAPP_NUMBER = "51999999999";

// ======================================
// CATÁLOGO DE PRODUCTOS
// ======================================

const products = [
    {
        id: 1, name: "Pantalón a Short", category: "hombres",
        type: "pantalones", price: 49.90, oldPrice: 65.00,
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        description: "Un pantalón de jean reutilizado que se transforma en un práctico short.",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=85",
        badge: "Más vendido"
    },
    {
        id: 2, name: "Mandil a Bolsa", category: "mujeres",
        type: "bolsos", price: 29.90, oldPrice: 40.00,
        sizes: ["Única"],
        description: "Una creación práctica que aprovecha la tela de un mandil para darle un nuevo uso.",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85",
        badge: "Oferta"
    },
    {
        id: 3, name: "Camisa a Blusa", category: "mujeres",
        type: "blusas", price: 35.00, oldPrice: null,
        sizes: ["XS", "S", "M", "L", "XL", "2XL"],
        description: "Una camisa renovada con un diseño fresco y femenino.",
        image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 4, name: "Polo a Bolso", category: "mujeres",
        type: "bolsos", price: 24.90, oldPrice: 30.00,
        sizes: ["Única"],
        description: "Un bolso ligero elaborado a partir de una prenda reutilizada.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
        badge: "Oferta"
    },
    {
        id: 5, name: "Falda Ajustable", category: "mujeres",
        type: "vestidos", price: 38.00, oldPrice: null,
        sizes: ["S", "M", "L", "XL", "2XL"],
        description: "Una falda cómoda que permite ajustar su forma para diferentes estilos.",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=85",
        badge: "Favorito"
    },
    {
        id: 6, name: "Casaca a Chaleco", category: "hombres",
        type: "chalecos", price: 54.90, oldPrice: 70.00,
        sizes: ["S", "M", "L", "XL", "2XL"],
        description: "Una casaca transformada en chaleco para aprovecharla en distintas ocasiones.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85",
        badge: "Oferta"
    },
    {
        id: 7, name: "Pantalón a Short Infantil", category: "niños",
        type: "pantalones", price: 29.90, oldPrice: null,
        sizes: ["4", "6", "8", "10", "12", "14"],
        description: "Un pantalón reutilizado que se convierte en un short cómodo para niños.",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 8, name: "Mochila de Jean", category: "niños",
        type: "bolsos", price: 25.90, oldPrice: 32.00,
        sizes: ["4", "6", "8", "10", "12", "14"],
        description: "Mochila elaborada con tela de jean reutilizada, ideal para llevar pequeños objetos.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85",
        badge: "Oferta"
    },
    {
        id: 9, name: "Polo Creativo", category: "niños",
        type: "blusas", price: 19.90, oldPrice: null,
        sizes: ["4", "6", "8", "10", "12", "14"],
        description: "Polo renovado con detalles decorativos hechos con retazos de tela.",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 10, name: "Vestido de Camisa", category: "niñas",
        type: "vestidos", price: 34.90, oldPrice: null,
        sizes: ["4", "6", "8", "10", "12", "14"],
        description: "Una camisa reutilizada convertida en un vestido cómodo y original.",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 11, name: "Falda de Retazos", category: "niñas",
        type: "vestidos", price: 27.90, oldPrice: 33.00,
        sizes: ["4", "6", "8", "10", "12", "14"],
        description: "Falda elaborada con retazos de diferentes telas y colores.",
        image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=800&q=85",
        badge: "Oferta"
    },
    {
        id: 12, name: "Vinchas de Tela", category: "niñas",
        type: "accesorios", price: 9.90, oldPrice: null,
        sizes: ["4", "6", "8", "10", "12", "14"],
        description: "Accesorios elaborados con pequeños retazos de tela reutilizada.",
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85",
        badge: "Artesanal"
    },
    {
        id: 13, name: "Camisa a Chaleco", category: "hombres",
        type: "chalecos", price: 39.90, oldPrice: null,
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        description: "Camisa transformada en chaleco con un estilo casual y moderno.",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 14, name: "Short de Jean", category: "hombres",
        type: "pantalones", price: 32.90, oldPrice: 39.90,
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        description: "Short confeccionado a partir de un pantalón de jean que ya no se utilizaba.",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85",
        badge: "Oferta"
    },
    {
        id: 15, name: "Bolso Cruzado Denim", category: "hombres",
        type: "bolsos", price: 29.90, oldPrice: null,
        sizes: ["Única"],
        description: "Bolso cruzado práctico elaborado con mezclilla recuperada.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 16, name: "Blusa Renovada", category: "mujeres",
        type: "blusas", price: 34.90, oldPrice: null,
        sizes: ["XS", "S", "M", "L", "XL", "2XL"],
        description: "Blusa creada a partir de una camisa reutilizada con detalles renovados.",
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 17, name: "Vestido Transformable", category: "mujeres",
        type: "vestidos", price: 49.90, oldPrice: 59.90,
        sizes: ["S", "M", "L", "XL", "2XL"],
        description: "Vestido versátil diseñado para lucir de diferentes maneras.",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85",
        badge: "Oferta"
    },
    {
        id: 18, name: "Cartera de Jean", category: "mujeres",
        type: "bolsos", price: 35.90, oldPrice: null,
        sizes: ["Única"],
        description: "Cartera elaborada con mezclilla recuperada y detalles decorativos.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
        badge: "Artesanal"
    },
    {
        id: 19, name: "Falda Denim Renovada", category: "mujeres",
        type: "vestidos", price: 39.90, oldPrice: null,
        sizes: ["XS", "S", "M", "L", "XL", "2XL"],
        description: "Falda creada a partir de un jean recuperado, con un estilo casual.",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 20, name: "Top de Retazos", category: "mujeres",
        type: "blusas", price: 24.90, oldPrice: null,
        sizes: ["XS", "S", "M", "L", "XL"],
        description: "Top elaborado con retazos textiles combinados de forma creativa.",
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=85",
        badge: "Artesanal"
    },
    {
        id: 21, name: "Chaleco Patchwork", category: "hombres",
        type: "chalecos", price: 44.90, oldPrice: 52.00,
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        description: "Chaleco con piezas de tela recuperada y acabado original.",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85",
        badge: "Oferta"
    },
    {
        id: 22, name: "Bolso Tote Reutilizado", category: "mujeres",
        type: "bolsos", price: 22.90, oldPrice: null,
        sizes: ["Única"],
        description: "Bolso amplio para uso diario, confeccionado con tela recuperada.",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 23, name: "Mochila de Retazos", category: "niños",
        type: "bolsos", price: 28.90, oldPrice: null,
        sizes: ["Única"],
        description: "Mochila ligera hecha con retazos resistentes de diferentes prendas.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85",
        badge: "Artesanal"
    },
    {
        id: 24, name: "Short Infantil de Jean", category: "niños",
        type: "pantalones", price: 23.90, oldPrice: null,
        sizes: ["4", "6", "8", "10", "12", "14"],
        description: "Short cómodo confeccionado al transformar un pantalón de jean.",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 25, name: "Polo Infantil Creativo", category: "niños",
        type: "blusas", price: 18.90, oldPrice: null,
        sizes: ["4", "6", "8", "10", "12", "14"],
        description: "Polo renovado con aplicaciones decorativas de tela reutilizada.",
        image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    },
    {
        id: 26, name: "Falda Infantil de Retazos", category: "niñas",
        type: "vestidos", price: 25.90, oldPrice: null,
        sizes: ["4", "6", "8", "10", "12", "14"],
        description: "Falda colorida creada con retazos de prendas que pueden reutilizarse.",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85",
        badge: "Artesanal"
    },
    {
        id: 27, name: "Casaca Denim Renovada", category: "mujeres",
        type: "chalecos", price: 59.90, oldPrice: 69.90,
        sizes: ["S", "M", "L", "XL", "2XL"],
        description: "Casaca de mezclilla recuperada con detalles renovados.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85",
        badge: "Oferta"
    },
    {
        id: 28, name: "Canguro de Jean", category: "hombres",
        type: "bolsos", price: 26.90, oldPrice: null,
        sizes: ["Única"],
        description: "Accesorio práctico elaborado con mezclilla reutilizada.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
        badge: "Nuevo"
    }
];

// ======================================
// ELEMENTOS Y ESTADO
// ======================================

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const typeFilter = document.getElementById("typeFilter");
const sizeFilter = document.getElementById("sizeFilter");
const sortFilter = document.getElementById("sortFilter");
const offersOnly = document.getElementById("offersOnly");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");

let cart = [];
let favorites = new Set();
let selectedProduct = null;

// ======================================
// FUNCIONES GENERALES
// ======================================

function money(value) {
    return "S/ " + value.toFixed(2);
}

function categoryName(category) {
    const names = {
        "niños": "Niños",
        "niñas": "Niñas",
        "hombres": "Hombres",
        "mujeres": "Mujeres"
    };

    return names[category] || category;
}

// ======================================
// MOSTRAR PRODUCTOS
// ======================================

function renderProducts() {
    const search = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const type = typeFilter.value;
    const size = sizeFilter.value;
    const sort = sortFilter.value;
    const onlyOffers = offersOnly.checked;

    let filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search);

        const matchesCategory =
            category === "todos" || product.category === category;

        const matchesType =
            type === "todos" || product.type === type;

        const matchesSize =
            size === "todos" || product.sizes.includes(size);

        const matchesOffer =
            !onlyOffers || product.oldPrice !== null;

        return matchesSearch && matchesCategory &&
            matchesType && matchesSize && matchesOffer;
    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    productGrid.innerHTML = "";
    resultCount.textContent =
        `Mostrando ${filtered.length} de ${products.length} productos`;

    emptyMessage.hidden = filtered.length !== 0;

    filtered.forEach(product => {
        const isFavorite = favorites.has(product.id);
        const hasOffer = product.oldPrice !== null;

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image" data-details="${product.id}">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-badge ${hasOffer ? "sale" : ""}">
                    ${product.badge}
                </span>
                <button class="favorite-button ${isFavorite ? "active" : ""}"
                        data-favorite="${product.id}"
                        aria-label="Agregar a favoritos">
                    ${isFavorite ? "♥" : "♡"}
                </button>
            </div>

            <div class="product-info">
                <span class="product-category">${categoryName(product.category)}</span>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-sizes">Tallas: ${product.sizes.join(", ")}</p>

                <div class="product-price-row">
                    <span class="product-price">${money(product.price)}</span>
                    ${hasOffer ? `<span class="old-price">${money(product.oldPrice)}</span>` : ""}
                </div>

                <div class="product-actions">
                    <button class="details-button" data-details="${product.id}">
                        Ver detalles
                    </button>
                    <button class="add-button" data-add="${product.id}">
                        Añadir +
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// ======================================
// FILTROS Y CATEGORÍAS
// ======================================

[
    searchInput,
    categoryFilter,
    typeFilter,
    sizeFilter,
    sortFilter,
    offersOnly
].forEach(element => {
    element.addEventListener("input", renderProducts);
    element.addEventListener("change", renderProducts);
});

document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        categoryFilter.value = button.dataset.category;
        renderProducts();

        document.getElementById("catalogo").scrollIntoView({
            behavior: "smooth"
        });
    });
});

document.getElementById("clearFilters").addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "todos";
    typeFilter.value = "todos";
    sizeFilter.value = "todos";
    sortFilter.value = "default";
    offersOnly.checked = false;
    renderProducts();
});

document.getElementById("showOffers").addEventListener("click", () => {
    offersOnly.checked = true;
    renderProducts();

    document.getElementById("catalogo").scrollIntoView({
        behavior: "smooth"
    });
});

// ======================================
// FAVORITOS
// ======================================

productGrid.addEventListener("click", event => {
    const favoriteButton = event.target.closest("[data-favorite]");

    if (!favoriteButton) return;

    const id = Number(favoriteButton.dataset.favorite);

    if (favorites.has(id)) {
        favorites.delete(id);
    } else {
        favorites.add(id);
    }

    renderProducts();
});

// ======================================
// DETALLES DEL PRODUCTO
// ======================================

const detailModal = document.getElementById("detailModal");
const detailContent = document.getElementById("detailContent");

function openDetails(id) {
    selectedProduct = products.find(product => product.id === id);
    if (!selectedProduct) return;

    detailContent.innerHTML = `
        <div class="detail-layout">
            <img src="${selectedProduct.image}" alt="${selectedProduct.name}">
            <div>
                <span class="product-category">${categoryName(selectedProduct.category)}</span>
                <h2>${selectedProduct.name}</h2>
                <p>${selectedProduct.description}</p>
                <p><strong>Tipo:</strong> ${selectedProduct.type}</p>
                <span class="product-price">${money(selectedProduct.price)}</span>

                <label for="detailSize"><strong>Selecciona una talla:</strong></label>
                <select id="detailSize">
                    ${selectedProduct.sizes.map(size =>
                        `<option value="${size}">${size}</option>`
                    ).join("")}
                </select>

                <button class="btn btn-primary full-button" id="detailAdd">
                    Añadir al carrito
                </button>
            </div>
        </div>
    `;

    detailModal.classList.add("show");
    document.body.style.overflow = "hidden";

    document.getElementById("detailAdd").addEventListener("click", () => {
        const size = document.getElementById("detailSize").value;
        addToCart(selectedProduct.id, size);
        closeDetails();
        openCart();
    });
}

function closeDetails() {
    detailModal.classList.remove("show");
    document.body.style.overflow = "";
}

productGrid.addEventListener("click", event => {
    const detailsButton = event.target.closest("[data-details]");

    if (detailsButton) {
        openDetails(Number(detailsButton.dataset.details));
    }
});

document.getElementById("closeDetail").addEventListener("click", closeDetails);

detailModal.addEventListener("click", event => {
    if (event.target === detailModal) closeDetails();
});

// ======================================
// CARRITO DE COMPRAS
// ======================================

const cartPanel = document.getElementById("cartPanel");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function openCart() {
    cartPanel.classList.add("show");
    cartBackdrop.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartPanel.classList.remove("show");
    cartBackdrop.classList.remove("show");
    document.body.style.overflow = "";
}

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

function addToCart(id, size = null) {
    const product = products.find(item => item.id === id);
    if (!product) return;

    const chosenSize = size || product.sizes[0];

    const existing = cart.find(item =>
        item.id === id && item.size === chosenSize
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: chosenSize,
            quantity: 1
        });
    }

    renderCart();
}

productGrid.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");

    if (addButton) {
        addToCart(Number(addButton.dataset.add));
        openCart();
    }
});

function changeQuantity(id, size, amount) {
    const item = cart.find(item =>
        item.id === id && item.size === size
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(cartItem =>
            !(cartItem.id === id && cartItem.size === size)
        );
    }

    renderCart();
}

function removeFromCart(id, size) {
    cart = cart.filter(item =>
        !(item.id === id && item.size === size)
    );

    renderCart();
}

function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartCount.textContent = totalItems;
    cartTotal.textContent = money(totalPrice);

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="cart-empty">Tu carrito está vacío.</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div>
                <h4>${item.name}</h4>
                <p>${money(item.price)} · Talla ${item.size}</p>
                <div class="quantity-controls">
                    <button data-minus="${item.id}" data-size="${item.size}">−</button>
                    <span>${item.quantity}</span>
                    <button data-plus="${item.id}" data-size="${item.size}">+</button>
                </div>
            </div>
            <button class="remove-item"
                    data-remove="${item.id}"
                    data-size="${item.size}">
                Quitar
            </button>
        </div>
    `).join("");
}

cartItems.addEventListener("click", event => {
    const plus = event.target.closest("[data-plus]");
    const minus = event.target.closest("[data-minus]");
    const remove = event.target.closest("[data-remove]");

    if (plus) {
        changeQuantity(Number(plus.dataset.plus), plus.dataset.size, 1);
    }

    if (minus) {
        changeQuantity(Number(minus.dataset.minus), minus.dataset.size, -1);
    }

    if (remove) {
        removeFromCart(Number(remove.dataset.remove), remove.dataset.size);
    }
});

// ======================================
// PEDIDO POR WHATSAPP
// ======================================

document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Tu carrito está vacío. Añade algún producto antes de continuar.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    let message = "¡Hola! Quiero realizar un pedido en RE-VISTE:\n\n";

    cart.forEach(item => {
        message += `• ${item.name} | Talla: ${item.size} | Cantidad: ${item.quantity} | ${money(item.price * item.quantity)}\n`;
    });

    message += `\nTOTAL: ${money(total)}`;
    message += "\n\nQuisiera coordinar la disponibilidad y el pago. ¡Gracias!";

    const url =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener");
});

// ======================================
// FORMULARIO DE PERSONALIZACIÓN
// ======================================

document.getElementById("customForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("customName").value.trim();
    const garment = document.getElementById("customGarment").value.trim();
    const idea = document.getElementById("customIdea").value.trim();

    const message =
        `¡Hola! Soy ${name}.\n` +
        `Quiero transformar esta prenda: ${garment}.\n` +
        `Mi idea es: ${idea}\n\n` +
        "Me gustaría recibir información sobre esta personalización.";

    const url =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener");
});

// ======================================
// MENÚ PARA CELULARES
// ======================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuToggle.textContent = nav.classList.contains("open") ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});

// ======================================
// INICIAR LA PÁGINA
// ======================================

renderProducts();
renderCart();


// ======================================
// SISTEMA DE OPINIONES Y CALIFICACIONES
// ======================================

let reviews = JSON.parse(
    localStorage.getItem("revist_reviews") || "[]"
);

let selectedRating = 0;

const starButtons = document.querySelectorAll(
    "#starRating button"
);

const reviewStars = document.getElementById("reviewStars");
const reviewForm = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");

starButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedRating = Number(button.dataset.rating);
        reviewStars.value = selectedRating;

        starButtons.forEach(star => {
            const rating = Number(star.dataset.rating);

            star.classList.toggle(
                "selected",
                rating <= selectedRating
            );
        });
    });
});

function renderReviews() {
    reviewsList.innerHTML = "";

    const total = reviews.length;

    const average = total > 0
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / total
        : 0;

    document.getElementById("averageRating").textContent =
        total > 0 ? average.toFixed(1) + " ⭐" : "0.0 ⭐";

    document.getElementById("totalReviews").textContent =
        total === 1
            ? "1 opinión publicada"
            : `${total} opiniones publicadas`;

    if (total === 0) {
        reviewsList.innerHTML =
            "<p style='text-align:center'>Sé la primera persona en opinar.</p>";
        return;
    }

    reviews.forEach(review => {
        const card = document.createElement("article");
        card.className = "review-card";

        const name = document.createElement("h4");
        name.textContent = review.name;

        const stars = document.createElement("div");
        stars.className = "review-stars";
        stars.textContent =
            "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        const comment = document.createElement("p");
        comment.textContent = review.comment;

        card.append(name, stars, comment);
        reviewsList.appendChild(card);
    });
}

reviewForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("reviewName").value.trim();
    const comment = document.getElementById("reviewComment").value.trim();

    if (name.length < 2) {
        alert("Escribe un nombre válido.");
        return;
    }

    if (selectedRating < 1 || selectedRating > 5) {
        alert("Por favor, selecciona de 1 a 5 estrellas.");
        return;
    }

    if (comment.length < 3) {
        alert("Escribe un comentario un poco más largo.");
        return;
    }

    reviews.unshift({
        name: name,
        rating: selectedRating,
        comment: comment
    });

    localStorage.setItem(
        "revist_reviews",
        JSON.stringify(reviews)
    );

    reviewForm.reset();
    selectedRating = 0;
    reviewStars.value = 0;

    starButtons.forEach(star => {
        star.classList.remove("selected");
    });

    renderReviews();

    alert("¡Gracias! Tu opinión se publicó correctamente.");
});

renderReviews();
