import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <div className="col-12 d-flex justify-content-center mb-5 mt-2">
          <svg width="650" height="280" viewBox="0 0 650 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{maxWidth: '100%', height: 'auto'}}>
            <line x1="50" y1="40" x2="600" y2="40" stroke="#f4f4f5" strokeWidth="1.5"/>
            <line x1="50" y1="100" x2="600" y2="100" stroke="#f4f4f5" strokeWidth="1.5"/>
            <line x1="50" y1="160" x2="600" y2="160" stroke="#f4f4f5" strokeWidth="1.5"/>
            <line x1="50" y1="220" x2="600" y2="220" stroke="#e4e4e7" strokeWidth="2"/>
            
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#387ed1" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#387ed1" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            
            <path d="M 50 220 L 50 170 Q 120 140 190 180 T 330 100 T 470 60 L 600 80 L 600 220 Z" fill="url(#chartGradient)" />
            
            <path d="M 50 170 Q 120 140 190 180 T 330 100 T 470 60 L 600 80" stroke="#387ed1" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
            
            <circle cx="190" cy="180" r="5" fill="#387ed1"/>
            <circle cx="190" cy="180" r="10" stroke="#387ed1" strokeWidth="2.5" strokeOpacity="0.2"/>
            
            <circle cx="330" cy="100" r="5" fill="#387ed1"/>
            <circle cx="330" cy="100" r="10" stroke="#387ed1" strokeWidth="2.5" strokeOpacity="0.2"/>
            
            <circle cx="470" cy="60" r="6" fill="#387ed1"/>
            <circle cx="470" cy="60" r="12" stroke="#387ed1" strokeWidth="2.5" strokeOpacity="0.3"/>
            
            <rect x="80" y="190" width="16" height="30" rx="3.5" fill="#eaeaea" />
            <rect x="140" y="170" width="16" height="50" rx="3.5" fill="#eaeaea" />
            <rect x="230" y="150" width="16" height="70" rx="3.5" fill="#387ed1" fillOpacity="0.35" />
            <rect x="290" y="120" width="16" height="100" rx="3.5" fill="#eaeaea" />
            <rect x="380" y="110" width="16" height="110" rx="3.5" fill="#eaeaea" />
            <rect x="440" y="80" width="16" height="140" rx="3.5" fill="#387ed1" fillOpacity="0.35" />
            <rect x="530" y="90" width="16" height="130" rx="3.5" fill="#eaeaea" />
          </svg>
        </div>
        <h1 className="mt-5">Invest in everything</h1>
        <p>
          Online platform to invest in stocks, derivatives, mutual funds, and
          more
        </p>
        <Link
          to="/signup"
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Hero;
