import React, { useState } from "react";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      alert("Please fill in all fields.");
      return;
    }
    // Redirect directly to the dashboard app running on port 3001 (or 3000 if port 3001 is not active)
    window.location.href = "http://localhost:3001";
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "75vh" }}>
      <div className="card p-5 shadow-sm border" style={{ width: "100%", maxWidth: "450px" }}>
        <h2 className="text-center mb-4 fw-bold" style={{ color: "#2d3748" }}>Open an Account</h2>
        <p className="text-muted text-center mb-4">Start your investment journey today with Zerodha.</p>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ fontSize: "14px" }}>Full Name</label>
            <input 
              type="text" 
              className="form-control p-2" 
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ fontSize: "14px" }}>Email address</label>
            <input 
              type="email" 
              className="form-control p-2" 
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="form-label fw-semibold" style={{ fontSize: "14px" }}>Password</label>
            <input 
              type="password" 
              className="form-control p-2" 
              placeholder="Create secure password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-100 p-2 fs-6">
            Register & Continue
          </button>
        </form>
        
        <div className="text-center mt-4">
          <span className="text-muted" style={{ fontSize: "13px" }}>
            Already have an account? <a href="http://localhost:3001" className="text-decoration-none fw-semibold">Login here</a>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Signup;
