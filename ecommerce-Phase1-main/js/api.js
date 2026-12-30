// API Service for DummyJSON E-Commerce Data

async function fetchProducts(options = {}) {
  const { category, query, limit = 30 } = options;
  let url = `https://dummyjson.com/products?limit=${limit}`;

  if (category && category !== "all") {
    url = `https://dummyjson.com/products/category/${encodeURIComponent(category)}`;
  } else if (query && query.trim() !== "") {
    url = `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`;
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }
    const resJson = await response.json();
    return resJson.products || [];
  } catch (err) {
    console.error("fetchProducts error:", err);
    const errorBox = document.getElementById("error-box");
    if (errorBox) {
      errorBox.style.display = "block";
      errorBox.innerHTML = `
        <p><i class="fa-solid fa-triangle-exclamation"></i> Unable to load products at this moment.</p>
        <button class="btn btn-primary btn-sm" onclick="location.reload()">Try Again</button>
      `;
    }
    return [];
  }
}

async function fetchSingleProduct(id) {
  try {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    if (!response.ok) {
      throw new Error("Product not found");
    }
    const resJson = await response.json();
    return resJson;
  } catch (err) {
    console.error("fetchSingleProduct error:", err);
    const errorBox2 = document.getElementById("error-box2");
    if (errorBox2) {
      errorBox2.style.display = "block";
      errorBox2.innerHTML = `
        <p><i class="fa-solid fa-triangle-exclamation"></i> Product details could not be found.</p>
        <a href="products.html" class="btn btn-primary btn-sm">Back to Products</a>
      `;
    }
    return null;
  }
}

async function fetchCategories() {
  try {
    const response = await fetch("https://dummyjson.com/products/category-list");
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }
    const categories = await response.json();
    return categories;
  } catch (err) {
    console.error("fetchCategories error:", err);
    return [
      "beauty", "fragrances", "furniture", "groceries", 
      "home-decoration", "kitchen-accessories", "laptops", 
      "mens-shirts", "mens-shoes", "mens-watches"
    ];
  }
}