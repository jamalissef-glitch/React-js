
import { useState } from "react";

// initial state with an epmty arrays for product 
const ShoppingCart = () => {
 const [products, setProducts] = useState([]);
 const [productName, setProductName] = useState('')
 const [productPrice, setProductPrice] = useState('')

//  funtion adding a new arrays 


 const handleAddProduct = () => {
  if (productName.trim() !== '' && productPrice.trim() !== '') {
   const newProduct = {
    id: Date.now(),
    name: productName.trim(),
    price: parseFloat(productPrice),
    quantity: 1,
   };
   
  //  update states imutible by creatinf quantitiy 
   setProducts([...products, newProduct]);
   setProductName('')
   setProductPrice('')

   }

 }

//  function to handle increasing quantity 

const increasingQauntity = (id) => {
  const updateProducts = product.map ((product) =>
    product.id ===id
  ? {...product, qauntity: product.quantity + 1}
      : product
    )
}
  setProducts(updateProducts);
}

export default ShoppingCart;