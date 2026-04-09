const toggle = document.getElementById("searchToggle");
const wrapper = document.querySelector(".search-wrapper");
const searchInput = document.querySelector(".search-input");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function () {
  const value = this.value.toLowerCase().trim();
  const products = document.querySelectorAll(".product-card");

  let visible = 0;

  products.forEach((card) => {
    const name = card.dataset.name.toLowerCase();

    if (name.includes(value) || value === "") {
      card.style.display = "";
      visible++;
    } else {
      card.style.display = "none";
    }
  });

  noResults.style.display = visible === 0 ? "block" : "none";
});

toggle.addEventListener("click", () => {
  wrapper.classList.toggle("active");

  if (wrapper.classList.contains("active")) {
    wrapper.querySelector("input").focus();
  }
});
/* Animation: use IntersectionObserver (more efficient than waypoints) */
function observeAndAnimate(selector, classes, rootMargin = "0px 0px -30% 0px") {
  const els = document.querySelectorAll(selector);
  if (!els.length || !("IntersectionObserver" in window)) {
    // Fallback: add classes immediately if IntersectionObserver unsupported
    els.forEach((el) => el.classList.add(...classes.split(" ")));
    return;
  }

  const io = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(...classes.split(" "));
          observer.unobserve(entry.target);
        }
      });
    },
    { root: null, rootMargin, threshold: 0 },
  );

  els.forEach((el) => io.observe(el));
}

observeAndAnimate(".js_wp_1", "animate__animated animate__fadeIn");
observeAndAnimate(".js_wp_2", "animate__animated animate__fadeIn");
observeAndAnimate(".js_wp_3", "animate__animated animate__fadeIn");
observeAndAnimate(".js_wp_4", "animate__animated animate__fadeInLeft");
observeAndAnimate(".js_wp_5", "animate__animated animate__fadeInUp");

/* Defer-add `loading="lazy"` to images to reduce initial paint work */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("img:not([loading])").forEach((img) => {
    // Only mark non-critical images for lazy-loading
    img.loading = "lazy";
  });
});
/* Hamburger Menu */

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

/* Scroll */

// Use native smooth scroll (more efficient than jQuery animate)
const scrollTrigger = document.querySelector(".js--scroll-to-box");
if (scrollTrigger) {
  scrollTrigger.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(".js--section-box");
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: "smooth" });
  });
}

// AUTH MODAL

const userIcon = document.getElementById("userIcon");
const authModal = document.getElementById("authModal");
const closeAuth = document.getElementById("closeAuth");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

if (userIcon && authModal) {
  userIcon.addEventListener("click", () => {
    authModal.style.display = "flex";
  });
}

if (closeAuth && authModal) {
  closeAuth.addEventListener("click", () => {
    authModal.style.display = "none";
  });
}

if (authModal) {
  window.addEventListener("click", (e) => {
    if (e.target === authModal) {
      authModal.style.display = "none";
    }
  });
}

if (showRegister && loginForm && registerForm) {
  showRegister.addEventListener("click", (e) => {
    e.preventDefault();
    loginForm.style.display = "none";
    registerForm.style.display = "block";
  });
}

if (showLogin && loginForm && registerForm) {
  showLogin.addEventListener("click", (e) => {
    e.preventDefault();
    registerForm.style.display = "none";
    loginForm.style.display = "block";
  });
}

const form = document.getElementById("registerForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");

// Show Error
function showError(input, message) {
  const formControl = input.parentElement;
  formControl.classList.remove("success");
  formControl.classList.add("error");
  formControl.querySelector("small").innerText = message;
}

// Show Success
function showSuccess(input) {
  const formControl = input.parentElement;
  formControl.classList.remove("error");
  formControl.classList.add("success");
}

// Email Validation
function isValidEmail(emailValue) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
}

// Password Strength
function isStrongPassword(pass) {
  return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(pass);
}

// Form Submit
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Full Name
    if (fullName.value.trim() === "") {
      showError(fullName, "Full Name is required");
    } else if (fullName.value.length < 3) {
      showError(fullName, "Must be at least 3 characters");
    } else {
      showSuccess(fullName);
    }

    // Email
    if (email.value.trim() === "") {
      showError(email, "Email is required");
    } else if (!isValidEmail(email.value.trim())) {
      showError(email, "Email is not valid");
    } else {
      showSuccess(email);
    }

    // Password
    if (password.value === "") {
      showError(password, "Password is required");
    } else if (!isStrongPassword(password.value)) {
      showError(password, "Minimum 8 characters, 1 letter & 1 number");
    } else {
      showSuccess(password);
    }

    // Confirm Password
    if (password2.value === "") {
      showError(password2, "Please confirm password");
    } else if (password.value !== password2.value) {
      showError(password2, "Passwords do not match");
    } else {
      showSuccess(password2);
    }
  });
}

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");

// Fake user (simulation)
const fakeUser = {
  email: "test@gmail.com",
  password: "12345678",
};

function showLoginError(input, message) {
  const formControl = input.parentElement;
  formControl.classList.remove("success");
  formControl.classList.add("error");
  formControl.querySelector("small").innerText = message;
}

function showLoginSuccess(input) {
  const formControl = input.parentElement;
  formControl.classList.remove("error");
  formControl.classList.add("success");
}

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    // Empty check
    if (loginEmail.value.trim() === "") {
      showLoginError(loginEmail, "Email is required");
      isValid = false;
    } else {
      showLoginSuccess(loginEmail);
    }

    if (loginPassword.value.trim() === "") {
      showLoginError(loginPassword, "Password is required");
      isValid = false;
    } else {
      showLoginSuccess(loginPassword);
    }

    if (!isValid) return;

    // Fake check
    if (loginEmail.value !== fakeUser.email) {
      showLoginError(loginEmail, "Email not found");
      return;
    }

    if (loginPassword.value !== fakeUser.password) {
      showLoginError(loginPassword, "Incorrect password");
      return;
    }

    alert("Login Successful 🎉");
  });
}

const showForgot = document.getElementById("showForgot");
const forgotForm = document.getElementById("forgotForm");
const backToLogin = document.getElementById("backToLogin");

// Switch to Forgot
if (showForgot && loginForm && registerForm && forgotForm) {
  showForgot.addEventListener("click", function (e) {
    e.preventDefault();
    loginForm.style.display = "none";
    registerForm.style.display = "none";
    forgotForm.style.display = "block";
  });
}

// Back to Login
if (backToLogin && forgotForm && loginForm) {
  backToLogin.addEventListener("click", function (e) {
    e.preventDefault();
    forgotForm.style.display = "none";
    loginForm.style.display = "block";
  });
}

const forgotEmail = document.getElementById("forgotEmail");

if (forgotForm && forgotEmail) {
  forgotForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (forgotEmail.value.trim() === "") {
      showLoginError(forgotEmail, "Email is required");
      return;
    }

    if (forgotEmail.value !== fakeUser.email) {
      showLoginError(forgotEmail, "Email not found");
      return;
    }

    showLoginSuccess(forgotEmail);

    alert("Password reset link sent to your email 📩");
  });
}

/* Wishlist icon*/

const wishList = document.getElementById("wishList");
const wishModal = document.getElementById("wishModal");
const closeWish = document.getElementById("closeWish");

if (wishList && wishModal) {
  wishList.addEventListener("click", () => {
    wishModal.style.display = "flex";
  });
}

if (closeWish && wishModal) {
  closeWish.addEventListener("click", () => {
    wishModal.style.display = "none";
  });
}

if (wishModal) {
  window.addEventListener("click", (e) => {
    if (e.target === wishModal) {
      wishModal.style.display = "none";
    }
  });
}

const cartSidebar = document.querySelector(".cart-sidebar");
const cartItems = document.getElementById("cartItems");
const totalDisplay = document.querySelector(".cart-total");
const cartCount = document.querySelector(".cart-count");
const closeCart = document.getElementById("closeCart");
const cartIcon = document.getElementById("cartIcon");

if (closeCart && cartSidebar) {
  closeCart.addEventListener("click", () => {
    cartSidebar.classList.remove("active");
  });
}

// Toggle sidebar
if (cartIcon && cartSidebar) {
  cartIcon.addEventListener("click", () => {
    cartSidebar.classList.toggle("active");
  });
}

let total = 0;
let itemCount = 0;

// Add to cart buttons
const buttons = document.querySelectorAll(".add-to-cart");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.add("added");

    button.innerHTML = `
  <ion-icon name="checkmark-outline"></ion-icon>
  Added
`;

    setTimeout(() => {
      button.classList.remove("added");

      button.innerHTML = `
        <ion-icon name="cart-outline"></ion-icon>
        Add to Cart
      `;
    }, 2000);
    const productCard = button.closest(".product-card");
    const { name, price: priceStr, image } = productCard.dataset;
    const price = Number(priceStr);

    // Check if item already exists in cart
    const existingItems = cartItems.querySelectorAll(".cart-item");
    let existingItem = null;
    existingItems.forEach((item) => {
      const itemName = item.querySelector(".cart-name")?.textContent;
      if (itemName === name) {
        existingItem = item;
      }
    });

    if (existingItem) {
      // Increment quantity of existing item
      const qtyElement = existingItem.querySelector(".qty");
      const plusBtn = existingItem.querySelector(".plus");
      if (qtyElement && plusBtn) {
        plusBtn.click();
      }
      return;
    }

    // Create cart item
    const item = document.createElement("div");
    item.classList.add("cart-item");

    item.innerHTML = `
  <div class="cart-left">
    <img src="${image}" alt="${name}" class="cart-img">

    <div class="cart-info">
      <span class="cart-name">${name}</span>
      <span class="cart-price">$${price.toFixed(2)}</span>
    </div>
  </div>

  <div class="cart-right">

    <div class="quantity">
      <button class="minus">-</button>
      <span class="qty">1</span>
      <button class="plus">+</button>
    </div>

    <button class="remove-btn">
      <i class="fa-solid fa-trash"></i>
    </button>

  </div>
`;

    const qtyElement = item.querySelector(".qty");
    const plusBtn = item.querySelector(".plus");
    const minusBtn = item.querySelector(".minus");

    let qty = 1;

    plusBtn.addEventListener("click", () => {
      qty++;
      qtyElement.textContent = qty;

      total += price;
      totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
    });

    minusBtn.addEventListener("click", () => {
      if (qty > 1) {
        qty--;
        qtyElement.textContent = qty;

        total -= price;
        totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
      }
    });

    // Remove button + update totals
    item.querySelector(".remove-btn").addEventListener("click", () => {
      item.remove();

      total -= price * qty;
      itemCount--;

      if (total < 0) total = 0;

      totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
      cartCount.textContent = itemCount;
    });

    // Append item
    cartItems.appendChild(item);

    // Update totals
    total += price;
    itemCount++;
    totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
    cartCount.textContent = itemCount;
  });
});

// Sort products
const sort = document.getElementById("sortProducts");

if (sort) {
  sort.addEventListener("change", () => {
    const cards = [...document.querySelectorAll(".product-card")];

    if (sort.value === "low") {
      cards.sort((a, b) => a.dataset.price - b.dataset.price);
    }

    if (sort.value === "high") {
      cards.sort((a, b) => b.dataset.price - a.dataset.price);
    }

    const container = document.querySelector(".fc-grid");
    if (container) {
      container.innerHTML = "";
      cards.forEach((card) => container.appendChild(card));
    }
  });
}

const removeAllBtn = document.getElementById("removeAll");

if (removeAllBtn) {
  removeAllBtn.addEventListener("click", () => {
    cartItems.innerHTML = ""; // ყველა პროდუქტის წაშლა
    total = 0;
    itemCount = 0;
    totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
    cartCount.textContent = itemCount;

    // თუ localStorage-ს იყენებ:
    localStorage.removeItem("savedCart");
  });
}

const checkoutBtn = document.getElementById("checkout");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (itemCount === 0) {
      alert("Your cart is empty 🛒");
      return;
    }

    // ამის მაგივრად შეგიძლია რეალური payment integration
    alert(`Thank you for your purchase! Total: $${total.toFixed(2)}`);

    // გადავსეთ cart ნულზე
    cartItems.innerHTML = "";
    total = 0;
    itemCount = 0;
    totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
    cartCount.textContent = itemCount;

    localStorage.removeItem("savedCart");
  });
}
