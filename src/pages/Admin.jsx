import React, { useState } from "react";

function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [pendingSellers, setPendingSellers] = useState([
    { id: 1, business: "ABC Traders", owner: "John Doe", email: "john@example.com", status: "pending" },
    { id: 2, business: "XYZ Supplies", owner: "Jane Smith", email: "jane@example.com", status: "pending" },
  ]);
  const [reviews, setReviews] = useState([
    { id: 1, seller: "ABC Traders", buyer: "Michael", rating: "★★★★☆", comment: "Good service, but delivery was slow.", reply: "" },
    { id: 2, seller: "XYZ Supplies", buyer: "Sarah", rating: "★★★★★", comment: "Excellent experience!", reply: "" },
  ]);

  // Login handler
  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "admin123") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid credentials. Try admin / admin123 for demo.");
    }
  };

  // Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
  };

  // Approve/Reject seller
  const updateSellerStatus = (id, status) => {
    setPendingSellers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  };

  // Reply to review
  const replyToReview = (id, text) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, reply: text } : r))
    );
  };

  return (
    <div className="admin-container">
      {!isLoggedIn ? (
        <form onSubmit={handleLogin} className="admin-login-form">
          <h2>Admin Login</h2>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
      ) : (
        <div className="admin-dashboard">
          <div className="dashboard-header">
            <h2>Admin Dashboard</h2>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>

          {/* Pending Sellers */}
          <div className="section">
            <h3>Pending Seller Registrations</h3>
            {pendingSellers.map((seller) => (
              <div key={seller.id} className="pending-item">
                {seller.status === "pending" ? (
                  <>
                    <strong>Business Name:</strong> {seller.business}<br />
                    <strong>Owner:</strong> {seller.owner}<br />
                    <strong>Email:</strong> {seller.email}<br />
                    <div className="actions">
                      <button onClick={() => updateSellerStatus(seller.id, "approved")}>Approve</button>
                      <button onClick={() => updateSellerStatus(seller.id, "rejected")}>Reject</button>
                    </div>
                  </>
                ) : (
                  <span style={{ color: seller.status === "approved" ? "green" : "red" }}>
                    Seller {seller.status.charAt(0).toUpperCase() + seller.status.slice(1)}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Reviews */}
          <div className="section">
            <h3>Reviews, Ratings & Comments</h3>
            {reviews.map((review) => (
              <div key={review.id} className="review-item">
                <strong>Seller:</strong> {review.seller}<br />
                <strong>Buyer:</strong> {review.buyer}<br />
                <strong>Rating:</strong> {review.rating}<br />
                <strong>Comment:</strong> {review.comment}<br />
                {review.reply ? (
                  <p style={{ color: "blue" }}>Replied: {review.reply}</p>
                ) : (
                  <div className="reply-box">
                    <input
                      type="text"
                      placeholder="Reply to comment..."
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && e.target.value.trim() !== "") {
                          replyToReview(review.id, e.target.value);
                        }
                      }}
                    />
                    <button onClick={() => {
                      const input = document.querySelector(
                        `.review-item:nth-child(${review.id}) input`
                      );
                      if (input.value.trim() !== "") replyToReview(review.id, input.value);
                    }}>
                      Reply
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
