import React from "react";
import { ProductImage } from "../ProductImage";

function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p className="text-muted fs-5 mt-3">{productDesription}</p>
          <div className="mt-4">
            <a href={learnMore} className="text-decoration-none fw-semibold">Learn More &rarr;</a>
          </div>
        </div>
        <div className="col-6">
          <ProductImage name={productName} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
