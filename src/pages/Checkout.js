import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout(){

const { cart } = useContext(CartContext);
const navigate = useNavigate();

const [form,setForm] = useState({
name:"",
email:"",
phone:"",
address:"",
city:"",
postal:""
});

const [errors,setErrors] = useState({});

const subtotal = cart.reduce((sum,item)=>
sum + item.price * item.quantity ,0);

const delivery = 5;
const total = subtotal + delivery;

/* HANDLE INPUT */

const handleChange = (e)=>{
setForm({...form,[e.target.name]:e.target.value});
};

/* VALIDATION */

const validate = ()=>{

let newErrors = {};

if(!form.name) newErrors.name="Name is required";
if(!form.email) newErrors.email="Email is required";
if(!form.phone) newErrors.phone="Phone is required";
if(!form.address) newErrors.address="Address is required";
if(!form.city) newErrors.city="City is required";
if(!form.postal) newErrors.postal="Postal code required";

setErrors(newErrors);

return Object.keys(newErrors).length === 0;
};

/* PLACE ORDER */

const handleOrder = ()=>{

if(validate()){
navigate("/order-confirmation");
}

};

return(

<div className="container checkout-page">

<h2 className="checkout-title">Checkout</h2>

<div className="row">

{/* BILLING FORM */}

<div className="col-md-7">

<div className="checkout-form">

<h4>Billing Details</h4>

<input
type="text"
name="name"
placeholder="Full Name"
className="form-control"
onChange={handleChange}
/>
<p className="error">{errors.name}</p>

<input
type="email"
name="email"
placeholder="Email Address"
className="form-control"
onChange={handleChange}
/>
<p className="error">{errors.email}</p>

<input
type="text"
name="phone"
placeholder="Phone Number"
className="form-control"
onChange={handleChange}
/>
<p className="error">{errors.phone}</p>

<input
type="text"
name="address"
placeholder="Address"
className="form-control"
onChange={handleChange}
/>
<p className="error">{errors.address}</p>

<div className="row">

<div className="col-md-6">

<input
type="text"
name="city"
placeholder="City"
className="form-control"
onChange={handleChange}
/>

<p className="error">{errors.city}</p>

</div>

<div className="col-md-6">

<input
type="text"
name="postal"
placeholder="Postal Code"
className="form-control"
onChange={handleChange}
/>

<p className="error">{errors.postal}</p>

</div>

</div>

{/* PAYMENT */}

<h5 className="mt-3">Payment Method</h5>

<div className="payment-options">



<label>
<input type="radio" name="payment"/> Cash on Delivery
</label>

</div>

<button
className="btn btn-success place-order-btn"
onClick={handleOrder}
>

Place Order

</button>

</div>

</div>

{/* ORDER SUMMARY */}

<div className="col-md-5">

<div className="order-summary">

<h4>Order Summary</h4>

<hr/>

{cart.map(item=>(
<div className="summary-item" key={item.id}>

<span>{item.title.substring(0,20)}...</span>

<span>
${(item.price * item.quantity).toFixed(2)}
</span>

</div>
))}

<hr/>

<p className="summary-row">
<span>Subtotal</span>
<span>${subtotal.toFixed(2)}</span>
</p>

<p className="summary-row">
<span>Delivery</span>
<span>${delivery.toFixed(2)}</span>
</p>

<h5 className="summary-total">
<span>Total</span>
<span>${total.toFixed(2)}</span>
</h5>

</div>

</div>

</div>

</div>

)

}

export default Checkout;