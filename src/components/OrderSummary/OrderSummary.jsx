import React from "react";
import { FaXbox, FaShoppingBag, FaShippingFast, FaCheck } from "react-icons/fa";

const OrderSummary = ({
  cartItems,
  subTotal,
  shoppingFee,
  orderTotal,
  handalClose,
  setOrderPlace,
  setOrderSummery,
  setCartItems,
}) => {
  const handalPlaceOrder = () => {
    setOrderPlace(true);
    setOrderSummery(false);
    setCartItems([]);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl transform transition-all duration-300 animate-slideUp">
        {/* Header */}
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <FaShoppingBag className="text-indigo-600 text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Order Summary
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Review your purchase
                </p>
              </div>
            </div>
            <button
              onClick={handalClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 cursor-pointer group"
            >
              <FaXbox className="text-gray-400 group-hover:text-red-500 text-xl transition-colors" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span className="bg-gray-100 p-1.5 rounded">
                <FaShoppingBag className="text-gray-500 text-xs" />
              </span>
              Items ({cartItems?.length})
            </h3>
            <div className="max-h-60 overflow-y-auto pr-2 space-y-3">
              {cartItems?.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <span className="font-medium text-gray-900 block">
                      {item.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      Qty: {item.quantity} × ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">${subTotal?.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-600">
                <FaShippingFast className="text-sm" />
                <span>Shipping Fee</span>
              </div>
              <span className="font-medium">${shoppingFee?.toFixed(2)}</span>
            </div>

            {/* Total */}
            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-gray-900">
                  Total
                </span>
                <div className="text-right">
                  <div className="text-2xl font-bold text-indigo-600">
                    ${orderTotal?.toFixed(2)}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Including all taxes
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <button
              onClick={handalPlaceOrder}
              className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl cursor-pointer flex items-center justify-center gap-2 group"
            >
              <FaCheck className="group-hover:scale-110 transition-transform" />
              Confirm Order
            </button>
            <button
              onClick={handalClose}
              className="w-full py-3.5 border-2 border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>

          {/* Footer Note */}
          <p className="text-center text-xs text-gray-500 mt-6">
            Your order will be processed immediately after confirmation
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
