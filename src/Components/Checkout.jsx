import React, { useState } from "react";
import {
  X,
  CreditCard,
  Banknote,
  Smartphone,
  CheckCircle,
  ShoppingBag,
  MapPin,
  Lock,
} from "lucide-react";

const Checkout = ({ items, subtotal, onClose }) => {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);

  const [address, setAddress] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  function handleChange(e) {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  }

  function handlePayment(e) {
    e.preventDefault();

    if (loading || items.length === 0) return;

    setLoading(true);

    // Simulated payment for development
    setTimeout(() => {
      setLoading(false);
      setOrderPlaced(true);
    }, 1500);
  }

  const inputStyle =
    "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-gray-900 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all";

  const paymentOptions = [
    {
      id: "upi",
      title: "UPI Payment",
      description: "Google Pay, PhonePe, Paytm",
      icon: Smartphone,
    },
    {
      id: "card",
      title: "Credit / Debit Card",
      description: "Visa, Mastercard, RuPay",
      icon: CreditCard,
    },
    {
      id: "cod",
      title: "Cash on Delivery",
      description: "Pay when your order arrives",
      icon: Banknote,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-100
      bg-black/50 backdrop-blur-sm flex
      items-center justify-center p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Checkout"
        className="bg-white text-gray-900 w-full
        max-w-4xl max-h-[92vh] overflow-y-auto
        rounded-3xl shadow-2xl"
      >
        {orderPlaced ? (
          // Order Confirmation

          <div className="flex flex-col items-center p-10 text-center">

            <div
              className="bg-green-100 p-5
              rounded-full mb-5"
            >
              <CheckCircle
                size={60}
                className="text-green-600"
              />
            </div>

            <h2 className="text-3xl font-bold">
              Demo Order Successful!
            </h2>

            <p className="text-gray-500 mt-3">
              Thank you for shopping with Shopsy,
              {" "}{address.name}.
            </p>

            <div
              className="bg-gray-50 rounded-2xl
              p-5 mt-6 w-full max-w-sm"
            >
              <div className="flex justify-between mb-3">
                <span className="text-gray-500">
                  Order Total
                </span>

                <span className="font-bold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">
                  Payment Method
                </span>

                <span className="font-semibold uppercase">
                  {paymentMethod}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-4">
              Demo checkout. No payment was collected.
            </p>

            <button
              onClick={onClose}
              className="mt-7 bg-indigo-600
              hover:bg-indigo-700 text-white
              px-8 py-3 rounded-xl font-semibold
              transition-all"
            >
              Back to Cart
            </button>
          </div>
        ) : (
          <>
            {/* Checkout Header */}

            <div
              className="flex items-center justify-between
              p-5 md:p-6 border-b border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="bg-indigo-100 p-3 rounded-xl">
                  <ShoppingBag
                    size={24}
                    className="text-indigo-600"
                  />
                </div>

                <div>
                  <h2 className="text-xl font-bold">
                    Checkout
                  </h2>

                  <p className="text-xs text-gray-500">
                    Complete your order
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                aria-label="Close checkout"
                className="p-2 rounded-full
                hover:bg-gray-100 transition-all"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handlePayment}>
              <div
                className="grid grid-cols-1
                md:grid-cols-2 gap-8 p-5 md:p-7"
              >
                {/* Delivery Address */}

                <div>
                  <div className="flex items-center gap-2 mb-5">
                    <MapPin
                      size={20}
                      className="text-indigo-600"
                    />

                    <h3 className="text-lg font-bold">
                      Delivery Address
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={address.name}
                      onChange={handleChange}
                      className={inputStyle}
                      required
                    />

                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={address.email}
                      onChange={handleChange}
                      className={inputStyle}
                      required
                    />

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Mobile Number"
                      value={address.phone}
                      onChange={handleChange}
                      pattern="[0-9]{10}"
                      maxLength={10}
                      title="Enter a 10-digit mobile number"
                      className={inputStyle}
                      required
                    />

                    <textarea
                      name="address"
                      placeholder="House No, Street, Area"
                      value={address.address}
                      onChange={handleChange}
                      className={inputStyle}
                      rows={3}
                      required
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={address.city}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                      />

                      <input
                        type="text"
                        name="state"
                        placeholder="State"
                        value={address.state}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                      />
                    </div>

                    <input
                      type="text"
                      name="pincode"
                      placeholder="PIN Code"
                      value={address.pincode}
                      onChange={handleChange}
                      pattern="[0-9]{6}"
                      inputMode="numeric"
                      maxLength={6}
                      title="Enter a 6-digit PIN code"
                      className={inputStyle}
                      required
                    />
                  </div>
                </div>

                {/* Order Summary */}

                <div>
                  <h3 className="text-lg font-bold mb-5">
                    Order Summary
                  </h3>

                  <div
                    className="max-h-48 overflow-y-auto
                    space-y-3 mb-5"
                  >
                    {items.map((item) => {
                      const product = item.productData;

                      return (
                        <div
                          key={product.id}
                          className="flex items-center gap-3
                          bg-gray-50 p-3 rounded-xl"
                        >
                          <img
                            src={product.thumbnail}
                            alt={product.title}
                            className="w-14 h-14
                            object-contain rounded-lg"
                          />

                          <div className="flex-1 min-w-0">
                            <p
                              className="text-sm font-semibold
                              truncate"
                            >
                              {product.title}
                            </p>

                            <p className="text-xs text-gray-500">
                              Qty: {item.quantity}
                            </p>
                          </div>

                          <p className="text-sm font-bold">
                            $
                            {(
                              product.price * item.quantity
                            ).toFixed(2)}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Price Details */}

                  <div
                    className="space-y-3 border-b
                    border-gray-200 pb-4"
                  >
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Subtotal
                      </span>

                      <span>${subtotal.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Delivery
                      </span>

                      <span className="text-green-600 font-medium">
                        FREE
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Tax
                      </span>

                      <span>$0.00</span>
                    </div>
                  </div>

                  <div className="flex justify-between py-4">
                    <span className="font-bold text-lg">
                      Total
                    </span>

                    <span className="text-xl font-bold text-indigo-600">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>

                  {/* Payment Methods */}

                  <h3 className="text-lg font-bold mb-3">
                    Payment Method
                  </h3>

                  <div className="space-y-3">
                    {paymentOptions.map((option) => {
                      const Icon = option.icon;

                      return (
                        <label
                          key={option.id}
                          className={`flex items-center
                          gap-3 border rounded-xl p-3
                          cursor-pointer transition-all ${
                            paymentMethod === option.id
                              ? "border-indigo-600 bg-indigo-50"
                              : "border-gray-200 hover:border-indigo-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={option.id}
                            checked={
                              paymentMethod === option.id
                            }
                            onChange={() =>
                              setPaymentMethod(option.id)
                            }
                            className="accent-indigo-600"
                          />

                          <Icon
                            size={22}
                            className="text-indigo-600"
                          />

                          <div>
                            <p className="text-sm font-semibold">
                              {option.title}
                            </p>

                            <p className="text-xs text-gray-500">
                              {option.description}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  {/* Payment Button */}

                  <button
                    type="submit"
                    disabled={loading || items.length === 0}
                    className="w-full mt-5 bg-indigo-600
                    hover:bg-indigo-700 text-white
                    py-4 rounded-xl font-bold transition-all
                    flex items-center justify-center gap-2
                    disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <span
                          className="w-5 h-5 border-2
                          border-white border-t-transparent
                          rounded-full animate-spin"
                        />

                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock size={18} />

                        {paymentMethod === "cod"
                          ? "Place Demo Order"
                          : `Simulate Payment $${subtotal.toFixed(2)}`}
                      </>
                    )}
                  </button>

                  <p className="text-xs text-center text-gray-400 mt-3">
                    Demo mode • No real payment or delivery
                  </p>
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Checkout;