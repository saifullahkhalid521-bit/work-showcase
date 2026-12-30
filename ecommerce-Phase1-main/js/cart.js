// Shopping Cart State Management

function getCart() {
  const localCart = localStorage.getItem("cart");
  if (!localCart) {
    return [];
  }
  try {
    return JSON.parse(localCart);
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  if (typeof updateNavBadges === "function") {
    updateNavBadges();
  }
}

function isInCart(id) {
  const cart = getCart();
  return cart.some(product => product.id === Number(id));
}

function addToCart(product, quantity = 1, showFeedback = true) {
  const cart = getCart();
  const prodId = Number(product.id);
  const existingItem = cart.find(item => item.id === prodId);

  if (existingItem) {
    existingItem.quantity += Number(quantity);
  } else {
    const { id, title, price, thumbnail, category } = product;
    cart.push({
      id: Number(id),
      title: title || "Product",
      price: Number(price) || 0,
      thumbnail: thumbnail || "https://dummyjson.com/image/200",
      category: category || "",
      quantity: Number(quantity) || 1
    });
  }

  saveCart(cart);

  if (showFeedback && typeof showToast === "function") {
    showToast(`Added "${product.title || 'Item'}" to your cart!`, "success");
  }
}

function removeFromCart(id, showFeedback = true) {
  const cart = getCart();
  const prodId = Number(id);
  const removedItem = cart.find(item => item.id === prodId);
  const updatedCart = cart.filter(item => item.id !== prodId);
  
  saveCart(updatedCart);

  if (showFeedback && typeof showToast === "function" && removedItem) {
    showToast(`Removed "${removedItem.title}" from cart.`, "info");
  }
}

function updateQuantity(id, newQuantity) {
  const cart = getCart();
  const prodId = Number(id);
  const item = cart.find(item => item.id === prodId);
  
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(prodId);
    } else {
      item.quantity = Number(newQuantity);
      saveCart(cart);
    }
  }
}

function increaseQuantity(id) {
  const cart = getCart();
  const item = cart.find(i => i.id === Number(id));
  if (item) {
    updateQuantity(id, item.quantity + 1);
  }
}

function decreaseQuantity(id) {
  const cart = getCart();
  const item = cart.find(i => i.id === Number(id));
  if (item && item.quantity > 1) {
    updateQuantity(id, item.quantity - 1);
  } else if (item && item.quantity === 1) {
    removeFromCart(id);
  }
}
