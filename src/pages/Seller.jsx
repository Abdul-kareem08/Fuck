import React, { useState } from "react";

function Seller() {
  const [view, setView] = useState("choose"); // choose, register, login, forgot, reviews
  const [afterRegister, setAfterRegister] = useState(false);

  // Handlers
  const showRegister = () => {
    setView("register");
    setAfterRegister(false);
  };

  const showLogin = () => {
    setView("login");
    setAfterRegister(false);
  };

  const showForgot = () => {
    setView("forgot");
    setAfterRegister(false);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setAfterRegister(true);
    setView("login");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setView("reviews");
    setAfterRegister(false);
  };

  const handleForgot = (e) => {
    e.preventDefault();
    alert("If this email exists, a password reset link will be sent.");
    setView("login");
  };

  return (
    <div className="container">
      <h2>Seller Section</h2>

      {view === "choose" && (
        <div className="switch-links">
          <button onClick={showRegister}>Register</button>
          <button onClick={showLogin}>Login</button>
        </div>
      )}

      {/* Registration Form */}
      {view === "register" && (
        <form onSubmit={handleRegister}>
          <h2>Seller Registration</h2>
          <label>Business Name</label>
          <input type="text" name="businessName" required />

          <label>Owner Name</label>
          <input type="text" name="ownerName" required />

          <label>Email Address</label>
          <input type="email" name="email" required />

          <label>Phone Number</label>
          <input type="tel" name="phone" required />

          <label>Business Identification Number</label>
          <input type="text" name="businessId" required />

          <label>Business Address</label>
          <textarea name="address" rows="2" required />

          <label>Create Password</label>
          <input type="password" name="password" required />

          <label>Confirm Password</label>
          <input type="password" name="confirmPassword" required />

          <button type="submit">Register</button>

          <div className="switch-links">
            Already have an account?{" "}
            <button type="button" onClick={showLogin}>
              Login
            </button>
          </div>
        </form>
      )}

      {afterRegister && (
        <div className="info">
          <strong>Note:</strong> Registration successful! Please wait for admin
          approval. Once approved, you can log in below.
        </div>
      )}

      {/* Login Form */}
      {view === "login" && (
        <form onSubmit={handleLogin}>
          <h2>Seller Login</h2>
          <label>Email Address</label>
          <input type="email" name="loginEmail" required />

          <label>Password</label>
          <input type="password" name="loginPassword" required />

          <button type="submit">Login</button>

          <button type="button" onClick={showForgot}>
            Forgot Password?
          </button>

          <div className="switch-links">
            Don't have an account?{" "}
            <button type="button" onClick={showRegister}>
              Register
            </button>
          </div>
        </form>
      )}

      {/* Forgot Password Form */}
      {view === "forgot" && (
        <form onSubmit={handleForgot}>
          <h2>Forgot Password</h2>
          <label>Enter your email address</label>
          <input type="email" name="forgotEmail" required />
          <button type="submit">Reset Password</button>

          <div className="switch-links">
            <button type="button" onClick={showLogin}>
              Back to Login
            </button>
          </div>
        </form>
      )}

      {/* Reviews */}
      {view === "reviews" && (
        <div className="reviews">
          <h3>Buyer Reviews & Ratings</h3>
          <div className="review">
            <strong>John Doe</strong> <span className="rating">★★★★★</span>
            <p>Great seller, fast delivery and honest communication!</p>
          </div>
          <div className="review">
            <strong>Jane Smith</strong> <span className="rating">★★★★☆</span>
            <p>Good experience overall, would buy again.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Seller;
