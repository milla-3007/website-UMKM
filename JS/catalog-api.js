const DATA_URL = "Data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

const continentalCategories = document.querySelector(".continental-categories");
const tombolSubkategori = document.querySelectorAll("[data-subcategory]");

let products = [];
let activeCategory = "Semua";
let activeSubcategory = null;

console.log("catalogStatus:", catalogStatus);
console.log("produkGrid:", produkGrid);
console.log("produkRingkasan:", produkRingkasan);
console.log("produkUnggulan:", produkUnggulan);
console.log("tombolFilter:", tombolFilter);

function setStatus(state, message) {
    catalogStatus.className = "catalog-status";
    if (state) {
        catalogStatus.classList.add(state);
    }
    catalogStatus.textContent = message;
}

async  function loadProducts() {
    try {
        setStatus("loading", "Memuat data produk...");

        const response = await fetch(DATA_URL);

        if (!response.ok) {
            throw new Error(`HTTP status ${response.status}`);
        }

        products = await response.json();
        renderProducts(products);

        if (products.length > 0) {
        setStatus("success", `${products.length} produk berhasil dimuat.`);
    }

    } catch (error) {
        setStatus("error", `Gagal memuat produk: ${error.message}`);
    }
}

function createEmptyState() {
    const pesan = document.createElement("p");
    pesan.className = "empty-state";
    pesan.textContent = "Belum ada produk yang tersedia.";
    return pesan;
}

function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "js-product-card";

    if (product.image) {
        const gambar = document.createElement("img");

        gambar.src = product.image;
        gambar.alt = product.name;
        gambar.style.width = "100%";
        gambar.style.height = "200px";
        gambar.style.objectFit = "cover";
        gambar.style.borderRadius = "10px";
        gambar.loading = "lazy";

        card.append(gambar);
    }

    const nama = document.createElement("h3");
    nama.textContent = product.name;

    const kategori = document.createElement("p");
    kategori.textContent = product.category;

    const deskripsi = document.createElement("p");
    deskripsi.textContent = product.description;

    const harga = document.createElement("p");
    harga.textContent = `Rp${product.price.toLocaleString("id-ID")}`;
    harga.className = "price";

    const stok = document.createElement("p");
    stok.textContent = product.stock === 0
        ? "Habis"
        : product.stock <= 5
            ? "Stok terbatas"
            : "Tersedia";

    card.append(nama, kategori, deskripsi, harga, stok);
    return card;
}

function renderProducts(items) {
    produkGrid.replaceChildren();

    if (items.length === 0) {
        produkGrid.append(createEmptyState());
        produkRingkasan.textContent = "0 produk ditemukan.";
        setStatus("success", "Request berhasil, tetapi data kosong.");
        return;
    }

    items.forEach((product) => {
        produkGrid.append(createProductCard(product));
    });

    produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
}


function applyFilter(category) {
    activeCategory = category;
    activeSubcategory = null;

    continentalCategories.hidden = category !== "Makanan Kontinental";

    tombolSubkategori.forEach((button) => {
        button.classList.remove("is-active");
    });

    const filtered = category === "Semua"
        ? products
        : products.filter((product) => product.category === category);

    renderProducts(filtered);
}

tombolFilter.forEach((button) => {
    button.addEventListener("click", (event) => {
        tombolFilter.forEach((item) => item.classList.remove("is-active"));
        event.currentTarget.classList.add("is-active");

        applyFilter(event.currentTarget.dataset.filter ?? "Semua");
    });
});

tombolSubkategori.forEach((button) => {
    button.addEventListener("click", (event) => {
        tombolSubkategori.forEach((item) => {
            item.classList.remove("is-active");
        });

        event.currentTarget.classList.add("is-active");

        activeSubcategory = event.currentTarget.dataset.subcategory;

        const filtered = products.filter((product) =>
            product.category === "Makanan Kontinental" &&
            product.jenis === activeSubcategory
        );

        renderProducts(filtered);
    });
});
loadProducts();