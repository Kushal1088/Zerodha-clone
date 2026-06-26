import React from "react";
import { ProductImage } from "../ProductImage";

function Stats() {
  return (
    <div className="container p-3">
      <div className="row p-5">
        <div className="col-6 p-5">
          <h1 className="fs-2 mb-4">Trust with confidence</h1>
          <h2 className="fs-5 mt-4">Customer-first always</h2>
          <p className="text-muted">
            That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crores
            worth of equity investments.
          </p>
          <h2 className="fs-5 mt-4">No spam or gimmicks</h2>
          <p className="text-muted">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like.
          </p>
          <h2 className="fs-5 mt-4">The Zerodha universe</h2>
          <p className="text-muted">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
          <h2 className="fs-5 mt-4">Do better with money</h2>
          <p className="text-muted">
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
        <div className="col-6 p-5 d-flex flex-column justify-content-center">
          <ProductImage name="Ecosystem" />
          <div className="text-center mt-4">
            <a href="/product" className="mx-4 text-decoration-none fw-semibold">
              Explore our products &rarr;
            </a>
            <a href="/" className="text-decoration-none fw-semibold">
              Try Kite demo &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
