// Wishlist State Management

function getWishlist() {
  const localWish = localStorage.getItem("wishlist");
  if (!localWish) {
    return [];
  }
  try {
    return JSON.parse(localWish);
  } catch (e) {
    return [];
  }
}

function saveWishlist(wishlist) {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  if (typeof updateNavBadges === "function") {
    updateNavBadges();
  }
}

function isInWishlist(id) {
  const wishlist = getWishlist();
  return wishlist.some(item => item.id === Number(id));
}

function toggleWishlist(product) {
  const wishlist = getWishlist();
  const prodId = Number(product.id);
  const existsIndex = wishlist.findIndex(item => item.id === prodId);

  if (existsIndex > -1) {
    wishlist.splice(existsIndex, 1);
    saveWishlist(wishlist);
    if (typeof showToast === "function") {
      showToast(`Removed "${product.title}" from Wishlist.`, "info");
    }
    return false;
  } else {
    wishlist.push({
      id: prodId,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      category: product.category || ""
    });
    saveWishlist(wishlist);
    if (typeof showToast === "function") {
      showToast(`Saved "${product.title}" to Wishlist!`, "success");
    }
    return true;
  }
}

function addToWishlist(product) {
  if (!isInWishlist(product.id)) {
    toggleWishlist(product);
  }
}

function removeFromWishlist(id, showFeedback = true) {
  const wishlist = getWishlist();
  const prodId = Number(id);
  const item = wishlist.find(i => i.id === prodId);
  const newList = wishlist.filter(i => i.id !== prodId);
  saveWishlist(newList);

  if (showFeedback && typeof showToast === "function" && item) {
    showToast(`Removed "${item.title}" from Wishlist.`, "info");
  }
}
