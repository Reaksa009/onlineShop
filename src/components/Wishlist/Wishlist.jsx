import React from "react";
import {
  FaMinus,
  FaPlus,
  FaTrash,
  FaTimes,
  FaShoppingBag,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
// import { Alert } from "antd";
const Wishlist = ({
  activePanel,
  handalClose,
  wishlists,
  cartItem,
  setWishlists,
}) => {
  const addToCart = (products) => {
    setWishlists(wishlists.filter((item) => item.id !== products.id));

    // if (addwishlist) {
    //   <Alert title="Success Tips" type="success" showIcon />;
    // }
    cartItem(products);
  };
  return (
    <AnimatePresence>
      {activePanel === "wishlist" && (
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
                      Your Wishlist
                    </h2>
                    <p className="text-slate-500 text-sm">
                      {wishlists.length}{" "}
                      {wishlists.length === 1 ? "item" : "items"}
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
              {wishlists.length === 0 ? (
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
                wishlists.map((items, index) => (
                  <motion.div
                    key={index.id}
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
                            {/* <div className="flex items-center gap-2 mt-1">
                              <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                ${items.price.toFixed(2)}
                              </span>
                              {items.oldPrice && (
                                <span className="text-slate-400 text-sm line-through">
                                  ${items.oldPrice.toFixed(2)}
                                </span>
                              )}
                            </div> */}
                          </div>
                          <div>
                            <p className="text-sm text-red-400 font-semibold ">
                              {items.addedDate}
                            </p>
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-700">
                              ${items.price.toFixed(2)}
                            </span>
                          </div>
                          <div>
                            <button
                              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-5 py-1 rounded-full mt-5 m-auto hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95 cursor-pointer font-bold shadow-lg group-hover:animate-shake border-2 border-transparent hover:border-white flex items-center gap-2"
                              onClick={() => addToCart(items)}
                            >
                              add to cart
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Cart Summary */}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Wishlist;
