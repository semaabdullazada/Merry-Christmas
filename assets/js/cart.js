// Qiyməti sayla vurub ümumi məbləğə əlavə edirik.
function renderCart() {
  const cart = readList("cart");
  let total = 0;
  let html = "";
  for (const id in cart) {
    const product = productById(id);
    const count = cart[id];
    const amount = product.price * count;
    total += amount;
    html += `<article>
 <a href="${detailUrl(id)}"><img src="${product.image}" alt="">${product.name}</a>
 <div><button data-change="-1" data-id="${id}" aria-label="Decrease">−</button> ${count} <button data-change="1" data-id="${id}" aria-label="Increase">+</button></div>
 <strong>${money(amount)}</strong>
 <button data-id="${id}">Remove</button>
 </article>`;
  }
  if (html === "") html = "<p>Your cart is empty.</p>";
  find(".basket").innerHTML = html;
  find("#total").textContent = "Total " + money(total);
  for (const button of document.querySelectorAll(".basket button")) {
    button.onclick = function () {
      const id = button.dataset.id;
      let count = 0;
      if (button.dataset.change)
        count = cart[id] + Number(button.dataset.change);
      setCount("cart", id, count);
    };
  }
}
renderCart();
