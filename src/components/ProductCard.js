import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import { CartContext } from "../context/CartContext";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function ProductCard({ product }) {

const { favorites, toggleFavorite } = useContext(FavoritesContext);
const { addToCart } = useContext(CartContext);

const navigate = useNavigate();

const isFavorite = favorites.some(item => item.id === product.id);

const handleFavorite = (e) => {
e.stopPropagation();
toggleFavorite(product);
};

const handleAddCart = (e) => {
e.stopPropagation();
addToCart(product);
navigate("/cart");
};

return(

<div className="product-card">

{/* FAVORITE ICON */}

<span
className="favorite-icon"
onClick={handleFavorite}
>

{isFavorite ? (
<FaHeart className="heart-filled"/>
) : (
<FaRegHeart className="heart-empty"/>
)}

</span>

{/* PRODUCT LINK */}

<Link to={`/product/${product.id}`} className="product-link">

<div className="product-img">
<img src={product.image} alt={product.title}/>
</div>

<div className="card-body">

<h6>{product.title}</h6>

<p className="product-price">${product.price}</p>

</div>

</Link>

{/* ADD TO CART */}

<div className="card-footer text-center">

<button
className="btn btn-primary product-btn"
onClick={handleAddCart}
>

Add to Cart

</button>

</div>

</div>

)

}

export default ProductCard;