
// initial state with an epmty arrays for product 
const ShopingCart = () => {
 const [products, setProducts] = useState([]);
 const [productName, setProductName] = useState('')
 const [productPrice, setProductPrice] = useState('')

 const handleAddProduct = () => {
  if (productName.trim() !== '' && productPrice.trim() !== '') {
   const newProduct = {
    id: Date.now(),
    name: productName.trim(),
    price: parseFloat(productPrice),
    quantity: 1,
   };
   
   setProducts([...products, newProduct]);
   setProductName('')
   setProductPrice('')

   }

 }

 
}