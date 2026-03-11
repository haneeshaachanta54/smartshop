import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login(){

const navigate = useNavigate();

const [login,setLogin] = useState({
email:"",
password:""
});

const [error,setError] = useState("");

const handleChange = (e)=>{
setLogin({...login,[e.target.name]:e.target.value});
};

const handleLogin = ()=>{

/* GET ALL REGISTERED USERS */

const users = JSON.parse(localStorage.getItem("users")) || [];

/* CHECK IF USER EXISTS */

const validUser = users.find(
user =>
user.email === login.email &&
user.password === login.password
);

/* LOGIN SUCCESS */

if(validUser){

navigate("/home");

}else{

setError("Invalid email or password");

}

};

return(

<div className="auth-container">

<div className="auth-box">

{/* LEFT IMAGE */}

<div className="auth-image">

<div className="auth-overlay">

<h1 className="auth-title">Welcome Back</h1>

<p className="auth-subtitle">
Login to continue shopping
</p>

</div>

</div>

{/* LOGIN FORM */}

<div className="auth-form">

<h2>Login</h2>

<input
name="email"
placeholder="Email"
onChange={handleChange}
/>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
/>

<p className="error">{error}</p>

<button onClick={handleLogin}>
Login
</button>

<p>
Don't have an account?
<Link to="/"> Register</Link>
</p>

</div>

</div>

</div>

)

}

export default Login;