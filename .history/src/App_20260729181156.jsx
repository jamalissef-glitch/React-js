import React, { useState } from "react";
import CartContext from "./CartContext";
import ProductItem from "./ProductItem";
import CartSummary from "./CartSummary";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  // Waxaa loo saxay in lagu saaro Index halkii lagu saari lahaa ID oo kaliya
  const removeFromCart = (indexToRemove) => {
    setCartItems(cartItems.filter((_, index) => index !== indexToRemove));
  };

  const value = { cartItems, addToCart, removeFromCart };

  return (
    <CartContext.Provider value={value}>
      <ProductItem itemId={1} itemName="Widget" price={25.99} />
      <ProductItem itemId={2} itemName="Gadget" price={19.99} />
      <CartSummary />
    </CartContext.Provider>
  );
}

export default App;
