import React, { useContext } from "react";

import CartContext from "./CartContext";
import { func } from "prop-types";

function CartSummary() {
  const { cartItems, removeFromCart } = useContext(CartContext);
}
