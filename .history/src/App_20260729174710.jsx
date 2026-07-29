import React, { useState } from "react";
import CartContext from "./CartContext";
import ProductItem from "./ProductItem";
import CartSummary from "./CartSummary";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  const removeFormCart = (itemId) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId));
  };

  const value = { cartItems, addToCart, removeFormCart };
  return (
    <LanguageContext.Provider value={language}>
      <button onClick={toggleLanguage}>
        switch to {language === "en" ? "Spanish" : "English"}
      </button>
      <Greeting />
    </LanguageContext.Provider>
  );
}

export default App;
