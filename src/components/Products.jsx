import { useState } from 'react'

const Products = () => {
    const [productName, setProductName] = useState('')
    const [productPrice , setProductPrice] = useState('')
    const [productDescription , setPoductDescription] = useState('')
    const [productImage , setProductImage] = useState('')
    const [allproducts, setAllProducts] = useState([])

    const addProducts = () => {
        let newProduct = {productName, productPrice, productDescription, productImage}
        setAllProducts([...allproducts, newProduct])
        console.log(allproducts);
        document.getElementById('show').innerHTML   
    }

    return (
        <>
            <h1>Mini Mart</h1>
            <p>Welcome to the Mini Mart! Your one-stop shop for all your needs.</p>
            <input type="text" placeholder='Product Name'  onChange={(e) => setProductName(e.target.value)}/>
            <input type="number" placeholder='Product Price'  onChange={(e) => setProductPrice(e.target.value)}/>
            <input type="text" placeholder='Product Description' onChange={(e) => setPoductDescription(e.target.value)} />
            <input type="text" placeholder='Product Image URL'  onChange={(e) => setProductImage (e.target.value)}/>
            <button onClick={addProducts}>Add Product</button>

            <hr />
            <div id='show'></div>

        </>
    )
}

export default Products