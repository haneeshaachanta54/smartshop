import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import ProductCard from "../components/ProductCard";
import { FaHeart } from "react-icons/fa";

function Favorites(){

const { favorites } = useContext(FavoritesContext);

return(

<div className="favorites-page">

{/* HEADER */}

<div className="favorites-header">

<h1>
<FaHeart className="fav-title-icon"/> Your Favorites
</h1>

<p>Your liked products are saved here</p>

</div>

{/* FAVORITES GRID */}

<div className="container">

{favorites.length === 0 ? (

<div className="empty-fav">

<h3>No favorites yet ❤️</h3>

<p>Click the heart icon on products to add them here</p>

</div>

) : (

<div className="favorites-grid">

{favorites.map(product => (

<ProductCard key={product.id} product={product}/>

))}

</div>

)}

</div>

</div>

)

}

export default Favorites