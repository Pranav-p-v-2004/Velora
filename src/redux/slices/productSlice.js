import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getProducts, getCategories } from "../../services/api";

// Fetch products
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const data = await getProducts();
    return data.products;
  }
);

// Fetch categories
export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async () => {
    return await getCategories();
  }
);

const productSlice = createSlice({
  name: "products",

  initialState: {
    products: [],
    categories: [],
    loading: false,
    error: null,
    searchTerm: "",
    selectedCategory: "all",
    sortBy: "default",
  },

  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export const {
  setSearchTerm,
  setSelectedCategory,
  setSortBy,
} = productSlice.actions;

export default productSlice.reducer;