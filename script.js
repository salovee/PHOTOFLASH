// SPA Routing System
const pages = document.querySelectorAll(".page");
function showPage(id) {
  pages.forEach((p) => (p.hidden = true));
  const activePage = document.getElementById(id);
  if (activePage) activePage.hidden = false;

  // Update navigation active style
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
  });
}

function handleRoute() {
  const route = location.hash.replace("#", "") || "home";
  if (route === "shop") {
    showPage("shop");
    renderProducts("all");
  } else {
    showPage(route);
  }
}
window.addEventListener("hashchange", handleRoute);
document.addEventListener("DOMContentLoaded", handleRoute);

// Burger Menu
const burger = document.getElementById("burger");
const navLinks = document.querySelector(".nav-links");
if (burger) {
  burger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Cookie Banner
const cookieBtn = document.getElementById("acceptCookies");
if (cookieBtn) {
  if (localStorage.getItem("cookiesAccepted")) {
    document.getElementById("cookieBanner").style.display = "none";
  }
  cookieBtn.addEventListener("click", () => {
    document.getElementById("cookieBanner").style.display = "none";
    localStorage.setItem("cookiesAccepted", "1");
  });
}

// Camera Store Products Data
const products = [
  {
    name: "Sony Alpha 7 IV Mirrorless",
    price: 2499.0,
    type: "digital",
    images: [
      "./images/Sony_A7_IV_(ILCE-7M4)_-_by_Henry_Söderlund_(51739988735).jpg",
      "./images/pHfcVaKi33JKhw2CbpPkaV.jpg",
    ],
  },
  {
    name: "Canon EOS R6 Mark II",
    price: 2299.0,
    type: "digital",
    images: [
      "./images/Canon EOS R6 Mark II.jpg",
      "./images/Canon EOS R6 Mark II_1.jpg",
    ],
  },
  {
    name: "Canon AE-1 Vintage 35mm SLR",
    price: 280.0,
    type: "film-cameras",
    images: [
      "./images/Canon AE-1 Vintage 35mm SLR_1.jpg",
      "./images/Canon AE-1 Vintage 35mm SLR.jpg",
    ],
  },
  {
    name: "Fujifilm Instax Mini 12",
    price: 79.99,
    type: "film-cameras",
    images: [
      "./images/Fujifilm Instax Mini 12_1.jpg",
      "./images/Fujifilm Instax Mini 12.jpg",
    ],
  },
  {
    name: "Kodak Portra 400 Color Film (36 exp)",
    price: 18.5,
    type: "films",
    images: ["./images/porta400.webp", "./images/pHfcVaKi33JKhw2CbpPkaV.jpg"],
  },
  {
    name: "Fujifilm Superia X-TRA 400 (3-Pack)",
    price: 32.0,
    type: "films",
    images: [
      "./images/Fujifilm Superia X-TRA 400 (3-Pack).webp",
      "./images/Fujifilm Superia X-TRA 400 (3-Pack)_1.jpg",
    ],
  },
];

let cart = 0;
const cartCount = document.getElementById("cartCount");

function renderProducts(filter = "all") {
  const productList = document.getElementById("productList");
  if (!productList) return;
  productList.innerHTML = "";

  products
    .filter((p) => filter === "all" || p.type === filter)
    .forEach((product) => {
      const card = document.createElement("div");
      card.className = "product-card";

      const slidesHtml = product.images
        .map(
          (src, i) => `
            <div class="slide">
                <img src="${src}" alt="${product.name} image ${i + 1}" loading="lazy">
            </div>`,
        )
        .join("");

      const dotsHtml = product.images
        .map(
          (_, i) => `
            <button class="dot${i === 0 ? " active" : ""}" data-index="${i}"></button>`,
        )
        .join("");

      card.innerHTML = `
            <div class="product-img-wrapper">
                <div class="slider">
                    <div class="slides">${slidesHtml}</div>
                    <button class="slider-btn prev">‹</button>
                    <button class="slider-btn next">›</button>
                    <div class="dots">${dotsHtml}</div>
                </div>
            </div>
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button class="btn add-cart">Add to Cart</button>
        `;

      card.querySelector(".add-cart").addEventListener("click", () => {
        cart++;
        cartCount.textContent = cart;
      });

      initSlider(card);
      productList.appendChild(card);
    });
}

function initSlider(card) {
  const slider = card.querySelector(".slider");
  const slidesContainer = slider.querySelector(".slides");
  const slides = slider.querySelectorAll(".slide");
  const dots = slider.querySelectorAll(".dot");
  let current = 0;

  function update() {
    slidesContainer.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  }

  slider.querySelector(".prev").addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    update();
  });

  slider.querySelector(".next").addEventListener("click", () => {
    current = (current + 1) % slides.length;
    update();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      current = parseInt(e.target.dataset.index);
      update();
    });
  });
}

// Shop Tabs Event Filter
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    renderProducts(e.target.dataset.shop);
  });
});

// Registration Validation
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
if (togglePassword && passwordInput) {
  togglePassword.addEventListener("click", () => {
    passwordInput.type =
      passwordInput.type === "password" ? "text" : "password";
  });
}

document.getElementById("registerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailReg.test(document.getElementById("email").value)) {
    alert("Please enter a valid email address.");
    return;
  }
  alert("Account created successfully! Welcome to PHOTOFLASH.");
});

const accessKey = "pe7XMJd6Zi74YYrFi4t04_GC1HSRs2zdeS19GMyjTuI";

async function loadCustomerPhotos() {
  const gallery = document.getElementById("gallery");
  if (!gallery) return;

  gallery.innerHTML =
    "<p style='color:white;text-align:center;'>Loading photos...</p>";

  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=photography&orientation=portrait&per_page=8&client_id=${accessKey}`,
    );
    const data = await response.json();

    gallery.innerHTML = "";

    data.results.forEach((photo) => {
      gallery.innerHTML += `
<div class="photo-card">
<img src="${photo.urls.regular}" alt="${photo.alt_description || "Photography"}" loading="lazy">
<div class="info">
<p> ${photo.user.name}</p>
</div>
</div>
`;
    });
  } catch (error) {
    gallery.innerHTML =
      "<p style='color:white;text-align:center;'>Failed to load images.</p>";
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", loadCustomerPhotos);
