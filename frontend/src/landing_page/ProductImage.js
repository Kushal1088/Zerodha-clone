import React from "react";

export function ProductImage({ name, width = "100%", height = "auto" }) {
  const svgHeight = height !== "auto" ? height : undefined;

  switch (name) {
    case "Kite":
      return (
        <svg viewBox="0 0 500 350" width={width} height={svgHeight} className="shadow-sm rounded border bg-white p-2">
          {/* Laptop display frame */}
          <rect x="50" y="30" width="400" height="250" rx="10" fill="#2d3748" />
          <rect x="60" y="40" width="380" height="230" rx="4" fill="#ffffff" />
          {/* Laptop keyboard base */}
          <rect x="20" y="280" width="460" height="20" rx="5" fill="#a0aec0" />
          <rect x="190" y="280" width="120" height="6" fill="#718096" />
          {/* Dashboard Watchlist */}
          <rect x="70" y="50" width="100" height="210" fill="#f7fafc" stroke="#e2e8f0" />
          <line x1="80" y1="70" x2="150" y2="70" stroke="#cbd5e0" strokeWidth="6" />
          <line x1="80" y1="90" x2="150" y2="90" stroke="#cbd5e0" strokeWidth="4" />
          <line x1="80" y1="110" x2="150" y2="110" stroke="#e53e3e" strokeWidth="4" />
          <line x1="80" y1="130" x2="150" y2="130" stroke="#38a169" strokeWidth="4" />
          <line x1="80" y1="150" x2="150" y2="150" stroke="#cbd5e0" strokeWidth="4" />
          <line x1="80" y1="170" x2="150" y2="170" stroke="#e53e3e" strokeWidth="4" />
          {/* Chart Display */}
          <rect x="180" y="50" width="250" height="210" fill="#ffffff" stroke="#e2e8f0" />
          {/* Candlesticks */}
          <line x1="210" y1="90" x2="210" y2="150" stroke="#38a169" strokeWidth="2" />
          <rect x="205" y="100" width="10" height="35" fill="#38a169" />
          
          <line x1="240" y1="110" x2="240" y2="170" stroke="#e53e3e" strokeWidth="2" />
          <rect x="235" y="125" width="10" height="30" fill="#e53e3e" />
          
          <line x1="270" y1="70" x2="270" y2="130" stroke="#38a169" strokeWidth="2" />
          <rect x="265" y="80" width="10" height="40" fill="#38a169" />

          <line x1="300" y1="100" x2="300" y2="190" stroke="#e53e3e" strokeWidth="2" />
          <rect x="295" y="120" width="10" height="50" fill="#e53e3e" />

          {/* Grid lines */}
          <line x1="180" y1="100" x2="430" y2="100" stroke="#edf2f7" strokeWidth="1" />
          <line x1="180" y1="150" x2="430" y2="150" stroke="#edf2f7" strokeWidth="1" />
          <line x1="180" y1="200" x2="430" y2="200" stroke="#edf2f7" strokeWidth="1" />

          {/* Trend line */}
          <path d="M 210 115 L 240 140 L 270 100 L 300 145 L 340 90 L 380 70 L 420 85" fill="none" stroke="#3182ce" strokeWidth="3" />
        </svg>
      );
      
    case "Console":
      return (
        <svg viewBox="0 0 500 350" width={width} height={svgHeight} className="shadow-sm rounded border bg-white p-2">
          {/* Main Console Dashboard container */}
          <rect x="30" y="20" width="440" height="310" rx="8" fill="#f7fafc" stroke="#e2e8f0" strokeWidth="2" />
          <rect x="30" y="20" width="440" height="45" rx="8" fill="#2d3748" />
          {/* Dashboard title text */}
          <text x="50" y="48" fontFamily="'Inter', sans-serif" fontWeight="600" fontSize="14" fill="#ffffff">Console Portfolio</text>
          
          {/* Summary KPI Cards */}
          <rect x="50" y="80" width="110" height="70" rx="4" fill="#ffffff" stroke="#e2e8f0" />
          <text x="60" y="100" fontFamily="sans-serif" fontSize="10" fill="#a0aec0">Equity Value</text>
          <text x="60" y="125" fontFamily="sans-serif" fontWeight="700" fontSize="14" fill="#2d3748">₹12,45,280</text>
          <text x="60" y="142" fontFamily="sans-serif" fontSize="9" fill="#48bb78">+12.4%</text>

          <rect x="175" y="80" width="110" height="70" rx="4" fill="#ffffff" stroke="#e2e8f0" />
          <text x="185" y="100" fontFamily="sans-serif" fontSize="10" fill="#a0aec0">Mutual Funds</text>
          <text x="185" y="125" fontFamily="sans-serif" fontWeight="700" fontSize="14" fill="#2d3748">₹4,12,050</text>
          <text x="185" y="142" fontFamily="sans-serif" fontSize="9" fill="#48bb78">+8.2%</text>

          <rect x="300" y="80" width="150" height="70" rx="4" fill="#ffffff" stroke="#e2e8f0" />
          <text x="310" y="100" fontFamily="sans-serif" fontSize="10" fill="#a0aec0">Recent Orders (CNC)</text>
          <line x1="310" y1="115" x2="430" y2="115" stroke="#edf2f7" strokeWidth="4" />
          <line x1="310" y1="125" x2="390" y2="125" stroke="#edf2f7" strokeWidth="4" />
          <line x1="310" y1="135" x2="410" y2="135" stroke="#edf2f7" strokeWidth="4" />

          {/* Bar Chart & Pie Chart */}
          <rect x="50" y="165" width="235" height="150" rx="4" fill="#ffffff" stroke="#e2e8f0" />
          <text x="60" y="185" fontFamily="sans-serif" fontWeight="600" fontSize="11" fill="#4a5568">Monthly Net Profit</text>
          <rect x="80" y="240" width="18" height="55" rx="2" fill="#e2e8f0" />
          <rect x="110" y="220" width="18" height="75" rx="2" fill="#3182ce" />
          <rect x="140" y="250" width="18" height="45" rx="2" fill="#e2e8f0" />
          <rect x="170" y="200" width="18" height="95" rx="2" fill="#3182ce" />
          <rect x="200" y="230" width="18" height="65" rx="2" fill="#e2e8f0" />
          <rect x="230" y="180" width="18" height="115" rx="2" fill="#48bb78" />

          {/* Pie/Donut Chart */}
          <rect x="300" y="165" width="150" height="150" rx="4" fill="#ffffff" stroke="#e2e8f0" />
          <text x="310" y="185" fontFamily="sans-serif" fontWeight="600" fontSize="11" fill="#4a5568">Asset Allocation</text>
          <circle cx="375" cy="245" r="40" fill="none" stroke="#e2e8f0" strokeWidth="16" />
          <circle cx="375" cy="245" r="40" fill="none" stroke="#3182ce" strokeWidth="16" strokeDasharray="160 250" strokeDashoffset="0" />
          <circle cx="375" cy="245" r="40" fill="none" stroke="#48bb78" strokeWidth="16" strokeDasharray="60 250" strokeDashoffset="-160" />
        </svg>
      );
      
    case "Coin":
      return (
        <svg viewBox="0 0 500 350" width={width} height={svgHeight} className="shadow-sm rounded border bg-white p-2">
          {/* Mobile phone mock */}
          <rect x="160" y="25" width="180" height="300" rx="24" fill="#1a202c" />
          <rect x="170" y="40" width="160" height="270" rx="14" fill="#ffffff" />
          <rect x="225" y="30" width="50" height="4" rx="2" fill="#718096" />
          {/* Phone Content */}
          <text x="185" y="70" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="16" fill="#387ed1">coin</text>
          <text x="185" y="85" fontFamily="sans-serif" fontSize="9" fill="#a0aec0">Direct Mutual Funds</text>

          {/* Asset Info Card */}
          <rect x="180" y="105" width="140" height="75" rx="8" fill="#ebf8ff" />
          <text x="190" y="125" fontFamily="sans-serif" fontSize="9" fill="#2b6cb0">Nippon India Large Cap</text>
          <text x="190" y="145" fontFamily="sans-serif" fontWeight="700" fontSize="13" fill="#2b6cb0">₹24,560.10</text>
          <text x="190" y="165" fontFamily="sans-serif" fontWeight="600" fontSize="10" fill="#48bb78">+18.32% CAGR</text>

          {/* Portfolio Distribution Sparkline */}
          <path d="M 185 240 Q 215 210 235 230 T 285 200 T 315 190" fill="none" stroke="#387ed1" strokeWidth="3" strokeLinecap="round" />
          <circle cx="315" cy="190" r="4" fill="#387ed1" />

          {/* Quick Buy Button */}
          <rect x="185" y="260" width="130" height="30" rx="6" fill="#387ed1" />
          <text x="225" y="278" fontFamily="'Inter', sans-serif" fontWeight="600" fontSize="11" fill="#ffffff">Invest Now</text>
        </svg>
      );
      
    case "Kite Connect API":
      return (
        <svg viewBox="0 0 500 350" width={width} height={svgHeight} className="shadow-sm rounded border bg-white p-2">
          {/* Code Editor Window */}
          <rect x="30" y="20" width="440" height="310" rx="8" fill="#1a202c" />
          <rect x="30" y="20" width="440" height="40" rx="8" fill="#2d3748" />
          
          {/* Window dots */}
          <circle cx="55" cy="40" r="5" fill="#e53e3e" />
          <circle cx="70" cy="40" r="5" fill="#ecc94b" />
          <circle cx="85" cy="40" r="5" fill="#48bb78" />
          <text x="110" y="45" fontFamily="monospace" fontSize="11" fill="#a0aec0">kite_connect_sample.js</text>

          {/* Code Text lines */}
          <text x="50" y="90" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
            <tspan fill="#ecc94b">const</tspan> KiteConnect = <tspan fill="#3182ce">require</tspan>(<tspan fill="#48bb78">"kiteconnect"</tspan>);
          </text>
          
          <text x="50" y="115" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
            <tspan fill="#ecc94b">const</tspan> kite = <tspan fill="#ecc94b">new</tspan> <tspan fill="#ecc94b">KiteConnect</tspan>({"{"}
          </text>
          <text x="70" y="135" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
            api_key: <tspan fill="#48bb78">"your_api_key"</tspan>
          </text>
          <text x="50" y="155" fontFamily="monospace" fontSize="12" fill="#e2e8f0">{"});"}</text>

          <text x="50" y="190" fontFamily="monospace" fontSize="12" fill="#718096">{"// Fetch margins and execute order"}</text>
          <text x="50" y="210" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
            <tspan fill="#ecc94b">const</tspan> order = <tspan fill="#ecc94b">await</tspan> kite.placeOrder(<tspan fill="#48bb78">"regular"</tspan>, {"{"}
          </text>
          <text x="70" y="230" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
            tradingsymbol: <tspan fill="#48bb78">"INFY"</tspan>,
          </text>
          <text x="70" y="250" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
            transaction_type: <tspan fill="#48bb78">"BUY"</tspan>,
          </text>
          <text x="70" y="270" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
            quantity: <tspan fill="#387ed1">100</tspan>,
          </text>
          <text x="70" y="290" fontFamily="monospace" fontSize="12" fill="#e2e8f0">
            price: <tspan fill="#387ed1">1550.45</tspan>
          </text>
          <text x="50" y="310" fontFamily="monospace" fontSize="12" fill="#e2e8f0">{"});"}</text>
        </svg>
      );
      
    case "Varsity mobile":
      return (
        <svg viewBox="0 0 500 350" width={width} height={svgHeight} className="shadow-sm rounded border bg-white p-2">
          {/* Mobile phone mock */}
          <rect x="160" y="25" width="180" height="300" rx="24" fill="#2d3748" />
          <rect x="170" y="40" width="160" height="270" rx="14" fill="#fcfcfc" />
          <rect x="225" y="30" width="50" height="4" rx="2" fill="#718096" />
          {/* Varsity app content */}
          <text x="185" y="70" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="14" fill="#e53e3e">Varsity</text>
          <text x="185" y="83" fontFamily="sans-serif" fontSize="8" fill="#a0aec0">Stock Market Lessons</text>

          {/* Module Card 1 */}
          <rect x="180" y="105" width="140" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" />
          <circle cx="200" cy="130" r="12" fill="#e53e3e" fillOpacity="0.1" />
          <text x="197" y="134" fontFamily="sans-serif" fontWeight="700" fontSize="12" fill="#e53e3e">1</text>
          <text x="220" y="125" fontFamily="sans-serif" fontWeight="600" fontSize="9" fill="#2d3748">Introduction</text>
          <text x="220" y="137" fontFamily="sans-serif" fontSize="8" fill="#a0aec0">11 chapters</text>

          {/* Module Card 2 */}
          <rect x="180" y="165" width="140" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" />
          <circle cx="200" cy="190" r="12" fill="#3182ce" fillOpacity="0.1" />
          <text x="196" y="194" fontFamily="sans-serif" fontWeight="700" fontSize="12" fill="#3182ce">2</text>
          <text x="220" y="185" fontFamily="sans-serif" fontWeight="600" fontSize="9" fill="#2d3748">Technical Analysis</text>
          <text x="220" y="197" fontFamily="sans-serif" fontSize="8" fill="#a0aec0">22 chapters</text>

          {/* Module Card 3 */}
          <rect x="180" y="225" width="140" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" />
          <circle cx="200" cy="250" r="12" fill="#38a169" fillOpacity="0.1" />
          <text x="196" y="254" fontFamily="sans-serif" fontWeight="700" fontSize="12" fill="#38a169">3</text>
          <text x="220" y="245" fontFamily="sans-serif" fontWeight="600" fontSize="9" fill="#2d3748">Fundamental</text>
          <text x="220" y="257" fontFamily="sans-serif" fontSize="8" fill="#a0aec0">16 chapters</text>
        </svg>
      );

    case "Awards":
      return (
        <svg viewBox="0 0 500 350" width={width} height={svgHeight} className="shadow-sm rounded border bg-white p-2">
          {/* Achievement/Trophy Illustration */}
          <circle cx="250" cy="150" r="90" fill="#387ed1" fillOpacity="0.05" />
          <circle cx="250" cy="150" r="70" fill="#387ed1" fillOpacity="0.08" />
          
          {/* Trophy path */}
          <path d="M210 110 H290 V150 C290 172 272 190 250 190 C228 190 210 172 210 150 V110 Z" fill="#ecc94b" />
          <path d="M240 190 H260 V230 H240 V190 Z" fill="#d69e2e" />
          <path d="M220 230 H280 V245 H220 V230 Z" fill="#718096" />
          
          {/* Trophy handles */}
          <path d="M210 120 H195 V145 C195 155 202 160 210 160 V120 Z" fill="none" stroke="#ecc94b" strokeWidth="4" />
          <path d="M290 120 H305 V145 C305 155 298 160 290 160 V120 Z" fill="none" stroke="#ecc94b" strokeWidth="4" />

          {/* Stars */}
          <path d="M 180 80 L 183 87 L 190 88 L 185 93 L 186 100 L 180 96 L 174 100 L 175 93 L 170 88 L 177 87 Z" fill="#ecc94b" />
          <path d="M 320 80 L 323 87 L 330 88 L 325 93 L 326 100 L 320 96 L 314 100 L 315 93 L 310 88 L 317 87 Z" fill="#ecc94b" />
          <path d="M 250 50 L 254 58 L 263 59 L 257 65 L 259 74 L 250 69 L 241 74 L 243 65 L 237 59 L 246 58 Z" fill="#ecc94b" />
        </svg>
      );

    case "Ecosystem":
      return (
        <svg viewBox="0 0 400 300" width={width} height={svgHeight} className="p-2 bg-white rounded border">
          <circle cx="200" cy="150" r="45" fill="#387ed1" fillOpacity="0.15" />
          <circle cx="200" cy="150" r="30" fill="#387ed1" />
          <text x="200" y="154" fontFamily="sans-serif" fontWeight="700" fontSize="11" fill="#fff" textAnchor="middle">Z</text>
          
          <line x1="200" y1="150" x2="80" y2="80" stroke="#387ed1" strokeWidth="2" strokeDasharray="5 3" />
          <line x1="200" y1="150" x2="320" y2="80" stroke="#387ed1" strokeWidth="2" strokeDasharray="5 3" />
          <line x1="200" y1="150" x2="80" y2="220" stroke="#387ed1" strokeWidth="2" strokeDasharray="5 3" />
          <line x1="200" y1="150" x2="320" y2="220" stroke="#387ed1" strokeWidth="2" strokeDasharray="5 3" />
          
          <circle cx="80" cy="80" r="22" fill="#4285f4" fillOpacity="0.1" />
          <circle cx="80" cy="80" r="14" fill="#387ed1" />
          <text x="80" y="83" fontFamily="sans-serif" fontWeight="600" fontSize="8" fill="#fff" textAnchor="middle">Kite</text>

          <circle cx="320" cy="80" r="22" fill="#34a853" fillOpacity="0.1" />
          <circle cx="320" cy="80" r="14" fill="#48bb78" />
          <text x="320" y="83" fontFamily="sans-serif" fontWeight="600" fontSize="8" fill="#fff" textAnchor="middle">Coin</text>

          <circle cx="80" cy="220" r="22" fill="#ea4335" fillOpacity="0.1" />
          <circle cx="80" cy="220" r="14" fill="#e53e3e" />
          <text x="80" y="223" fontFamily="sans-serif" fontWeight="600" fontSize="8" fill="#fff" textAnchor="middle">Vars</text>

          <circle cx="320" cy="220" r="22" fill="#ecc94b" fillOpacity="0.1" />
          <circle cx="320" cy="220" r="14" fill="#ecc94b" />
          <text x="320" y="223" fontFamily="sans-serif" fontWeight="600" fontSize="8" fill="#fff" textAnchor="middle">Cons</text>
        </svg>
      );

    case "Education":
      return (
        <svg viewBox="0 0 400 300" width={width} height={svgHeight} className="p-2 bg-white rounded border">
          <rect x="50" y="80" width="300" height="160" rx="10" fill="#f7fafc" stroke="#e2e8f0" strokeWidth="3" />
          
          <line x1="200" y1="80" x2="200" y2="240" stroke="#cbd5e0" strokeWidth="3" />
          
          <line x1="120" y1="120" x2="120" y2="180" stroke="#38a169" strokeWidth="2.5" />
          <rect x="115" y="130" width="10" height="35" fill="#38a169" rx="1" />
          
          <line x1="280" y1="110" x2="280" y2="190" stroke="#e53e3e" strokeWidth="2.5" />
          <rect x="275" y="130" width="10" height="45" fill="#e53e3e" rx="1" />
          
          <path d="M 200 40 L 230 52 L 200 64 L 170 52 Z" fill="#3182ce" />
          <rect x="194" y="58" width="12" height="10" fill="#2b6cb0" />
          <line x1="230" y1="52" x2="230" y2="70" stroke="#3182ce" strokeWidth="2" />
          <circle cx="230" cy="70" r="2.5" fill="#3182ce" />
          
          <line x1="80" y1="195" x2="150" y2="195" stroke="#a0aec0" strokeWidth="4" strokeLinecap="round" />
          <line x1="80" y1="210" x2="130" y2="210" stroke="#cbd5e0" strokeWidth="4" strokeLinecap="round" />

          <line x1="250" y1="195" x2="320" y2="195" stroke="#a0aec0" strokeWidth="4" strokeLinecap="round" />
          <line x1="250" y1="210" x2="300" y2="210" stroke="#cbd5e0" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case "Nithin":
      return (
        <svg viewBox="0 0 200 200" width="150" height="150" className="shadow rounded-circle bg-light border p-1 d-inline-block">
          <circle cx="100" cy="100" r="95" fill="#f4f5f7" />
          <circle cx="100" cy="75" r="35" fill="#387ed1" />
          <path d="M40 160 C40 120 70 125 100 125 C130 125 160 120 160 160 Z" fill="#2b6cb0" />
        </svg>
      );

    case "PressLogos":
      return (
        <div className="d-flex justify-content-between align-items-center bg-light p-3 rounded shadow-xs" style={{ minHeight: "60px" }}>
          <span className="fs-6 fw-bold text-muted px-3" style={{letterSpacing: "2px"}}>ECONOMIC TIMES</span>
          <span className="fs-6 fw-bold text-muted px-3" style={{letterSpacing: "2px"}}>FINANCIAL EXPRESS</span>
          <span className="fs-6 fw-bold text-muted px-3" style={{letterSpacing: "2px"}}>BUSINESS STANDARD</span>
          <span className="fs-6 fw-bold text-muted px-3" style={{letterSpacing: "2px"}}>LIVE MINT</span>
        </div>
      );
      
    case "GooglePlay":
      return (
        <svg width="135" height="40" viewBox="0 0 135 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="border rounded shadow-xs bg-dark">
          <rect width="135" height="40" rx="6" fill="#111" />
          <path d="M15 10 L25 15 L20 20 Z" fill="#34a853" />
          <path d="M15 10 L20 20 L15 30 Z" fill="#4285f4" />
          <path d="M15 30 L25 25 L20 20 Z" fill="#fbbc05" />
          <path d="M25 15 L30 20 L25 25 L20 20 Z" fill="#ea4335" />
          <text x="38" y="18" fontFamily="sans-serif" fontSize="7" fill="#fff">GET IT ON</text>
          <text x="38" y="29" fontFamily="sans-serif" fontWeight="700" fontSize="11" fill="#fff">Google Play</text>
        </svg>
      );

    case "AppStore":
      return (
        <svg width="135" height="40" viewBox="0 0 135 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="border rounded shadow-xs bg-dark">
          <rect width="135" height="40" rx="6" fill="#111" />
          <circle cx="20" cy="20" r="8" stroke="#fff" strokeWidth="2" fill="none" />
          <text x="38" y="18" fontFamily="sans-serif" fontSize="7" fill="#fff">Download on the</text>
          <text x="38" y="29" fontFamily="sans-serif" fontWeight="700" fontSize="11" fill="#fff">App Store</text>
        </svg>
      );

    default:
      return (
        <div className="bg-light d-flex align-items-center justify-content-center border rounded shadow-xs" style={{ width: width, height: "180px" }}>
          <span className="text-muted fw-bold">{name || "Illustration"}</span>
        </div>
      );
  }
}
