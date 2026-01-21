import React from "react";
import logo from "../../assets/images/logo.png";
import { IoSearch, IoClose } from "react-icons/io5";
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";
import { FaUserCircle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({
  handalScroll,
  setSearchTerm,
  isScrolled,
  handlePanel,
  totalItem,
  totalWishlist,
}) => {
  const [searchActive, setSearchActive] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState("");

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-xl shadow-2xl shadow-blue-100/30 py-2"
          : "bg-gradient-to-r from-blue-50/90 via-white to-purple-50/90 backdrop-blur-md py-4"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo with animation */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/"
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-1.5 shadow-lg group-hover:shadow-xl transition-shadow">
                <div className="w-full h-full rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center p-2">
                  <img
                    src={logo}
                    alt="Logo"
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 blur opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ShirtStyle
              </h1>
              <p className="text-xs text-slate-500">Premium Collection</p>
            </div>
          </motion.a>

          {/* Desktop Search Bar */}
          <motion.div
            className={`hidden md:flex flex-1 max-w-xl mx-8 transition-all duration-500 ${
              searchActive ? "scale-105" : ""
            }`}
          >
            <div className="relative w-full group">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-lg group-hover:opacity-100 opacity-0 transition-opacity duration-500" />
              <div className="relative bg-white rounded-2xl shadow-lg border border-slate-200/50 group-hover:shadow-xl transition-shadow overflow-hidden">
                <div className="flex items-center">
                  <input
                    type="text"
                    name="search"
                    id="search"
                    placeholder="Discover amazing products..."
                    autoComplete="off"
                    className="h-12 flex-1 px-6 bg-transparent focus:outline-none text-slate-700 placeholder-slate-400"
                    onFocus={handalScroll}
                    value={searchValue}
                    onChange={(e) => {
                      setSearchValue(e.target.value);
                      setSearchTerm(e.target.value);
                    }}
                  />
                  <div className="h-8 w-px bg-gradient-to-b from-transparent via-slate-300 to-transparent" />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="cursor-pointer w-12 h-12 flex items-center justify-center text-slate-700 hover:text-blue-600 transition-colors"
                    onClick={() => setSearchValue("")}
                  >
                    <IoClose className="text-xl" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="cursor-pointer w-14 h-12 rounded-r-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white flex items-center justify-center hover:shadow-lg transition-shadow"
                  >
                    <IoSearch className="text-xl" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action Icons */}
          <div className="flex items-center gap-4">
            {/* Mobile Search Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="md:hidden w-10 h-10 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 flex items-center justify-center text-slate-700"
              onClick={() => setSearchActive(!searchActive)}
            >
              <IoSearch className="text-xl" />
            </motion.button>

            {/* User Profile */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer hidden md:flex w-10 h-10 rounded-full bg-gradient-to-br from-slate-100 to-white border border-slate-200/50 items-center justify-center text-slate-700 hover:text-blue-600 transition-colors shadow-sm"
            >
              <FaUserCircle className="text-2xl" />
            </motion.button>

            {/* Wishlist */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative"
              onClick={() => handlePanel("wishlist")}
            >
              <div className="cursor-pointer w-10 h-10 rounded-full bg-gradient-to-br from-pink-50 to-rose-50 flex items-center justify-center text-slate-700 group hover:shadow-lg transition-shadow">
                <GoHeartFill className="text-xl group-hover:text-rose-500 transition-colors" />
              </div>
              {totalWishlist > 0 && (
                <motion.span
                  key={totalWishlist}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring" }}
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-red-600 to-purple-300 text-white text-xs font-bold flex items-center justify-center shadow-lg"
                >
                  {totalWishlist}
                </motion.span>
              )}
            </motion.button>

            {/* Cart */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative"
              onClick={() => handlePanel("cart")}
            >
              <div className="cursor-pointer w-10 h-10 rounded-full bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center text-slate-700 group hover:shadow-lg transition-shadow">
                <HiShoppingBag className="text-xl group-hover:text-blue-600 transition-colors" />
              </div>
              {totalItem > 0 && (
                <motion.span
                  key={totalItem}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring" }}
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold flex items-center justify-center shadow-lg"
                >
                  {totalItem}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <AnimatePresence>
          {searchActive && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden mt-4 overflow-hidden"
            >
              <div className="relative bg-white rounded-2xl shadow-xl border border-slate-200">
                <div className="flex items-center p-2">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="flex-1 h-12 px-4 bg-transparent focus:outline-none text-slate-700"
                    value={searchValue}
                    onChange={(e) => {
                      setSearchValue(e.target.value);
                      setSearchTerm(e.target.value);
                    }}
                  />
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSearchValue("")}
                      className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500"
                    >
                      <IoClose className="text-xl" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white flex items-center justify-center">
                      <IoSearch className="text-xl" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Navigation Categories (Optional) */}
      <div className="hidden md:flex justify-center mt-2">
        <div className="flex items-center gap-8">
          {["New Arrivals", "Men", "Women", "Accessories", "Sale"].map(
            (item, index) => (
              <motion.a
                key={item}
                whileHover={{ y: -2 }}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors relative py-2"
                href="#"
              >
                {item}
                {item === "New Arrivals" && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-3 w-2 h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                  />
                )}
              </motion.a>
            )
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
