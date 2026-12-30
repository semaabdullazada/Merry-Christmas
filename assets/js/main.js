function find(selector) {
  return document.querySelector(selector);
}
const page = document.body.dataset.page;
// Bütün səhifələr eyni menyu və footeri
find("header").innerHTML = `
<div class="wrap top">
  <div class="social">
  <a class="brand" href="https://www.facebook.com/" aria-label="facebook" target="_blank" rel="noopener noreferrer">&#xf14f;</a>
  <a class="brand" href="https://www.twitter.com/" aria-label="twitter" target="_blank" rel="noopener noreferrer">&#xf1c1;</a>
  <a class="brand" href="https://www.linkedin.com/" aria-label="linkedin" target="_blank" rel="noopener noreferrer">&#xf17b;</a>
  <a class="brand" href="https://www.instagram.com/" aria-label="instagram" target="_blank" rel="noopener noreferrer">&#xf16e;</a>
  <a class="brand" href="https://www.pinterest.com/" aria-label="pinterest" target="_blank" rel="noopener noreferrer">&#xf196;</a>
  </div>
  <a href="index.html">
  <img src="assets/images/logo.png" alt="Christ home">
  </a>
<div class="account">
  <button id="account">My Account</button>
  <a href="wishlist.html">Wishlist</a>
  <div class="cart-menu">
  <a href="cart.html" aria-label="Cart">
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
  <path d="M1 3h4l3 13h12l2-9H6">
  </path>
  <circle cx="10" cy="20" r="1">
  </circle>
  <circle cx="19" cy="20" r="1">
  </circle>
  </svg>
  <b data-count="">0</b>
  </a>
  <div id="miniCart">
  <a href="cart.html">View cart</a>
  </div>
  </div>
  </div>
  </div>
<nav>
  <div class="wrap bar">
  <a href="index.html">
  <img src="assets/images/logo.png" alt="Christ home">
  </a>
  <button id="menuToggle" aria-label="Menu" aria-expanded="false">
  </button>
  <div class="links">
  <div class="menu-item" data-menu="index">
  <a href="index.html">Home</a>
</div>
  <div class="menu-item" data-menu="shop">
  <a href="shop.html">Shop</a>
<button class="expand" aria-label="Toggle Shop" aria-expanded="false">
  <span>+</span>
  </button>
  <div class="submenu">
  <a href="shop.html">Shop page</a>
  <a href="product-detail.html">Product details</a>
  </div>
  </div>
  <div class="menu-item" data-menu="about">
  <a href="https://htmldemo.net/christ/christ/about.html">About</a>
</div>
  <div class="menu-item" data-menu="pages">
<button class="expand" aria-label="Toggle Pages" aria-expanded="false">Pages<span>+</span>
  </button>
  <div class="submenu">
  <a href="cart.html">Cart</a>
  <a href="https://htmldemo.net/christ/christ/checkout.html">Checkout</a>
  <a href="wishlist.html">Wishlist</a>
  </div>
  </div>
  <div class="menu-item" data-menu="blog">
  <a href="index.html#blog">Blog</a>
<button class="expand" aria-label="Toggle Blog" aria-expanded="false">
  <span>+</span>
  </button>
  <div class="submenu">
  <a href="index.html#blog">Blog page</a>
  <a href="https://htmldemo.net/christ/christ/blog-details.html">Blog details</a>
  </div>
  </div>
  <div class="menu-item" data-menu="contact">
  <a href="contact.html">Contact</a>
</div>
  </div>
<form hidden="" action="shop.html" id="search" role="search">
  <input type="search" name="q" placeholder="Search..." aria-label="Search products">
  <button aria-label="Submit search">
  </button>
</form>
<button aria-label="Search" aria-controls="search" aria-expanded="false" id="searchToggle">
  </button>
  </div>
  </nav>
<dialog>
  <button aria-label="Close" onclick="this.parentNode.close()">×</button>
  <h2>My Account</h2>
  <p>Saved on this device</p>
  <a href="wishlist.html">Wishlist</a> · <a href="cart.html">Cart</a>
  </dialog>
  <button id="backTop" aria-label="Back to top">⌃</button>`;
find("footer").innerHTML = `
<div class="wrap columns">
<section>
  <a href="index.html">
  <img src="assets/images/footer-logo.png" alt="Christ">
  </a>
  <p>Contrary to popular belief, Lorem Ipsum is nosimply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over Lorem Ipsum is nosimply random text.</p>
  </section>
<section>
  <h4>Information</h4>
  <a href="https://htmldemo.net/christ/christ/about.html">About us</a>
  <a href="https://htmldemo.net/christ/christ/about.html">Services</a>
  <a href="https://htmldemo.net/christ/christ/about.html">Team member</a>
  <a href="https://htmldemo.net/christ/christ/about.html">Clinet</a>
  <a href="https://htmldemo.net/christ/christ/about.html">Portfolio</a>
  <a href="contact.html">Contact us</a>
  </section>
<section>
  <h4>Categories</h4>
  <a href="shop.html?category=4">Costumes</a>
  <a href="shop.html?category=1">Lights</a>
  <a href="shop.html?category=6">Lights</a>
  <a href="shop.html?category=2">Christmas Trees</a>
  <a href="shop.html?category=5">Decorations</a>
  </section>
<section>
  <h4>Contact Us</h4>
  <p>
  <b>Address:</b> ur address goes here,street Crossroad 123</p>
  <p>
  <b>Phone:</b> +99 859 658 589 . +69 587 456 25</p>
  <p>
  <b>Eax:</b> +55 784 7585 . + 985 698 586</p>
  <p>
  <b>Email:</b> <a href="mailto:christ@email.com">christ@email.com</a>
  </p>
  </section>
  </div>
<div class="credit">Powered by <a href="https://hastech.company/">HasTech</a>. <small>Icons by <a href="https://www.flaticon.com/uicons">Flaticon</a>
  </small>
  </div>`;
// Açıq səhifənin menyudakı adını qırmızı reng
let activeMenu = page;
if (page === "product-detail") activeMenu = "shop";
if (page === "wishlist" || page === "cart") activeMenu = "pages";
find('[data-menu="' + activeMenu + '"]').classList.add("active");
if (page === "contact")
  find(".contact .social").innerHTML = find(".top .social").innerHTML;
find("#account").onclick = function () {
  find("dialog").showModal();
};
find("#backTop").onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

function updateHeader() {
  if (window.scrollY >= find(".top").offsetHeight)
    find("header").classList.add("stuck");
  else find("header").classList.remove("stuck");
}
window.onscroll = updateHeader;
updateHeader();

function showMenu(open) {
  find(".links").classList.toggle("open", open);
  find("#menuToggle").setAttribute("aria-expanded", open);
}
function showSearch(open) {
  const button = find("#searchToggle");
  find("#search").hidden = !open;
  find(".bar").classList.toggle("search-open", open);
  button.setAttribute("aria-expanded", open);
  if (open) {
    button.setAttribute("aria-label", "Close search");
    showMenu(false);
    find("#search input").focus();
  } else button.setAttribute("aria-label", "Search");
}
find("#searchToggle").onclick = function () {
  showSearch(find("#search").hidden);
};
find("#menuToggle").onclick = function () {
  showSearch(false);
  showMenu(!find(".links").classList.contains("open"));
};
for (const button of document.querySelectorAll(".expand")) {
  button.onclick = function () {
    const open = button.parentElement.classList.toggle("expanded");
    button.setAttribute("aria-expanded", open);
  };
}
function closeMenus() {
  showMenu(false);
  showSearch(false);
  for (const item of document.querySelectorAll(".expanded")) {
    item.classList.remove("expanded");
    item.querySelector("button").setAttribute("aria-expanded", false);
  }
}
let mobile = window.innerWidth <= 767;
window.onresize = function () {
  const nowMobile = window.innerWidth <= 767;
  if (mobile !== nowMobile) closeMenus();
  mobile = nowMobile;
  updateHeader();
};
document.onclick = function (event) {
  if (!find(".bar").contains(event.target) || event.target.closest(".links a"))
    closeMenus();
};
document.onkeydown = function (event) {
  if (event.key === "Escape") {
    if (!find("#search").hidden) find("#searchToggle").focus();
    closeMenus();
  }
};
const toast = document.createElement("output");
document.body.append(toast);
let timer;
function notify(message) {
  toast.textContent = message;
  clearTimeout(timer);
  timer = setTimeout(function () {
    toast.textContent = "";
  }, 2200);
}

// Əvvəl kartları yaradırıq, sonra düymələrinə click funksiyası veririk
function renderProducts(items) {
  let html = "";
  for (const product of items) {
    let badge = "";
    if (product.id === 1 || product.id === 4)
      badge = '<span class="new">New</span>';
    const url = detailUrl(product.id);
    html += `<article>
 <div class="photo">
 <a href="${url}"><img src="${product.image}" alt="${product.name}"></a>
 <button class="wish" data-wish="${product.id}" aria-label="Wishlist for ${product.name}">♡</button>
 ${badge}</div>
 <h3><a href="${url}">${product.name}</a><span>${money(product.price)}</span></h3>
 <a class="catalog" href="shop.html">Catalog</a>
 <button class="buy" data-add="${product.id}">Add to cart</button>
 </article>`;
  }
  if (items.length === 0)
    html = '<p>No products found. <a href="shop.html">Show all</a></p>';
  find(".products").innerHTML = html;
  connectProductButtons();
}
function connectProductButtons() {
  for (const button of document.querySelectorAll("[data-add]")) {
    button.onclick = function () {
      addToCart(button.dataset.add);
    };
  }
  for (const button of document.querySelectorAll("[data-wish]")) {
    button.onclick = function () {
      const id = button.dataset.wish;
      const wishes = readList("wishlist");
      if (wishes[id]) {
        setCount("wishlist", id, 0);
        notify("Removed from wishlist");
      } else {
        setCount("wishlist", id, 1);
        notify("Added to wishlist");
      }
    };
  }
  updateHearts();
}
function updateHearts() {
  const wishes = readList("wishlist");
  for (const button of document.querySelectorAll("[data-wish]")) {
    if (wishes[button.dataset.wish]) {
      button.textContent = "♥";
      button.setAttribute("aria-pressed", "true");
    } else {
      button.textContent = "♡";
      button.setAttribute("aria-pressed", "false");
    }
  }
}
function updateMiniCart() {
  const cart = readList("cart");
  let count = 0;
  let html = "";
  for (const id in cart) {
    const product = productById(id);
    count += cart[id];
    html += `<a href="${detailUrl(id)}"><img width="46" src="${product.image}" alt="">${product.name} × ${cart[id]}</a>`;
  }
  find("#miniCart").innerHTML = html + '<a href="cart.html">View cart</a>';
  find("[data-count]").textContent = count;
}
// Siyahı dəyişəndə səhifəni yenidən yükləmədən nəticə
function refreshLists() {
  updateMiniCart();
  updateHearts();
  if (page === "cart") renderCart();
  if (page === "wishlist") renderWishlist();
}
window.onstorage = refreshLists;
updateMiniCart();
if (page === "index") renderProducts(products.slice(0, 6));
if (page === "contact") {
  const form = find("#message");
  form.onsubmit = function (event) {
    event.preventDefault();
    const subject = "Message from " + form.elements.name.value;
    const body = form.elements.message.value + "\n" + form.elements.email.value;
    location.href =
      "mailto:christ@email.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  };
}
