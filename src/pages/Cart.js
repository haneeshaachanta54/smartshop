import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

function Cart(){

const { cart,increaseQty,decreaseQty,removeFromCart } = useContext(CartContext);

const total = cart.reduce((sum,item)=>
sum + item.price * item.quantity ,0);

if(cart.length === 0){

return(

<div className="empty-cart">

<h2>Your Cart is Empty 🛒</h2>

<p>Add some products to your cart</p>

<Link to="/products" className="btn btn-primary">
Shop Now
</Link>

</div>

)

}

return(

<div className="container cart-page">

<h2 className="cart-title">Shopping Cart</h2>

<div className="row">

{/* CART ITEMS */}

<div className="col-md-8">

{cart.map(item=>(


<div className="cart-product" key={item.id}>
<img src={item.image} alt={item.title}/>

<div className="cart-info">

<h6>{item.title}</h6>

<p className="cart-price">
${item.price}
</p>

<div className="qty-controls">

<button
onClick={()=>decreaseQty(item.id)}
className="btn btn-sm btn-secondary"
>
-
</button>

<span>{item.quantity}</span>

<button
onClick={()=>increaseQty(item.id)}
className="btn btn-sm btn-secondary"
>
+
</button>

</div>

</div>

<button
className="btn btn-danger"
onClick={()=>removeFromCart(item.id)}
>

<FaTrash/>

</button>

</div>

))}

</div>

{/* CHECKOUT SUMMARY */}

<div className="col-md-4">

<div className="checkout-card">

<h4>Order Summary</h4>

<hr/>

<p>
Items:
<span>{cart.length}</span>
</p>

<p>
Subtotal:
<span>${total.toFixed(2)}</span>
</p>

<p>
Delivery:
<span>$5.00</span>
</p>

<h5>
Total:
<span>${(total+5).toFixed(2)}</span>
</h5>

<Link to="/checkout" className="btn btn-success w-100">
Proceed to Checkout
</Link>
</div>

</div>

</div>

</div>

)

}

export default Cart;