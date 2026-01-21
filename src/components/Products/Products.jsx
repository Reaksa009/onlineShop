// import React, { useState } from "react";
import { useState } from "react";
import ProductList from "./Products";
import { GoHeartFill } from "react-icons/go";
import { motion, AnimatePresence } from "framer-motion";
const Products = ({ searchTerm, cartItem, getWishlist, wishlists }) => {
  const categories = [
    "All",
    "Mens",
    "Womens",
    "Kids",
    "New Arrivals",
    "On Sale",
  ];

  const [activeTab, setActiveTab] = useState("All");

  const fillterItems = ProductList.filter((items) => {
    const category =
      activeTab === "All"
        ? ProductList
        : activeTab === "New Arrivals"
        ? items.newArrival
        : activeTab === "On Sale"
        ? items.onSale
        : items.category === activeTab;
    const searchTermLower = items.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    // console.log(searchTermLower); // true
    return category && searchTermLower;
  });

  const renderedProducts = fillterItems?.map((items, index) => {
    return (
      <div key={index.id} className="group" id="product-item">
        <div className="border-2 border-zinc-200 rounded-2xl p-4 relative hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:scale-[1.02] bg-gradient-to-b from-blue-100 to-gray-100">
          {/* Heart button with playful bounce */}
          <button
            onClick={() => getWishlist(items)}
            className={` text-3xl  hover:scale-125 transition-all duration-300 cursor-pointer absolute top-4 right-3 hover:animate-pulse active:scale-95 
              ${
                wishlists.some((item) => item.id === items.id)
                  ? "text-red-500"
                  : "text-zinc-300"
              }
                
            `}
          >
            <GoHeartFill />
          </button>

          {/* Sale/New badge with wiggle effect */}
          <div>
            {(items.onSale || items.newArrival) && (
              <span
                className={`absolute top-4 left-3 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg group-hover:animate-bounce ${
                  items.onSale
                    ? "bg-gradient-to-r from-red-500 to-pink-500"
                    : "bg-gradient-to-r from-green-500 to-emerald-500"
                }`}
              >
                {items.onSale ? "🔥 SALE!" : "✨ NEW!"}
              </span>
            )}
          </div>

          {/* Image with playful hover zoom */}
          <div className="overflow-hidden rounded-xl">
            <img
              src={items.image}
              alt={items.name}
              className="w-full h-50 object-contain mt-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
            />
          </div>

          {/* Product name with fun hover effect */}
          <h3 className="text-lg font-bold text-gray-800 mt-4 group-hover:text-blue-600 transition-colors duration-300">
            {items.name}
          </h3>

          {/* Price and button section */}
          <div className="flex items-center gap-x-3 mt-4">
            {/* Price with playful animation */}
            <div className="flex items-center gap-x-2">
              <span className="text-blue-600 font-bold text-xl animate-pulse">
                ${items.price.toFixed(2)}
              </span>
              {items.oldPrice && (
                <span className="text-zinc-400 line-through text-sm font-medium bg-zinc-100 px-2 py-1 rounded-full">
                  ${items.oldPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Cart button with playful effects */}
          </div>
          <button
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-5 py-2.5 rounded-full mt-5 m-auto hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95 cursor-pointer font-bold shadow-lg group-hover:animate-shake border-2 border-transparent hover:border-white flex items-center gap-2"
            onClick={() => cartItem(items)}
          >
            <span className="group-hover:animate-bounce">🛒</span>
            Add to cart
          </button>

          {/* Hidden surprise message on hover */}
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 mt-3 text-center">
            <span className="text-xs text-zinc-500 font-medium bg-yellow-100 px-3 py-1 rounded-full animate-pulse">
              🎉 Limited time offer!
            </span>
          </div>
        </div>
      </div>
    );
  });

  // const [activeTab, setActiveTab] = useState("All");

  return (
    <section className="max-w-[1300px] mx-auto px-12">
      {/* Tabs */}
      {/* <h1 className="text-3xl uppercase text-gray-800">Products categorice</h1> */}
      <div className="flex items-center justify-center flex-wrap gap-y-6 gap-x-6 border-b-2 border-zinc-300 pb-4 mt-8  text-zinc-600">
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(category)}
            className={`cursor-pointer 0 py-2 px-8 rounded-full text-lg transition ${
              activeTab === category
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-zinc-100 text-zinc-600"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products listing */}

      <div className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-purple-50/20 to-cyan-50/30" />
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-200/20 to-pink-200/20 rounded-full blur-3xl" />

        {/* Header with animated gradient */}
        <div className="relative text-center py-8 md:py-12">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-block relative"
          >
            <h2 className="text-5xl md:text-6xl font-black tracking-tight">
              <span className="relative inline-block">
                {/* Gradient text with animation */}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent animate-gradient-x">
                  {activeTab}
                </span>
                {/* Animated underline */}
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              </span>
              <span className="block text-3xl md:text-4xl font-bold text-slate-600 mt-2">
                Collection
              </span>
            </h2>

            {/* Decorative elements */}
            <div className="flex justify-center items-center gap-4 mt-6">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400"
                />
              ))}
            </div>
          </motion.div>

          {/* Product count badge */}
          {fillterItems.length > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-block mt-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200"
            >
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {fillterItems.length}{" "}
                {fillterItems.length === 1 ? "product" : "products"}
              </span>
            </motion.div>
          )}
        </div>

        {/* Products grid */}
        <div className="relative px-4 md:px-6 lg:px-8">
          {fillterItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="inline-block p-8 rounded-3xl bg-gradient-to-br from-white to-slate-50 border border-slate-200/50 shadow-2xl shadow-blue-100/30">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                  <span className="text-4xl">🔍</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-700 mb-2">
                  No products found
                </h3>
                <p className="text-slate-500 mb-6 max-w-md">
                  We couldn't find any products matching your criteria. Try
                  different filters or explore other collections.
                </p>
                <button className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium hover:shadow-lg hover:scale-105 transition-all duration-300">
                  Explore All Products
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
            >
              {renderedProducts}
            </motion.div>
          )}
        </div>

        {/* Floating filter chips (optional) */}
        {fillterItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center gap-3 mt-8 flex-wrap px-4"
          >
            {["Popular", "Newest", "Price: Low-High", "Price: High-Low"].map(
              (filter) => (
                <button
                  key={filter}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-white/80 backdrop-blur-sm border border-slate-200/50 hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-lg transition-all duration-300"
                >
                  {filter}
                </button>
              )
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Products;
