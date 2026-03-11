import { useParams, useNavigate } from "react-router-dom"
import { useState,useEffect,useContext } from "react"
import axios from "axios"
import { CartContext } from "../context/CartContext"
import { FaArrowLeft } from "react-icons/fa"

function ProductDetails(){

const { id } = useParams()

const navigate = useNavigate()

const { addToCart } = useContext(CartContext)

const [product,setProduct] = useState(null)

useEffect(()=>{

axios.get(`https://fakestoreapi.com/products/${id}`)
.then(res => setProduct(res.data))

},[id])


if(!product){
return <h3 className="text-center mt-5">Loading...</h3>
}


const handleAddCart = () => {
addToCart(product)
navigate("/cart")
}


return(

<div className="container product-details-page">

{/* BACK BUTTON */}

<button
className="btn btn-secondary back-btn"
onClick={()=>navigate(-1)}
>

<FaArrowLeft/> Back

</button>


<div className="row">

{/* IMAGE */}

<div className="col-md-5 product-details-img">

<img src={product.image} alt={product.title}/>

</div>


{/* PRODUCT INFO */}

<div className="col-md-7 product-details-info">

<h2>{product.title}</h2>

<p className="product-details-price">
${product.price}
</p>

<p className="product-details-desc">
{product.description}
</p>

<p className="product-rating">
⭐ {product.rating.rate} ({product.rating.count} reviews)
</p>


<button
className="btn btn-primary add-cart-btn"
onClick={handleAddCart}
>

Add to Cart

</button>

</div>

</div>

</div>

)

}

export default ProductDetails