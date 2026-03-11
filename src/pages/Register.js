import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register(){

const navigate = useNavigate();

const [user,setUser] = useState({
name:"",
email:"",
password:""
});

const [errors,setErrors] = useState({});

const handleChange=(e)=>{
setUser({...user,[e.target.name]:e.target.value});
};

const validate=()=>{

let newErrors={};

if(!user.name) newErrors.name="Name required";
if(!user.email) newErrors.email="Email required";
if(!user.password) newErrors.password="Password required";

setErrors(newErrors);

return Object.keys(newErrors).length===0;

};

const handleRegister=()=>{

if(validate()){

/* GET EXISTING USERS */

let users = JSON.parse(localStorage.getItem("users")) || [];

/* CHECK DUPLICATE EMAIL */

const emailExists = users.some(
u => u.email === user.email
);

if(emailExists){

alert("Email already registered");

return;

}

/* ADD NEW USER */

users.push(user);

/* SAVE BACK TO LOCAL STORAGE */

localStorage.setItem("users", JSON.stringify(users));

alert("Registration Successful!");

navigate("/login");

}

};

return(

<div className="auth-container">

<div className="auth-box">

{/* LEFT IMAGE */}

<div className="auth-image">

<div className="auth-overlay">

<h1 className="auth-title">Smart Shop</h1>

<p className="auth-subtitle">
Discover Amazing Deals <br/>
Shop Smart. Live Better.
</p>

</div>

</div>

{/* FORM */}

<div className="auth-form">

<h2>Create Account</h2>

<input
name="name"
placeholder="Full Name"
onChange={handleChange}
/>
<p className="error">{errors.name}</p>

<input
name="email"
placeholder="Email"
onChange={handleChange}
/>
<p className="error">{errors.email}</p>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
/>
<p className="error">{errors.password}</p>

<button onClick={handleRegister}>
Register
</button>

<p>
Already have an account?
<Link to="/login"> Login</Link>
</p>

</div>

</div>

</div>

)

}

export default Register;