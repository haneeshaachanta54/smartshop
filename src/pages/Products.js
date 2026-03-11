import { useState, useEffect } from "react"
import axios from "axios"
import ProductCard from "../components/ProductCard"

function Products(){

const [products, setProducts] = useState([])

useEffect(()=>{

axios.get("https://fakestoreapi.com/products")
.then(res => setProducts(res.data))

},[])

return(

<div className="products-page">

{/* HEADER */}

<div className="products-header">
<h1>🛍 Explore Our Products</h1>
<p>Discover the best products at amazing prices</p>
</div>

{/* PRODUCTS GRID */}

<div className="container">

<div className="products-grid">

{products.map(product => (

<ProductCard key={product.id} product={product}/>

))}

</div>

</div>

</div>

)

}

export default Products