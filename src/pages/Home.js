import { Link } from "react-router-dom"

function Home(){
return(

<div>

{/* HERO CAROUSEL */}

<div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">

<div className="carousel-inner">

<div className="carousel-item active">

<img
src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da"
className="d-block w-100"
style={{height:"500px", objectFit:"cover"}}
alt="shopping"
/>

<div className="carousel-caption">
<h1>Welcome to Smart Shop 🛍️</h1>
<p>Discover the best deals everyday</p>

<Link to="/products" className="btn btn-warning btn-lg">
Shop Now
</Link>

</div>
</div>


<div className="carousel-item">

<img
src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
className="d-block w-100"
style={{height:"500px", objectFit:"cover"}}
alt="fashion"
/>

<div className="carousel-caption">
<h1>Latest Fashion Trends</h1>
<p>Upgrade your style with new arrivals</p>

<Link to="/products" className="btn btn-light btn-lg">
Explore
</Link>

</div>
</div>


<div className="carousel-item">

<img
src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZWxlY3Ryb25pY3N8ZW58MHx8MHx8fDA%3D"
className="d-block w-100"
style={{height:"500px", objectFit:"cover"}}
alt="electronics"
/>

<div className="carousel-caption">
<h1>Best Electronics Deals</h1>
<p>Top gadgets at amazing prices</p>

<Link to="/products" className="btn btn-success btn-lg">
Shop Electronics
</Link>

</div>
</div>

</div>

<button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
<span className="carousel-control-prev-icon"></span>
</button>

<button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
<span className="carousel-control-next-icon"></span>
</button>

</div>


{/* FEATURED CATEGORIES */}

<div className="container my-5">

<h2 className="text-center mb-4">Shop by Category</h2>

<div className="row text-center">

<div className="col-md-4">
<div className="card shadow">
<img
src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
className="card-img-top"
style={{height:"200px", objectFit:"cover"}}
alt="Electronics"/>
<div className="card-body">
<h5>Electronics</h5>
<Link to="/products" className="btn btn-primary">
Shop
</Link>
</div>
</div>
</div>

<div className="col-md-4">
<div className="card shadow">
<img
src="https://images.unsplash.com/photo-1521334884684-d80222895322"
className="card-img-top"
style={{height:"200px", objectFit:"cover"}}
alt="fashion"/>
<div className="card-body">
<h5>Fashion</h5>
<Link to="/products" className="btn btn-primary">
Shop
</Link>
</div>
</div>
</div>

<div className="col-md-4">
<div className="card shadow">
<img
src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
className="card-img-top"
style={{height:"200px", objectFit:"cover"}}
alt="Accessories"/>
<div className="card-body">
<h5>Accessories</h5>
<Link to="/products" className="btn btn-primary">
Shop
</Link>
</div>
</div>
</div>

</div>

</div>


{/* PROMO BANNER */}

<div className="bg-dark text-white text-center p-5">

<h2>🔥 Mega Sale - Up to 50% OFF</h2>
<p>Grab the best deals before the offer ends</p>

<Link to="/products" className="btn btn-warning btn-lg">
Shop Deals
</Link>

</div>


{/* WHY CHOOSE US */}

{/* WHY SHOP WITH US */}

<div className="why-section py-5">

<div className="container">

<h2 className="text-center why-title mb-5">Why Shop With Us</h2>

<div className="row text-center">

<div className="col-md-4 mb-4">
<div className="why-card p-4">
<div className="why-icon">🚚</div>
<h4>Free Delivery</h4>
<p>Fast and secure delivery to your doorstep.</p>
</div>
</div>

<div className="col-md-4 mb-4">
<div className="why-card p-4">
<div className="why-icon">💳</div>
<h4>Secure Payment</h4>
<p>Multiple safe payment options available.</p>
</div>
</div>

<div className="col-md-4 mb-4">
<div className="why-card p-4">
<div className="why-icon">⭐</div>
<h4>Best Quality</h4>
<p>Top rated products from trusted brands.</p>
</div>
</div>

</div>

</div>

</div>

{/* CONTACT / NEWSLETTER */}

{/* CONTACT SECTION */}

{/* BEAUTIFUL CONTACT SECTION */}

<div className="contact-section py-5">

<div className="container">

<h2 className="text-center contact-title mb-5">Need Help? Contact Us</h2>

<div className="row justify-content-center">

<div className="col-md-4 mb-4">
<div className="contact-box text-center p-4">
<div className="contact-icon">📞</div>
<h4>Call Us</h4>
<p className="contact-info">+91 0000000000</p>
<p>Mon - Sat (9AM - 7PM)</p>
</div>
</div>

<div className="col-md-4 mb-4">
<div className="contact-box text-center p-4">
<div className="contact-icon">📧</div>
<h4>Email Support</h4>
<p className="contact-info">support@smartshop.com</p>
<p>We reply within 24 hours</p>
</div>
</div>

<div className="col-md-4 mb-4">
<div className="contact-box text-center p-4">
<div className="contact-icon">📍</div>
<h4>Our Location</h4>
<p className="contact-info">Andhra Pradesh, India</p>
<p>Visit our store anytime</p>
</div>
</div>

</div>

</div>

</div>

</div>

)
}

export default Home