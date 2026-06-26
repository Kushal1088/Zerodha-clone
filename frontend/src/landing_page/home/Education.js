import React from "react";
import { ProductImage } from "../ProductImage";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 d-flex align-items-center">
          <ProductImage name="Education" />
        </div>
        <div className="col-6 p-4">
          <h1 className="mb-3 fs-2">Free and open market education</h1>
          <p className="text-muted">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="/support" className="text-decoration-none fw-semibold">
            Varsity &rarr;
          </a>
          <p className="mt-5 text-muted">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="/support" className="text-decoration-none fw-semibold">
            TradingQ&A &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
