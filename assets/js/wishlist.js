function renderWishlist() {
  const wishes = readList("wishlist");
  let html = "";
  for (const product of products) {
    if (wishes[product.id]) {
      html += `<article>
 <a href="${detailUrl(product.id)}"><img src="${product.image}" alt="">${product.name}</a>
 <strong>${money(product.price)}</strong>
 <button class="action" data-add="${product.id}">Add to cart</button>
 <button data-remove="${product.id}">Remove</button>
 </article>`;
    }
  }
  if (html === "") html = "<p>Your wishlist is empty.</p>";
  find(".favorites").innerHTML = html;
  for (const button of document.querySelectorAll("[data-remove]")) {
    button.onclick = function () {
      setCount("wishlist", button.dataset.remove, 0);
    };
  }
  connectProductButtons();
}
renderWishlist();
