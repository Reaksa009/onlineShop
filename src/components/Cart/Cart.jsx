import React from "react";
import {
  FaMinus,
  FaPlus,
  FaTrash,
  FaTimes,
  FaShoppingBag,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Cart = ({
  activePanel,
  handalClose,
  cartItems,
  removeCart,
  quantityIncrements,
  quantityDecrements,
  subTotal,
  shoppingFee,
  orderTotal,
  setOrderSummery,
}) => {
  return (
    <AnimatePresence>
      {activePanel === "cart" && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 20 }}
          className="fixed inset-0 z-50 flex"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={handalClose}
          />

          {/* Cart Panel */}
          <div className="relative ml-auto w-full max-w-md h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-blue-50 shadow-2xl">
            {/* Header */}
            <div className="p-6 border-b border-slate-200/50 bg-gradient-to-r from-blue-50 to-purple-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <FaShoppingBag className="text-white text-lg" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      Your Cart
                    </h2>
                    <p className="text-slate-500 text-sm">
                      {cartItems.length}{" "}
                      {cartItems.length === 1 ? "item" : "items"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handalClose}
                  className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center transition-all duration-300 hover:rotate-90"
                >
                  <FaTimes className="text-slate-500 text-xl" />
                </button>
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center p-8"
                >
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center mb-6">
                    <FaShoppingBag className="text-slate-400 text-4xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-600 mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-slate-500 mb-6">
                    Add some items to get started!
                  </p>
                  <button
                    onClick={handalClose}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
                  >
                    Continue Shopping
                  </button>
                </motion.div>
              ) : (
                cartItems.map((items, index) => (
                  <motion.div
                    key={items.id}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="group bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-200/50 hover:border-blue-200"
                  >
                    <div className="flex gap-4">
                      {/* Product Image */}
                      <div className="relative">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50 p-2">
                          <img
                            src={items.image}
                            alt={items.name}
                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>

                        {(items.onSale || items.newArrival) && (
                          <span
                            className={`absolute -top-2 -left-2 text-white text-xs font-bold px-2 py-1 rounded-full ${
                              items.onSale
                                ? "bg-gradient-to-r from-red-500 to-pink-500"
                                : "bg-gradient-to-r from-green-500 to-emerald-500"
                            }`}
                          >
                            {items.onSale ? "🔥 SALE!" : "✨ NEW!"}
                          </span>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                              {items.name}
                            </h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                ${items.price.toFixed(2)}
                              </span>
                              {items.oldPrice && (
                                <span className="text-slate-400 text-sm line-through">
                                  ${items.oldPrice.toFixed(2)}
                                </span>
                              )}
                            </div>
                          </div>
                          <button
                            onClick={() => removeCart(items)}
                            className="w-8 h-8 rounded-full hover:bg-red-50 flex items-center justify-center text-slate-400 hover:text-red-500 transition-all duration-300 hover:rotate-12"
                          >
                            <FaTrash />
                          </button>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => quantityDecrements(items)}
                              className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
                            >
                              <FaMinus size={12} />
                            </button>
                            <span className="w-10 text-center font-bold text-slate-700 bg-slate-100 py-1 rounded-lg">
                              {items.quantity}
                            </span>
                            <button
                              onClick={() => quantityIncrements(items)}
                              className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
                            >
                              <FaPlus size={12} />
                            </button>
                          </div>
                          <span className="font-bold text-slate-700">
                            ${(items.price * items.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Cart Summary */}
            {cartItems.length > 0 && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="p-6 border-t border-slate-200/50 bg-white/80 backdrop-blur-sm"
              >
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Subtotal</span>
                    <span className="font-semibold text-slate-800">
                      ${subTotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Shipping</span>
                    <span className="font-semibold text-green-600">
                      ${shoppingFee.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-4">
                    <span className="text-lg font-bold text-slate-800">
                      Total
                    </span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      ${orderTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 mt-6">
                  <button
                    className="cursor-pointer w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg"
                    onClick={() => setOrderSummery(true)}
                  >
                    Checkout Now
                  </button>
                  <button
                    onClick={handalClose}
                    className="cursor-pointer w-full py-3 bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 rounded-xl font-medium hover:shadow-md transition-all duration-300"
                  >
                    Continue Shopping
                  </button>
                </div>

                {/* Security Badge */}
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center gap-2 text-sm text-slate-500">
                    <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    Secure checkout · 256-bit SSL encrypted
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Cart;
