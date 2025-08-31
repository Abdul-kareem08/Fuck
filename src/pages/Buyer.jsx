import React, { useState, useEffect } from "react";

function Buyer() {
  const [buyerEmail, setBuyerEmail] = useState("");
  const [emailSaved, setEmailSaved] = useState(false);
  const [paymentNumber, setPaymentNumber] = useState("");
  const [verifyResult, setVerifyResult] = useState(null);

  const registeredNumbers = ["0712345678", "0755555555", "0688888888"];

  useEffect(() => {
    const savedEmail = localStorage.getItem("buyerEmail");
    if (savedEmail) {
      setBuyerEmail(savedEmail);
      setEmailSaved(true);
    }
  }, []);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (buyerEmail.trim() === "") return;
    localStorage.setItem("buyerEmail", buyerEmail);
    setEmailSaved(true);
  };

  const handleVerifySeller = (e) => {
    e.preventDefault();
    if (registeredNumbers.includes(paymentNumber.trim())) {
      setVerifyResult({ text: "Seller-Verified", color: "green" });
    } else {
      setVerifyResult({ text: "Seller-Not-Found", color: "red" });
    }
  };

  const payNow = (sellerName) => {
    alert(`Proceeding to payment for ${sellerName}. (Demo only)`);
  };

  const trustedSellers = [
    {
      name: "Mary's Fashion",
      rating: "★★★★★",
      products: "Dresses, Shoes, Bags",
      location: "Dar es Salaam",
    },
    {
      name: "Juma Electronics",
      rating: "★★★★☆",
      products: "Phones, TVs, Accessories",
      location: "Arusha",
    },
    {
      name: "Fatma Groceries",
      rating: "★★★★☆",
      products: "Fruits, Vegetables, Spices",
      location: "Mwanza",
    },
  ];

  return (
    <div className="buyer-container">
      {!emailSaved ? (
        <div className="email-form-container">
          <form onSubmit={handleEmailSubmit}>
            <div className="form-group">
              <label htmlFor="buyerEmail">
                Enter your email to get updates and reminders:
              </label>
              <input
                type="email"
                id="buyerEmail"
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                required
                placeholder="your@email.com"
              />
            </div>
            <button type="submit" className="btn">
              Continue
            </button>
          </form>
        </div>
      ) : (
        <div className="main-content">
          <div className="welcome">
            Welcome! You can verify a seller or explore our trusted sellers.
            <br />
            <small>(You will receive updates and reminders at your email.)</small>
          </div>

          <div className="main-sections">
            <div className="section-box">
              <div className="section-title">1. Verify a Seller</div>
              <form onSubmit={handleVerifySeller}>
                <div className="form-group">
                  <label htmlFor="paymentNumber">
                    Enter Seller Payment Number:
                  </label>
                  <input
                    type="text"
                    id="paymentNumber"
                    value={paymentNumber}
                    onChange={(e) => setPaymentNumber(e.target.value)}
                    required
                    placeholder="e.g. 0712345678"
                  />
                </div>
                <button type="submit" className="btn">
                  Verify Seller
                </button>
              </form>
              {verifyResult && (
                <div style={{ color: verifyResult.color, marginTop: "8px" }}>
                  {verifyResult.text}
                </div>
              )}
            </div>

            <div className="section-box">
              <div className="section-title">2. Explore Trusted Sellers</div>
              <div className="trusted-sellers">
                {trustedSellers.map((seller, idx) => (
                  <div className="seller-card" key={idx}>
                    <span className="badge">Verified</span>
                    <div>
                      <strong>{seller.name}</strong>{" "}
                      <span className="rating">{seller.rating}</span>
                    </div>
                    <div className="seller-products">
                      Products: {seller.products}
                    </div>
                    <div className="seller-location">
                      Location: {seller.location}
                    </div>
                    <button
                      className="pay-btn"
                      onClick={() => payNow(seller.name)}
                    >
                      Pay Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Buyer;
