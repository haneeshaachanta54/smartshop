import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

function OrderConfirmation(){

return(

<div className="confirmation-page">

<div className="confirmation-card">

<FaCheckCircle className="success-icon"/>

<h1>Order Placed Successfully!</h1>

<p>
Thank you for shopping with <strong>Smart Shop</strong>.
Your order has been confirmed and will be delivered soon.
</p>

<div className="order-info">

<p>
<span>Order ID:</span>
<strong>#SS2024</strong>
</p>

<p>
<span>Status:</span>
<strong>Processing</strong>
</p>

<p>
<span>Delivery:</span>
<strong>3 - 5 Business Days</strong>
</p>

</div>

<div className="confirmation-buttons">

<Link to="/products" className="btn btn-primary">
Continue Shopping
</Link>

<Link to="/" className="btn btn-outline-secondary">
Go Home
</Link>

</div>

</div>

</div>

)

}

export default OrderConfirmation;