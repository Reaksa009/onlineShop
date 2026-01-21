import React, { useState, useEffect } from "react";
import {
  FaCheckCircle,
  FaTimes,
  FaShoppingBag,
  FaGift,
  FaRocket,
  FaStar,
} from "react-icons/fa";
import { GiPartyPopper } from "react-icons/gi";
import { motion, AnimatePresence } from "framer-motion";

const OrderPlace = ({ handalClose, cartItems, orderTotal, shoppingFee }) => {
  const [showConfetti, setShowConfetti] = useState(true);
  const [orderNumber] = useState(
    `ORD-${Math.floor(100000 + Math.random() * 900000)}`
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 overflow-y-auto"
      >
        {/* Animated Background */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-pink-900/20 backdrop-blur-sm"
          onClick={handalClose}
        />

        {/* Confetti Effect */}
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  background: [
                    "#FF6B6B",
                    "#4ECDC4",
                    "#FFD166",
                    "#06D6A0",
                    "#118AB2",
                  ][Math.floor(Math.random() * 5)],
                  borderRadius: "50%",
                }}
                initial={{ y: -100, opacity: 1 }}
                animate={{
                  y: window.innerHeight,
                  opacity: 0,
                  rotate: 360,
                }}
                transition={{
                  duration: 2 + Math.random(),
                  delay: Math.random() * 0.5,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        )}

        {/* Main Modal */}
        <div className="flex min-h-screen items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md"
          >
            {/* Decorative Elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 blur-xl" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 blur-xl" />

            {/* Success Icon Animation */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="absolute -top-8 left-1/2 transform -translate-x-1/2 z-10"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur-lg animate-ping opacity-75" />
                <div className="relative w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-2xl">
                  <FaCheckCircle className="text-white text-3xl" />
                </div>
              </div>
            </motion.div>

            {/* Main Card */}
            <div className="relative bg-gradient-to-b from-white to-gray-50 rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
              {/* Header */}
              <div className="relative p-8 pt-12 text-center">
                <button
                  onClick={handalClose}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                >
                  <FaTimes className="text-xl" />
                </button>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Order Confirmed!
                  </h2>
                  <div className="flex items-center justify-center mt-2 space-x-2 text-yellow-500">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                  </div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="px-8 pb-8 space-y-6">
                {/* Order Number */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <div className="inline-block bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-3 rounded-2xl border border-blue-100">
                    <p className="text-sm text-gray-600">Order Number</p>
                    <p className="text-2xl font-mono font-bold text-gray-800">
                      {orderNumber}
                    </p>
                  </div>
                </motion.div>

                {/* Message */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center space-y-3"
                >
                  <GiPartyPopper className="text-4xl text-yellow-500 mx-auto animate-bounce" />
                  <p className="text-gray-700 text-lg font-medium">
                    🎉 Your order is on its way!
                  </p>
                </motion.div>

                {/* Features */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="grid grid-cols-2 gap-3"
                >
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-100">
                    <FaRocket className="text-blue-500 text-xl mb-2" />
                    <p className="text-sm font-medium text-gray-800">
                      Fast Delivery
                    </p>
                    <p className="text-xs text-gray-600">2-3 business days</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-100">
                    <FaGift className="text-purple-500 text-xl mb-2" />
                    <p className="text-sm font-medium text-gray-800">
                      Free Gift
                    </p>
                    <p className="text-xs text-gray-600">Included with order</p>
                  </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="space-y-3"
                >
                  <button
                    onClick={handalClose}
                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                  >
                    Continue Shopping
                  </button>
                  <button
                    onClick={handalClose}
                    className="w-full py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all duration-300"
                  >
                    View Order Details
                  </button>
                </motion.div>
              </div>

              {/* Footer */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-4 border-t border-gray-200">
                <p className="text-center text-sm text-gray-600">
                  Need help?{" "}
                  <a
                    onClick={handalClose}
                    className="text-purple-600 hover:text-purple-800 font-medium"
                  >
                    Contact Support
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </AnimatePresence>
  );
};

export default OrderPlace;
