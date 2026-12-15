const BASE_URL = "https://dummyjson.com";

// Fetch all products
export const getProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products?limit=0`);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Fetch a single product
export const getProductById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);

    if (!response.ok) {
      throw new Error("Failed to fetch product");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Fetch product categories
export const getCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products/categories`);

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Search products
export const searchProducts = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/products/search?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error("Failed to search products");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Fetch products by category
export const getProductsByCategory = async (category) => {
  try {
    const response = await fetch(
      `${BASE_URL}/products/category/${encodeURIComponent(category)}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch category products");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};