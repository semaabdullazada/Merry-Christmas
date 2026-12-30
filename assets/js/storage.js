// Siyahıda açar məhsulun nömrəsi, dəyər isə sayıdır
function readList(key) {
  const text = localStorage.getItem("christ." + key);
  if (!text) return {};
  let saved;
  // Yaddaşdakı mətn zədələnibsə səhifə yenə açılsın
  try {
    saved = JSON.parse(text);
  } catch (error) {
    return {};
  }
  const list = {};
  for (const id in saved) {
    const count = saved[id];
    if (productById(id) && Number.isSafeInteger(count) && count > 0)
      list[id] = count;
  }
  return list;
}
// Say sıfır olanda məhsulu siyahıdan çıxarırıq
function setCount(key, id, count) {
  const list = readList(key);
  if (count > 0) list[id] = count;
  else delete list[id];
  localStorage.setItem("christ." + key, JSON.stringify(list));
  refreshLists();
}
function addToCart(id, count = 1) {
  setCount("cart", id, (readList("cart")[id] || 0) + count);
  notify(productById(id).name + " added to cart");
}
