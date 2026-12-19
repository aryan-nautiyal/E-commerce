import { createSlice } from "@reduxjs/toolkit";

// Load saved shopping data

function getSavedData(key) {
  try {
    const savedData = localStorage.getItem(key);

    if (!savedData) return {};

    const parsedData = JSON.parse(savedData);

    return parsedData &&
      typeof parsedData === "object" &&
      !Array.isArray(parsedData)
      ? parsedData
      : {};
  } catch (error) {
    console.error("Error loading saved data:", error);
    return {};
  }
}

const initialState = {
  productDataMap: {},
  homePageMap: {},
  categoryMap: {},
  wishlistData: getSavedData("shopsyWishlist"),
  cartData: getSavedData("shopsyCart"),
};

export const ProductSlice = createSlice({
  name: "product",

  initialState,

  reducers: {

    // Store product information

    addProductDataById: (state, action) => {
      const productDataArray = action.payload;

      productDataArray.forEach((productData) => {
        state.productDataMap[productData.id] = productData;
      });
    },

    // Homepage products

    addProductsArrayByPage: (state, action) => {
      const { pageNumber, productArray } = action.payload;

      state.homePageMap[pageNumber] = productArray;
    },

    // Category products

    addCatgeoryProductsData: (state, action) => {
      const { catgeory, productArray } = action.payload;

      state.categoryMap[catgeory] = productArray;
    },

    // Add to wishlist

    addToWishlist: (state, action) => {
      const productData = action.payload;

      state.wishlistData[productData.id] = productData;
    },

    // Remove from wishlist

    removeFromWishlist: (state, action) => {
      const id = action.payload;

      delete state.wishlistData[id];
    },

    // Clear complete wishlist

    clearWishlist: (state) => {
      state.wishlistData = {};
    },

    // Add to cart

    addToCart: (state, action) => {
      const productData = action.payload;
      const id = productData.id;

      const existingItem = state.cartData[id];

      if (productData.stock === 0) return;

      if (existingItem) {
        if (
          productData.stock != null &&
          existingItem.quantity >= productData.stock
        ) {
          return;
        }

        existingItem.quantity += 1;
      } else {
        state.cartData[id] = {
          productData,
          quantity: 1,
        };
      }
    },

    // Decrease quantity

    decreaseQuantityInCart: (state, action) => {
      const id = action.payload;
      const item = state.cartData[id];

      if (!item) return;

      if (item.quantity <= 1) {
        delete state.cartData[id];
      } else {
        item.quantity -= 1;
      }
    },

    // Remove product from cart

    removeFromCart: (state, action) => {
      const id = action.payload;

      delete state.cartData[id];
    },

    // Clear complete cart

    clearCart: (state) => {
      state.cartData = {};
    },
  },
});

// Cart quantity selector

export const selectCartCount = (state) => {
  return Object.values(
    state.product?.cartData || {}
  ).reduce((total, item) => {
    return total + item.quantity;
  }, 0);
};

// Wishlist quantity selector

export const selectWishlistCount = (state) => {
  return Object.keys(
    state.product?.wishlistData || {}
  ).length;
};

// Cart subtotal selector

export const selectCartSubtotal = (state) => {
  return Object.values(
    state.product?.cartData || {}
  ).reduce((total, item) => {
    return total + item.productData.price * item.quantity;
  }, 0);
};

export const {
  addProductDataById,
  addProductsArrayByPage,
  addCatgeoryProductsData,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  addToCart,
  decreaseQuantityInCart,
  removeFromCart,
  clearCart,
} = ProductSlice.actions;

export default ProductSlice.reducer;