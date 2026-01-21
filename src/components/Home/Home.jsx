import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import Banner from "../Banner/Banner";
import Products from "../Products/Products.jsx";
import Cart from "../Cart/Cart.jsx";
import Wishlist from "../Wishlist/Wishlist.jsx";
import OrderSummary from "../OrderSummary/OrderSummary";
import OrderPlace from "../OrderPlace/OrderPlace.jsx";
import Footer from "../Footer/Footer.jsx";

const Home = ({ showCustomAlert }) => {
  const [isScrolled, setIsScrolled] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activePanel, setActivePanel] = useState(null);
  const [cartItems, setCartItems] = useState(() => {
    const storeCartItems = localStorage.getItem("cartItems");
    return storeCartItems ? JSON.parse(storeCartItems) : [];
  });
  const [orderSummery, setOrderSummery] = useState(false);
  const [orderPlace, setOrderPlace] = useState(false);
  const [wishlists, setWishlists] = useState(() => {
    const storeWishlist = localStorage.getItem("wishlists");
    return storeWishlist ? JSON.parse(storeWishlist) : [];
  });

  // store items in localStoreage

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    localStorage.setItem("wishlists", JSON.stringify(wishlists));
  }, [cartItems, wishlists]);

  useEffect(() => {
    const changeNavbar = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", changeNavbar);

    // const handalClose = () => {
    //   setActivePanel(null);
    // };
    // window.addEventListener("scroll", handalClose);

    // Cleanup event listeners
    return () => {
      window.removeEventListener("scroll", changeNavbar);
      // window.removeEventListener("scroll", handalClose);
    };
  }, []);

  const handalScroll = () => {
    const searchItems = document.getElementById("product-item");
    if (searchItems) {
      searchItems.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePanel = (TabName) => {
    setActivePanel((pre) => (pre === TabName ? null : TabName));
  };

  const handalClose = () => {
    setOrderSummery(false);
    setOrderPlace(false);
    setActivePanel(null);
  };

  // Cart products
  const cartItem = (product) => {
    const totalCart = cartItems.find((item) => item.id === product.id);
    // const add = cartItems.fill((item) => item.id === product.id);

    if (totalCart) {
      showCustomAlert("This item is already in your cart");
      return;
    } else {
      console.log(product);
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }

    // if (add) {
    //   showCustomAlert("add items successfully");
    // }
  };

  const getWishlist = (product) => {
    // const totalWishlists = wishlists.find((item) => item.id === product.id);
    const isInWishlist = wishlists.some((item) => item.id === product.id);
    if (isInWishlist) {
      setWishlists(wishlists.filter((item) => item.id !== product.id));
    } else {
      // console.log(product);
      const addedDate = new Date().toLocaleDateString("en-GB");
      setWishlists([...wishlists, { ...product, addedDate, quantity: 1 }]);
    }
  };

  const removeCart = (product) => {
    setCartItems(cartItems.filter((item) => item.id !== product.id));
  };

  // subTotal
  const subTotal = cartItems.reduce(
    // item → object នីមួយៗក្នុង cart
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const totalItem = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalWishlist = wishlists.reduce((acc, item) => acc + item.quantity, 0);
  const quantityIncrements = (product) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const quantityDecrements = (product) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === product.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const shoppingFee = totalItem * 1.5;
  const orderTotal = shoppingFee + subTotal;

  return (
    <>
      {/* Navbar */}
      <Navbar
        handalScroll={handalScroll}
        setSearchTerm={setSearchTerm}
        isScrolled={isScrolled}
        handlePanel={handlePanel}
        totalItem={totalItem}
        totalWishlist={totalWishlist}
      />

      {/* Banner */}
      <Banner />

      {/* Products */}
      <Products
        searchTerm={searchTerm}
        cartItem={cartItem}
        getWishlist={getWishlist}
        wishlists={wishlists}
      />

      {/* Cart Tab */}
      <Cart
        activePanel={activePanel}
        handalClose={handalClose}
        cartItems={cartItems}
        removeCart={removeCart}
        quantityIncrements={quantityIncrements}
        quantityDecrements={quantityDecrements}
        subTotal={subTotal}
        shoppingFee={shoppingFee}
        orderTotal={orderTotal}
        setOrderSummery={setOrderSummery}
      />

      {/* Wishlists */}
      <Wishlist
        activePanel={activePanel}
        handalClose={handalClose}
        wishlists={wishlists}
        cartItem={cartItem}
        setWishlists={setWishlists}
      />

      {/* OrderSummary */}
      {orderSummery && (
        <OrderSummary
          cartItems={cartItems}
          subTotal={subTotal}
          shoppingFee={shoppingFee}
          orderTotal={orderTotal}
          orderSummery={orderSummery}
          handalClose={handalClose}
          setOrderPlace={setOrderPlace}
          setOrderSummery={setOrderSummery}
          setCartItems={setCartItems}
        />
      )}

      {/* Order Place */}
      {orderPlace && (
        <OrderPlace
          handalClose={handalClose}
          cartItems={cartItems}
          orderTotal={orderTotal}
          shoppingFee={shoppingFee}
        />
      )}

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Home;
