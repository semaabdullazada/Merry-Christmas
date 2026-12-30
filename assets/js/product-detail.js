// Linkdəki id-yə görə məhsulu tapırıq. id yoxdursa ilk məhsulu göstəririk
const params = new URLSearchParams(location.search);
const requestedId = Number(params.get("id"));
let colorNumber = 0;
if (productById(requestedId)) colorNumber = Math.floor(requestedId / 100);
const selected = productById(requestedId % 100) || products[0];
find(".info h2").textContent = selected.name;
find(".info h3").textContent = money(selected.price);
if (selected.kind !== 1) find(".info p").textContent = selected.description;
for (const image of document.querySelectorAll(".gallery img"))
  image.src = selected.image;
find(".zoom img").alt = selected.name;
find(".wish").dataset.wish = selected.id;
find(".wish").setAttribute("aria-label", "Wishlist for " + selected.name);
connectProductButtons();

// Eyni şəklin yuxarı, orta və aşağı hissəsini böyütme ucun
const positions = ["center", "50% 10%", "center", "50% 90%"];
for (const button of document.querySelectorAll("[data-view]")) {
  button.onclick = function () {
    find(".thumbs [aria-pressed=true]").setAttribute("aria-pressed", false);
    button.setAttribute("aria-pressed", true);
    const image = find(".zoom img");
    const view = Number(button.dataset.view);
    image.style.transformOrigin = positions[view];
    if (view === 0) image.style.transform = "none";
    else image.style.transform = "scale(1.9)";
  };
}
const quantity = find(".quantity input");
find('[data-step="-1"]').onclick = function () {
  quantity.stepDown();
};
find('[data-step="1"]').onclick = function () {
  quantity.stepUp();
};
if (colorNumber > 0)
  find('#order input[value="' + colorNumber + '"]').checked = true;
find("#order").onsubmit = function (event) {
  event.preventDefault();
  let color = 0;
  const checked = find("#order input:checked");
  if (checked) color = Number(checked.value);
  // Müxtəlif rənglər səbətdə ayrı sətirlərdə saxlama
  addToCart(selected.id + 100 * color, Number(quantity.value));
};
find("#print").onclick = function () {
  window.print();
};
const link = encodeURIComponent(location.href);
find("#emailFriend").href =
  "mailto:?subject=" + encodeURIComponent(selected.name) + "&body=" + link;
for (const icon of document.querySelectorAll(".info .social a")) {
  if (icon.getAttribute("aria-label") !== "instagram") icon.href += link;
}
const panel = find(".tabs p");
const description = panel.textContent;
for (const button of document.querySelectorAll(".tabs button")) {
  button.onclick = function () {
    find(".tabs [aria-pressed]").removeAttribute("aria-pressed");
    button.setAttribute("aria-pressed", true);
    if (button.textContent === "More info") panel.textContent = description;
    if (button.textContent === "Data sheet")
      panel.textContent =
        selected.name +
        " · " +
        selected.pack +
        " per pack · " +
        selected.description;
    if (button.textContent === "Reviews")
      panel.textContent = "★★★★★ — " + selected.name + " · 1 rating";
  };
}
