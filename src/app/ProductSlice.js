import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  productDataMap: {},
  homePageMap: {},
  categoryMap: {},
  wishlistData: {},
  cartData: {}, // ✅ IMPORTANT: initialize cart
};

export const ProductSlice = createSlice({
  name: "product",
  initialState,
  reducers: {

    addProductDataById: (state, action) => {
      const productDataArray = action.payload;
      for (let i = 0; i < productDataArray.length; i++) {
        const productData = productDataArray[i];
        state.productDataMap[productData.id] = productData;
      }
    },

    addProductsArrayByPage: (state, action) => {
      const { pageNumber, productArray } = action.payload;
      state.homePageMap[pageNumber] = productArray;
    },

    addCatgeoryProductsData: (state, action) => {
      const { catgeory, productArray } = action.payload;
      state.categoryMap[catgeory] = productArray;
    },

    addToWishlist: (state, action) => {
      const productData = action.payload;
      state.wishlistData[productData.id] = productData;
    },

    removeFromWishlist: (state, action) => {
      const id = action.payload;
      delete state.wishlistData[id];
    },

    // ✅ ADD TO CART (FIXED)
    addToCart: (state, action) => {
      const productData = action.payload;
      const id = productData.id;

      const existingItem = state.cartData[id];

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartData[id] = {
          productData: productData,
          quantity: 1,
        };
      }
    },

    // ✅ DECREASE QUANTITY (FIXED)
    decreaseQuantityInCart: (state, action) => {
      const id = action.payload;
      const item = state.cartData[id];

      if (item) {
        if (item.quantity === 1) {
          delete state.cartData[id];
        } else {
          item.quantity -= 1;
        }
      }
    },

    // ✅ REMOVE FROM CART (FIXED)
    removeFromCart: (state, action) => {
      const id = action.payload;
      if (state.cartData[id]) {
        delete state.cartData[id];
      }
    },
  },
});

export const {
  addProductDataById,
  addProductsArrayByPage,
  addCatgeoryProductsData,
  addToWishlist,
  removeFromWishlist,
  addToCart,
  decreaseQuantityInCart,
  removeFromCart,
} = ProductSlice.actions;

export default ProductSlice.reducer;