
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

  const increaseQauntity = (id) => {
    const updateProducts = products.map((product) =>
      product.id === id
        ? { ...product, qauntity: product.quantity + 1 }
        : product
    )
     setProducts(updateProducts);
  }
 
};


// function to handle decreasing quantity

const decreaseQauntity = (id) => {
  const updateProducts = products.map((product) =>
    product.id === id && product.quantity > 1
      ? { ...product, qauntity: product.qauntity - 1 }
      :product
  )
  setProducts(updateProducts);
}

// function removing product

const removeProduct = (id) => {
  const updateProducts = products.filter((product) => product.id !== id)
  setProducts(updateProducts)
}

// calculating products

const totalPrice = products.reduce(
  (total, product) => total + product.price * product.qauntity, 0
);

return (
  <div>
    <h2>Shopping Cart</h2>
    <div>
      <h3>Add a new product</h3>
      <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="Product Name" />

      <input type="number" min="0" step="0.01" value={productPrice} onChange={(e) => setProductPrice(e.target.value)} />
      <button onClick={handleAddProduct}>Add to cart </button>
    </div>
    
    {product.length} `{'>'}` 0 ?(
    <div>
      <h3>Products in cart</h3>
      <ul>
        {product.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> - ${product.price.toFixed(2)}
            <div>
              Qauntity: 
              <button onClick={() => decreaseQauntity(product.id)}>-</button>
              <button onClick={()=> increaseQauntity(product.id)}>+</button>
            </div>
            <button onClick={() => removeProduct(product.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <h4>Total Price : ${totalPrice.toFixed(2)}</h4>
    </div>
    ) : (
    <p>The cart is empty</p>
    )
     </div>
)
}
export default ShoppingCart;