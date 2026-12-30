function readList(key) {
  const text = localStorage.getItem("christ." + key);
  if (!text) return {};

  let saved;

  try {
    saved = JSON.parse(text);
  } catch (error) {
    return {};
  }

  const list = {};

  for (const id in saved) {
    const count = saved[id]?.quantity ?? saved[id];

    if (productById(id) && Number.isSafeInteger(count) && count > 0) {
      list[id] = count;
    }
  }

  return list;
}

function setCount(key, id, count) {
  const list = readList(key);

  if (count > 0) {
    list[id] = count;
  } else {
    delete list[id];
  }

  const data = {};

  for (const id in list) {
    const product = productById(id);

    data[id] = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: list[id]
    };
  }

  localStorage.setItem("christ." + key, JSON.stringify(data));

  refreshLists();
}

function addToCart(id, count = 1) {
  setCount("cart", id, (readList("cart")[id] || 0) + count);
  notify(productById(id).name + " added to cart");
}

function addToWishlist(id) {
  setCount("wishlist", id, 1);
  notify(productById(id).name + " added to wishlist");
}