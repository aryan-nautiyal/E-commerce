import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import Checkout from "../Components/Checkout";

import { useSelector, useDispatch } from "react-redux";

import {
  decreaseQuantityInCart,
  removeFromCart,
  addToCart,
} from "../app/ProductSlice";

import { useNavigate } from "react-router-dom";

import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Lock,
  Truck,
} from "lucide-react";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Checkout state
  const [showCheckout, setShowCheckout] = useState(false);

  // Redux cart data
  const cartData =
    useSelector((state) => state.product?.cartData) || {};

  // Convert cart object into array
  const items = Object.values(cartData);

  // Calculate subtotal
  const subtotal = items.reduce((acc, item) => {
    return acc + item.productData.price * item.quantity;
  }, 0);

  // Calculate total quantity
  const totalItems = items.reduce((acc, item) => {
    return acc + item.quantity;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar />

      {/* Checkout Popup */}

      {showCheckout && items.length > 0 && (
        <Checkout
          items={items}
          subtotal={subtotal}
          onClose={() => setShowCheckout(false)}
        />
      )}

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">

        {/* Cart Heading */}

        <div className="flex items-center gap-3 mb-8">
          <ShoppingBag
            size={30}
            className="text-indigo-600"
          />

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Your Shopping Bag
          </h1>

          <span
            className="bg-indigo-100 text-indigo-600
            px-3 py-1 rounded-full text-sm font-semibold"
          >
            {totalItems}
          </span>
        </div>

        {items.length === 0 ? (

          /* Empty Cart */

          <div
            className="flex flex-col items-center
            justify-center py-20 bg-white rounded-3xl
            shadow-sm border border-gray-100"
          >
            <div
              className="w-28 h-28 bg-indigo-50
              rounded-full flex items-center
              justify-center mb-5"
            >
              <ShoppingBag
                size={50}
                className="text-indigo-400"
              />
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mt-2 mb-6 text-center px-4">
              Looks like you haven't added anything yet.
            </p>

            <button
              onClick={() => navigate("/")}
              className="bg-indigo-600 text-white
              px-8 py-3 rounded-xl font-semibold
              hover:bg-indigo-700 transition-all
              flex items-center gap-2 cursor-pointer"
            >
              Start Shopping

              <ArrowRight size={18} />
            </button>
          </div>
        ) : (

          /* Main Cart Content */

          <div
            className="grid grid-cols-1
            lg:grid-cols-3 gap-7"
          >
            {/* Product List */}

            <div className="lg:col-span-2 space-y-4">

              {items.map((item) => {
                const product = item.productData;

                return (
                  <div
                    key={product.id}
                    className="flex flex-col sm:flex-row
                    items-center gap-5 bg-white p-5
                    rounded-2xl shadow-sm border
                    border-gray-100 hover:shadow-md
                    transition-all duration-300"
                  >
                    {/* Product Image */}

                    <div
                      className="w-28 h-28 bg-gray-50
                      rounded-xl overflow-hidden shrink-0"
                    >
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-full h-full
                        object-contain p-2"
                      />
                    </div>

                    {/* Product Information */}

                    <div className="flex-1 w-full min-w-0">

                      <div className="flex justify-between items-start gap-3">

                        <div>
                          <p
                            className="text-xs font-semibold
                            text-gray-400 uppercase
                            tracking-wider mb-1"
                          >
                            {product.brand}
                          </p>

                          <h3 className="font-semibold text-gray-900 text-base">
                            {product.title}
                          </h3>

                          <p className="text-sm text-gray-500 mt-1">
                            ${product.price.toFixed(2)} each
                          </p>
                        </div>

                        <p className="font-bold text-lg text-gray-900">
                          $
                          {(
                            product.price * item.quantity
                          ).toFixed(2)}
                        </p>
                      </div>

                      {/* Quantity Controls */}

                      <div
                        className="flex flex-wrap items-center
                        justify-between gap-4 mt-5"
                      >
                        <div
                          className="flex items-center
                          border border-gray-200
                          rounded-xl overflow-hidden"
                        >
                          <button
                            onClick={() =>
                              dispatch(
                                decreaseQuantityInCart(product.id)
                              )
                            }
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                            className="p-2.5 bg-gray-50
                            text-gray-700 hover:bg-indigo-100
                            hover:text-indigo-600
                            disabled:opacity-40
                            disabled:cursor-not-allowed
                            transition-colors cursor-pointer"
                          >
                            <Minus size={16} />
                          </button>

                          <span
                            className="px-4 py-2 text-sm
                            font-semibold text-gray-900
                            border-x border-gray-200"
                          >
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              dispatch(addToCart(product))
                            }
                            disabled={
                              product.stock != null &&
                              item.quantity >= product.stock
                            }
                            aria-label="Increase quantity"
                            className="p-2.5 bg-gray-50
                            text-gray-700 hover:bg-indigo-100
                            hover:text-indigo-600
                            disabled:opacity-40
                            transition-colors cursor-pointer"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        {/* Remove Product */}

                        <button
                          onClick={() =>
                            dispatch(removeFromCart(product.id))
                          }
                          className="text-sm font-medium
                          text-red-500 hover:text-red-700
                          flex items-center gap-1.5
                          hover:bg-red-50 px-3 py-2
                          rounded-lg transition-all
                          cursor-pointer"
                        >
                          <Trash2 size={16} />

                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Continue Shopping */}

              <button
                onClick={() => navigate("/")}
                className="text-indigo-600 font-semibold
                text-sm hover:underline mt-3 cursor-pointer"
              >
                ← Continue Shopping
              </button>
            </div>

            {/* Order Summary */}

            <div
              className="bg-white p-6 rounded-2xl
              shadow-sm border border-gray-100
              h-fit lg:sticky lg:top-24"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm text-gray-600">

                {/* Subtotal */}

                <div className="flex justify-between">
                  <span>Subtotal ({totalItems} items)</span>

                  <span className="font-semibold text-gray-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                {/* Shipping */}

                <div className="flex justify-between">
                  <span>Shipping</span>

                  <span className="text-green-600 font-semibold">
                    FREE
                  </span>
                </div>

                {/* Tax */}

                <div className="flex justify-between">
                  <span>Tax (estimated)</span>

                  <span className="font-semibold text-gray-900">
                    $0.00
                  </span>
                </div>
              </div>

              {/* Free Delivery Banner */}

              <div
                className="flex items-center gap-2
                bg-green-50 text-green-700
                rounded-xl p-3 mt-5 text-xs font-medium"
              >
                <Truck size={18} />

                You qualify for free delivery!
              </div>

              {/* Total Amount */}

              <div
                className="my-6 border-t border-gray-100
                pt-5 flex justify-between items-center"
              >
                <span className="text-gray-900 font-bold text-lg">
                  Total Amount
                </span>

                <span className="text-2xl font-extrabold text-indigo-600">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              {/* Proceed To Checkout */}

              <button
                onClick={() => setShowCheckout(true)}
                className="w-full bg-indigo-600
                text-white py-4 rounded-xl font-bold
                hover:bg-indigo-700 transition-all
                duration-300 active:scale-[0.98]
                hover:shadow-lg hover:shadow-indigo-500/20
                flex items-center justify-center
                gap-2 cursor-pointer"
              >
                <Lock size={18} />

                Proceed to Checkout

                <ArrowRight size={18} />
              </button>

              {/* Checkout Information */}

              <p className="text-xs text-gray-400 mt-4 text-center">
                Demo checkout • No real charges
              </p>

              <p className="text-xs text-gray-400 mt-2 text-center">
                {items?.[0]?.productData?.returnPolicy}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;