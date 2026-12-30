const gifts = [
  [
    "Holiday Candle",
    "A warm ivory pillar candle surrounded by pine cones, berries and evergreen sprigs.",
  ],
  [
    "Christmas Tree",
    "A festive evergreen decorated with red and gold ornaments and a golden star.",
  ],
  [
    "Santa Claus Doll",
    "A smiling Santa in green mittens for a cheerful mantel display.",
  ],
  ["Holiday Cap", "A classic red Santa hat with a soft white trim and pompom."],
  ["Holiday Doll", "A little snowman wrapped up in a bright red winter scarf."],
  [
    "Golden Candles",
    "Three golden candles with a satin bow for your holiday table.",
  ],
];
// Hər səhifədə eyni 6 məhsul var. Səhifə artdıqca dəstdəki say artır
const products = [];
for (let pack = 1; pack <= 6; pack++) {
  for (let i = 0; i < gifts.length; i++) {
    let name = gifts[i][0];
    if (pack > 1) name = name + " × " + pack;
    let price = 38;
    if (i === 0) price = 120;
    products.push({
      id: products.length + 1,
      kind: i + 1,
      pack: pack,
      name: name,
      description: gifts[i][1],
      price: price * pack,
      image: "assets/images/product/" + (i + 1) + ".jpg",
    });
  }
}
const colors = ["Mint", "Green", "Red", "Charcoal"];
// Köhnə səbətlər də işləsin deyə əvvəlki nömrələri saxlamaq ucun
// Məsələn, 302 = 3-cü rəng və 2-ci məhsul
function productById(value) {
  const id = Number(value);
  const color = Math.floor(id / 100);
  const number = id - color * 100;
  const product = products[number - 1];
  if (!product || color < 0 || color > colors.length) return;
  if (color === 0) return product;
  return {
    id: id,
    name: product.name + " · " + colors[color - 1],
    image: product.image,
    price: product.price,
  };
}
function detailUrl(id) {
  return "product-detail.html?id=" + id;
}
function money(value) {
  return "€ " + value.toFixed(1);
}
