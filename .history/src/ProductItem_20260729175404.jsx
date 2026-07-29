import React, { useContext } from "react";
import CartContext from "./CartContext";

function ProductItem({ itemId, itemName, price }) {
  const { addTocart } = useContext(CartContext);

  const handleAdd = () => {
    addTocart({ id: itemId, name: itemName, price });
  };
}
