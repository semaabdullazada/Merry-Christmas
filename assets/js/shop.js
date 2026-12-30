// URL-dəki q axtarış sözü
const params = new URLSearchParams(location.search);
let query = params.get("q") || "";
query = query.trim().toLowerCase();
const category = Number(params.get("category"));
const matches = [];
for (const product of products) {
  const name = product.name.toLowerCase();
  if (name.includes(query) && (!category || product.kind === category))
    matches.push(product);
}
if (query) find("#query").textContent = "Results for “" + query + "”";

// Hər səhifədə ən çox 6 məhsul göstəririk
const pageCount = Math.ceil(matches.length / 6);
let currentPage = parseInt(params.get("page")) || 1;
if (currentPage > pageCount) currentPage = pageCount;
if (currentPage < 1) currentPage = 1;
const start = (currentPage - 1) * 6;
renderProducts(matches.slice(start, start + 6));

function pageLink(number, label) {
  params.set("page", number);
  let active = "";
  if (number === currentPage) active = 'aria-current="page"';
  return (
    '<a href="shop.html?' +
    params.toString() +
    '#catalog" ' +
    active +
    ">" +
    label +
    "</a>"
  );
}
if (pageCount > 1) {
  let previous = currentPage - 1;
  let next = currentPage + 1;
  if (previous === 0) previous = pageCount;
  if (next > pageCount) next = 1;
  let html = pageLink(previous, "‹");
  for (let i = 1; i <= pageCount; i++) html += pageLink(i, i);
  find(".pagination").innerHTML = html + pageLink(next, "›");
}
