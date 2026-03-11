import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaBoxOpen, FaSignOutAlt, FaBars } from "react-icons/fa";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";

function Navbar(){

const { cart } = useContext(CartContext);
const navigate = useNavigate();

const [isMobile,setIsMobile] = useState(window.innerWidth < 768);
const [menuOpen,setMenuOpen] = useState(false);

useEffect(()=>{

const handleResize = ()=>{
setIsMobile(window.innerWidth < 768);
};

window.addEventListener("resize",handleResize);

return ()=> window.removeEventListener("resize",handleResize);

},[]);

/* LOGOUT */

const handleLogout = ()=>{
localStorage.removeItem("user");
navigate("/login");
};

return(

<nav className="navbar custom-navbar">

<div className="container nav-container" style={{position:"relative"}}>

{/* LOGO */}

<Link to="/home" className="logo-img">
<img src="/logo.png" alt="logo"/>
</Link>

{/* HAMBURGER FOR MOBILE */}

{isMobile && (

<div
style={{
fontSize:"24px",
cursor:"pointer",
color:"white"
}}
onClick={()=>setMenuOpen(!menuOpen)}
>

<FaBars/>

</div>

)}

{/* DESKTOP MENU */}

{!isMobile && (

<div className="nav-menu">

<Link className="nav-item" to="/products">
<FaBoxOpen className="nav-icon"/>
<span>Products</span>
</Link>

<Link className="nav-item" to="/favorites">
<FaHeart className="nav-icon"/>
<span>Favorites</span>
</Link>

<Link className="nav-item cart-item" to="/cart">

<div className="cart-icon-wrapper">

<FaShoppingCart className="nav-icon"/>

{cart.length > 0 && (

<span className="cart-badge">
{cart.reduce((total,item)=> total + item.quantity,0)}
</span>

)}

</div>

<span>Cart</span>

</Link>

<div className="nav-item logout-item" onClick={handleLogout}>
<FaSignOutAlt className="nav-icon"/>
<span>Logout</span>
</div>

</div>

)}

{/* MOBILE DROPDOWN */}

{isMobile && menuOpen && (

<div
style={{
position:"absolute",
top:"60px",
right:"0",
background:"white",
boxShadow:"0 4px 10px rgba(0,0,0,0.1)",
borderRadius:"8px",
width:"160px",
padding:"10px 0",
zIndex:"1000"
}}
>

<Link to="/products" style={menuItemStyle}>Products</Link>

<Link to="/favorites" style={menuItemStyle}>Favorites</Link>

<Link to="/cart" style={menuItemStyle}>
Cart ({cart.reduce((t,i)=>t+i.quantity,0)})
</Link>

<div onClick={handleLogout} style={menuItemStyle}>
Logout
</div>

</div>

)}

</div>

</nav>

)

}

const menuItemStyle = {
display:"block",
padding:"10px 16px",
textDecoration:"none",
color:"#333",
fontSize:"14px",
cursor:"pointer"
};

export default Navbar;